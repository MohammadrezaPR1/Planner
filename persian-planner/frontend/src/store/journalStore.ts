import { create } from 'zustand';
import { JournalEntry } from '../types';
import { api } from './api';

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
    set({ isLoading: true, error: null });
    try {
      const entries = await api.get('/journal');
      // Convert date strings to Date objects
      const parsedEntries = entries.map((e: any) => ({
        ...e,
        date: new Date(e.date)
      }));
      set({ entries: parsedEntries, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load journal entries', isLoading: false });
    }
  },

  addEntry: async (entryData) => {
    try {
      const newEntry = await api.post('/journal', entryData);
      newEntry.date = new Date(newEntry.date);
      set({ entries: [newEntry, ...get().entries].sort((a, b) => b.date.getTime() - a.date.getTime()) });
    } catch (err) {
      set({ error: 'Failed to add journal entry' });
    }
  },

  updateEntry: async (id, updates) => {
    try {
      const updated = await api.put(`/journal/${id}`, updates);
      if(updated.date) updated.date = new Date(updated.date);
      set({
        entries: get().entries.map(e => e.id === id ? { ...e, ...updated } : e)
      });
    } catch (err) {
      set({ error: 'Failed to update journal entry' });
    }
  },

  deleteEntry: async (id) => {
    try {
      await api.delete(`/journal/${id}`);
      set({ entries: get().entries.filter(e => e.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete journal entry' });
    }
  }
}));
