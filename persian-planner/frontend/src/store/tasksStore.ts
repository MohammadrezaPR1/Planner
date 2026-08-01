import { create } from 'zustand';
import { db } from '../db/database';
import { useAuthStore } from './authStore';
import { Task } from '../types';

interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
  loadTasks: () => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: [],
  isLoading: false,
  error: null,

  loadTasks: async () => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    set({ isLoading: true, error: null });
    try {
      const tasks = await db.tasks.where('userId').equals(user.id).toArray();
      set({ tasks: tasks.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime()), isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load tasks', isLoading: false });
    }
  },

  addTask: async (taskData) => {
    const user = useAuthStore.getState().user;
    if (!user) return;

    try {
      const newTask: Task = {
        ...taskData,
        id: crypto.randomUUID(),
        userId: user.id,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      await db.tasks.add(newTask);
      set({ tasks: [newTask, ...get().tasks] });
    } catch (err) {
      set({ error: 'Failed to add task' });
    }
  },

  updateTask: async (id, updates) => {
    try {
      const updatedAt = new Date();
      await db.tasks.update(id, { ...updates, updatedAt });
      set({
        tasks: get().tasks().map((task) =>
          task.id === id ? { ...task, ...updates, updatedAt } : task
        ),
      });
    } catch (err) {
      set({ error: 'Failed to update task' });
    }
  },

  deleteTask: async (id) => {
    try {
      await db.tasks.delete(id);
      set({ tasks: get().tasks().filter((task) => task.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete task' });
    }
  },
}));
