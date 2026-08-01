import { create } from 'zustand';
import { db } from '../db/database';
import { useAuthStore } from './authStore';
import { Note } from '../types';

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
    const user = useAuthStore.getState().user;
    if (!user) return;

    set({ isLoading: true, error: null });
    try {
      const notes = await db.notes.where('userId').equals(user.id).toArray();
      set({ notes: notes.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()), isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load notes', isLoading: false });
    }
  },

  addNote: async (noteData) => {
    const user = useAuthStore.getState().user;
    if (!user) return undefined;

    try {
      const newNote: Note = {
        ...noteData,
        id: crypto.randomUUID(),
        userId: user.id,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      await db.notes.add(newNote);
      set({ notes: [newNote, ...get().notes] });
      return newNote;
    } catch (err) {
      set({ error: 'Failed to add note' });
      return undefined;
    }
  },

  updateNote: async (id, updates) => {
    try {
      const updatedAt = new Date();
      await db.notes.update(id, { ...updates, updatedAt });
      set({
        notes: get().notes.map((note) =>
          note.id === id ? { ...note, ...updates, updatedAt } : note
        ),
      });
    } catch (err) {
      set({ error: 'Failed to update note' });
    }
  },

  deleteNote: async (id) => {
    try {
      await db.notes.delete(id);
      set({ notes: get().notes.filter((note) => note.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete note' });
    }
  },
}));
