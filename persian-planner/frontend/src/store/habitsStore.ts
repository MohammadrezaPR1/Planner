import { create } from 'zustand';
import { Habit, HabitCompletion } from '../types';
import { api } from './api';

interface HabitsState {
  habits: Habit[];
  completions: HabitCompletion[];
  isLoading: boolean;
  error: string | null;
  loadHabits: () => Promise<void>;
  addHabit: (habit: Omit<Habit, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  toggleCompletion: (habitId: string, date: string) => Promise<void>;
  deleteHabit: (id: string) => Promise<void>;
}

export const useHabitsStore = create<HabitsState>((set, get) => ({
  habits: [],
  completions: [],
  isLoading: false,
  error: null,

  loadHabits: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await api.get('/habits');
      set({ habits: data.habits, completions: data.completions, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load habits', isLoading: false });
    }
  },

  addHabit: async (habitData) => {
    try {
      const newHabit = await api.post('/habits', habitData);
      set({ habits: [...get().habits, newHabit] });
    } catch (err) {
      set({ error: 'Failed to add habit' });
    }
  },

  toggleCompletion: async (habitId, date) => {
    try {
      const res = await api.post('/habits/toggle', { habitId, date });
      
      const { habits, completions } = get();
      
      if (res.action === 'removed') {
        set({
          completions: completions.filter(c => c.id !== res.id),
          habits: habits.map(h => h.id === habitId ? { ...h, streak: Math.max(0, h.streak - 1) } : h)
        });
      } else {
        set({
          completions: [...completions, res.completion],
          habits: habits.map(h => {
            if (h.id === habitId) {
              const newStreak = h.streak + 1;
              return { ...h, streak: newStreak, longestStreak: Math.max(h.longestStreak, newStreak) };
            }
            return h;
          })
        });
      }
    } catch (err) {
      set({ error: 'Failed to toggle habit completion' });
    }
  },

  deleteHabit: async (id) => {
    try {
      await api.delete(`/habits/${id}`);
      set({ 
        habits: get().habits.filter(h => h.id !== id),
        completions: get().completions.filter(c => c.habitId !== id)
      });
    } catch (err) {
      set({ error: 'Failed to delete habit' });
    }
  }
}));
