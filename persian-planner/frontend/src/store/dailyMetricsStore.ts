import { create } from 'zustand';
import { db } from '../db/database';
import { useAuthStore } from './authStore';
import { DailyMetric, PhysicalActivity } from '../types';

interface DailyMetricsState {
  metric: DailyMetric | null;
  isLoading: boolean;
  loadMetric: (date: string) => Promise<void>;
  incrementWater: (date: string) => Promise<void>;
  decrementWater: (date: string) => Promise<void>;
  updateWeight: (date: string, weight: number, time: string) => Promise<void>;
  addGratitude: (date: string, text: string) => Promise<void>;
  removeGratitude: (date: string, index: number) => Promise<void>;
  addActivity: (date: string, activity: Omit<PhysicalActivity, 'id'>) => Promise<void>;
  removeActivity: (date: string, activityId: string) => Promise<void>;
  addWeight: (date: string, weight: number, time: string) => Promise<void>;
  removeWeight: (date: string, weightId: string) => Promise<void>;
}

export const useDailyMetricsStore = create<DailyMetricsState>((set, get) => ({
  metric: null,
  isLoading: false,

  loadMetric: async (date: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    set({ isLoading: true });
    try {
      let metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
      
      if (!metric) {
        metric = {
          id: crypto.randomUUID(),
          userId: user.id,
          date,
          waterGlasses: 0,
          gratitudes: [],
          activities: []
        };
        await db.dailyMetrics.add(metric);
      }
      
      set({ metric, isLoading: false });
    } catch (error) {
      console.error('Error loading daily metric:', error);
      set({ isLoading: false });
    }
  },

  incrementWater: async (date: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        const updated = { ...metric, waterGlasses: metric.waterGlasses + 1 };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error incrementing water:', error);
    }
  },

  decrementWater: async (date: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric && metric.waterGlasses > 0) {
        const updated = { ...metric, waterGlasses: metric.waterGlasses - 1 };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error decrementing water:', error);
    }
  },

  updateWeight: async (date: string, weight: number, time: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        const updated = { ...metric, weight, weightTime: time };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error updating weight:', error);
    }
  },

  addGratitude: async (date: string, text: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        const updated = { ...metric, gratitudes: [...(metric.gratitudes || []), text] };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error adding gratitude:', error);
    }
  },

  removeGratitude: async (date: string, index: number) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        const newGratitudes = [...(metric.gratitudes || [])];
        newGratitudes.splice(index, 1);
        
        const updated = { ...metric, gratitudes: newGratitudes };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error removing gratitude:', error);
    }
  },

  addActivity: async (date: string, activity: Omit<PhysicalActivity, 'id'>) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        const newActivity: PhysicalActivity = { ...activity, id: crypto.randomUUID() };
        const updated = { ...metric, activities: [...(metric.activities || []), newActivity] };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error adding activity:', error);
    }
  },

  removeActivity: async (date: string, activityId: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        const newActivities = (metric.activities || []).filter(a => a.id !== activityId);
        
        const updated = { ...metric, activities: newActivities };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error removing activity:', error);
    }
  },

  addWeight: async (date: string, weight: number, time: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        const newWeight = { id: crypto.randomUUID(), weight, time };
        const updatedWeights = [...(metric.weights || [])];
        
        // Migrate legacy single weight if it exists but weights array is empty
        if (metric.weight && metric.weightTime && updatedWeights.length === 0) {
           updatedWeights.push({ id: 'legacy', weight: metric.weight, time: metric.weightTime });
        }
        
        updatedWeights.push(newWeight);

        const updated = { ...metric, weights: updatedWeights };
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error adding weight:', error);
    }
  },

  removeWeight: async (date: string, weightId: string) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const metric = await db.dailyMetrics
        .where('userId').equals(user.id)
        .and(m => m.date === date)
        .first();
        
      if (metric) {
        let updated = { ...metric };
        if (weightId === 'legacy') {
          // Explicitly clear legacy weight
          updated.weight = undefined;
          updated.weightTime = undefined;
        } else {
          updated.weights = (metric.weights || []).filter(w => w.id !== weightId);
        }
        
        await db.dailyMetrics.put(updated);
        
        const currentMetric = get().metric;
        if (currentMetric?.date === date) {
          set({ metric: updated });
        }
      }
    } catch (error) {
      console.error('Error removing weight:', error);
    }
  }
}));
