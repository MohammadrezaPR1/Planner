import { create } from 'zustand';
import { Note } from '../types';
import { api } from './api';

interface NotesState {
  notes: Note[];
  isLoading: boolean;
  error: string | null;
  loadNotes: () => Promise<void>;
  addNote: (note: Omit<Note, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<Note | undefined>;
  updateNote: (id: string, updates: Partial<Note>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
}

export const useNotesStore = create<NotesState>((set, get) => ({
  notes: [],
  isLoading: false,
  error: null,

  loadNotes: async () => {
    set({ isLoading: true, error: null });
    try {
      const notes = await api.get('/notes');
      set({ notes, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load notes', isLoading: false });
    }
  },

  addNote: async (noteData) => {
    try {
      const newNote = await api.post('/notes', noteData);
      set({ notes: [...get().notes, newNote] });
      return newNote;
    } catch (err) {
      set({ error: 'Failed to add note' });
      return undefined;
    }
  },

  updateNote: async (id, updates) => {
    try {
      const updated = await api.put(`/notes/${id}`, updates);
      set({
        notes: get().notes.map(n => n.id === id ? { ...n, ...updated } : n)
      });
    } catch (err) {
      set({ error: 'Failed to update note' });
    }
  },

  deleteNote: async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      set({ notes: get().notes.filter(n => n.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete note' });
    }
  }
}));
