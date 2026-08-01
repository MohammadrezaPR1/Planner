import { create } from 'zustand';
import { db } from '../db/database';
import { useAuthStore } from './authStore';
import { JournalEntry } from '../types';

interface JournalState {
  entries: JournalEntry[];
  isLoading: boolean;
  error: string | null;
  loadEntries: () => Promise<void>;
  addEntry: (entry: Omit<JournalEntry, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  updateEntry: (id: string, updates: Partial<JournalEntry>) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
}

export const useJournalStore = create<JournalState>((set, get) => ({
  entries: [],
  isLoading: false,
  error: null,

  loadEntries: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    set({ isLoading: true, error: null });
    try {
      const entries = await db.journal.where('userId').equals(user.id).toArray();
      set({ entries: entries.sort((a, b) => b.date.getTime() - a.date.getTime()), isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load journal entries', isLoading: false });
    }
  },

  addEntry: async (entryData) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const newEntry: JournalEntry = {
        ...entryData,
        id: crypto.randomUUID(),
        userId: user.id,
        createdAt: new Date()
      };
      await db.journal.add(newEntry);
      set({ entries: [newEntry, ...get().entries].sort((a, b) => b.date.getTime() - a.date.getTime()) });
    } catch (err) {
      set({ error: 'Failed to add journal entry' });
    }
  },

  updateEntry: async (id, updates) => {
    try {
      await db.journal.update(id, updates);
      set({
        entries: get().entries.map((e) =>
          e.id === id ? { ...e, ...updates } : e
        ),
      });
    } catch (err) {
      set({ error: 'Failed to update journal entry' });
    }
  },

  deleteEntry: async (id) => {
    try {
      await db.journal.delete(id);
      set({ entries: get().entries.filter((e) => e.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete journal entry' });
    }
  },
}));
