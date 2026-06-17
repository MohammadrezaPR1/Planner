import { create } from 'zustand';
import { CalendarEvent } from '../types';
import { api } from './api';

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
    set({ isLoading: true, error: null });
    try {
      const events = await api.get('/events');
      // Convert date strings to Date objects
      const parsedEvents = events.map((e: any) => ({
        ...e,
        startDate: new Date(e.startDate),
        endDate: new Date(e.endDate)
      }));
      set({ events: parsedEvents, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load events', isLoading: false });
    }
  },

  addEvent: async (eventData) => {
    try {
      const newEvent = await api.post('/events', eventData);
      newEvent.startDate = new Date(newEvent.startDate);
      newEvent.endDate = new Date(newEvent.endDate);
      set({ events: [...get().events, newEvent] });
    } catch (err) {
      set({ error: 'Failed to add event' });
    }
  },

  updateEvent: async (id, updates) => {
    try {
      const updated = await api.put(`/events/${id}`, updates);
      if(updated.startDate) updated.startDate = new Date(updated.startDate);
      if(updated.endDate) updated.endDate = new Date(updated.endDate);
      set({
        events: get().events.map((event) =>
          event.id === id ? { ...event, ...updated } : event
        ),
      });
    } catch (err) {
      set({ error: 'Failed to update event' });
    }
  },

  deleteEvent: async (id) => {
    try {
      await api.delete(`/events/${id}`);
      set({ events: get().events.filter((event) => event.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete event' });
    }
  },
}));
