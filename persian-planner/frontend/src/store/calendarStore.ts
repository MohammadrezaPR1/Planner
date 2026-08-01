import { create } from 'zustand';
import { db } from '../db/database';
import { useAuthStore } from './authStore';
import { CalendarEvent } from '../types';

interface CalendarState {
  events: CalendarEvent[];
  isLoading: boolean;
  error: string | null;
  loadEvents: () => Promise<void>;
  addEvent: (event: Omit<CalendarEvent, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  updateEvent: (id: string, updates: Partial<CalendarEvent>) => Promise<void>;
  deleteEvent: (id: string) => Promise<void>;
}

export const useCalendarStore = create<CalendarState>((set, get) => ({
  events: [],
  isLoading: false,
  error: null,

  loadEvents: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    set({ isLoading: true, error: null });
    try {
      const events = await db.events.where('userId').equals(user.id).toArray();
      set({ events, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load events', isLoading: false });
    }
  },

  addEvent: async (eventData) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const newEvent: CalendarEvent = {
        ...eventData,
        id: crypto.randomUUID(),
        userId: user.id,
        createdAt: new Date()
      };
      await db.events.add(newEvent);
      set({ events: [...get().events, newEvent] });
    } catch (err) {
      set({ error: 'Failed to add event' });
    }
  },

  updateEvent: async (id, updates) => {
    try {
      await db.events.update(id, updates);
      set({
        events: get().events.map((event) =>
          event.id === id ? { ...event, ...updates } : event
        ),
      });
    } catch (err) {
      set({ error: 'Failed to update event' });
    }
  },

  deleteEvent: async (id) => {
    try {
      await db.events.delete(id);
      set({ events: get().events.filter((event) => event.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete event' });
    }
  },
}));
