import { create } from 'zustand';
import { db } from '../db/database';
import { useAuthStore } from './authStore';
import { Goal } from '../types';

interface GoalsState {
  goals: Goal[];
  isLoading: boolean;
  loadGoals: () => Promise<void>;
  addGoal: (goal: Omit<Goal, 'id' | 'userId' | 'createdAt'>) => Promise<void>;
  updateGoal: (id: string, updates: Partial<Goal>) => Promise<void>;
  deleteGoal: (id: string) => Promise<void>;
}

export const useGoalsStore = create<GoalsState>((set, get) => ({
  goals: [],
  isLoading: false,

  loadGoals: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    set({ isLoading: true });
    try {
      const goals = await db.goals
        .where('userId')
        .equals(user.id)
        .toArray();
      
      set({ goals: goals.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()), isLoading: false });
    } catch (error) {
      console.error('Error loading goals:', error);
      set({ isLoading: false });
    }
  },

  addGoal: async (goalData) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const newGoal: Goal = {
        ...goalData,
        id: crypto.randomUUID(),
        userId: user.id,
        createdAt: new Date(),
      };

      await db.goals.add(newGoal);
      set(state => ({
        goals: [newGoal, ...state.goals]
      }));
    } catch (error) {
      console.error('Error adding goal:', error);
    }
  },

  updateGoal: async (id, updates) => {
    try {
      await db.goals.update(id, updates);
      set(state => ({
        goals: state.goals.map(g => g.id === id ? { ...g, ...updates } : g)
      }));
    } catch (error) {
      console.error('Error updating goal:', error);
    }
  },

  deleteGoal: async (id) => {
    try {
      await db.goals.delete(id);
      set(state => ({
        goals: state.goals.filter(g => g.id !== id)
      }));
    } catch (error) {
      console.error('Error deleting goal:', error);
    }
  },
}));
