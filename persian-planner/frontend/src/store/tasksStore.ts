import { create } from 'zustand';
import { Task } from '../types';
import { api } from './api';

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
    set({ isLoading: true, error: null });
    try {
      const tasks = await api.get('/tasks');
      set({ tasks, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load tasks', isLoading: false });
    }
  },

  addTask: async (taskData) => {
    try {
      const newTask = await api.post('/tasks', taskData);
      set({ tasks: [...get().tasks, newTask] });
    } catch (err) {
      set({ error: 'Failed to add task' });
    }
  },

  updateTask: async (id, updates) => {
    try {
      const updated = await api.put(`/tasks/${id}`, updates);
      set({
        tasks: get().tasks.map((task) =>
          task.id === id ? { ...task, ...updated } : task
        ),
      });
    } catch (err) {
      set({ error: 'Failed to update task' });
    }
  },

  deleteTask: async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      set({ tasks: get().tasks.filter((task) => task.id !== id) });
    } catch (err) {
      set({ error: 'Failed to delete task' });
    }
  },
}));
