import { create } from 'zustand';
import { User } from '../types';

const API_URL = 'http://localhost:5000/api';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, passwordHash: string) => Promise<boolean>;
  register: (name: string, email: string, passwordHash: string) => Promise<boolean>;
  logout: () => void;
  checkSession: () => Promise<void>;
  updateProfile: (name: string, email: string, password?: string) => Promise<boolean>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await response.json();
      if (!response.ok) {
        set({ error: data.message || 'خطا در ورود.', isLoading: false });
        return false;
      }
      localStorage.setItem('persian_planner_token', data.token);
      localStorage.setItem('persian_planner_user', JSON.stringify(data.user));
      set({ user: data.user, isLoading: false });
      return true;
    } catch (err) {
      console.error(err);
      set({ error: 'خطای ارتباط با سرور.', isLoading: false });
      return false;
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await response.json();
      if (!response.ok) {
        set({ error: data.message || 'خطا در ثبت نام.', isLoading: false });
        return false;
      }
      localStorage.setItem('persian_planner_token', data.token);
      localStorage.setItem('persian_planner_user', JSON.stringify(data.user));
      set({ user: data.user, isLoading: false });
      return true;
    } catch (err) {
      console.error(err);
      set({ error: 'خطای ارتباط با سرور.', isLoading: false });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('persian_planner_token');
    localStorage.removeItem('persian_planner_user');
    localStorage.removeItem('persian_planner_user_id'); // old
    set({ user: null });
    // optionally reload to clear other stores
    window.location.reload();
  },

  checkSession: async () => {
    set({ isLoading: true });
    try {
      const token = localStorage.getItem('persian_planner_token');
      const userStr = localStorage.getItem('persian_planner_user');
      if (token && userStr) {
        set({ user: JSON.parse(userStr), isLoading: false });
        return;
      }
      set({ user: null, isLoading: false });
    } catch (err) {
      console.error(err);
      set({ user: null, isLoading: false });
    }
  },

  updateProfile: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const token = localStorage.getItem('persian_planner_token');
      const response = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ name, email, password: password || undefined })
      });
      const data = await response.json();
      if (!response.ok) {
        set({ error: data.message || 'خطا در بروزرسانی اطلاعات.', isLoading: false });
        return false;
      }
      localStorage.setItem('persian_planner_token', data.token);
      localStorage.setItem('persian_planner_user', JSON.stringify(data.user));
      set({ user: data.user, isLoading: false });
      return true;
    } catch (err) {
      console.error(err);
      set({ error: 'خطای ارتباط با سرور.', isLoading: false });
      return false;
    }
  }
}));
