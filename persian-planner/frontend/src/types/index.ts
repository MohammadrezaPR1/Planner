export interface User {
  id: string;
  email: string;
  passwordHash: string; // Stored locally for local auth
  name: string;
  createdAt: Date;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description?: string;
  status: 'inbox' | 'today' | 'scheduled' | 'someday' | 'done' | 'cancelled';
  priority: 'none' | 'low' | 'medium' | 'high' | 'urgent';
  date?: string;
  dueDate?: Date;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
  order: number;
}

export interface Note {
  id: string;
  userId: string;
  title: string;
  content: string;
  tags: string[];
  isPinned?: boolean;
  isFavorite?: boolean;
  isArchived?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CalendarEvent {
  id: string;
  userId: string;
  title: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  isAllDay: boolean;
  color: string;
  category: string;
  createdAt: Date;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  icon: string;
  color: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  targetCount: number;
  unit: string;
  streak: number;
  longestStreak: number;
  order: number;
  createdAt: Date;
}

export interface HabitCompletion {
  id: string;
  userId: string;
  habitId: string;
  date: string;
  count: number;
}

export interface JournalEntry {
  id: string;
  userId: string;
  date: Date;
  content: string;
  mood: 1 | 2 | 3 | 4 | 5;
  energy: 1 | 2 | 3 | 4 | 5;
  tags: string[];
  createdAt: Date;
}

export interface Goal {
  id: string;
  userId: string;
  title: string;
  category: string;
  targetDate: Date;
  status: 'active' | 'completed' | 'paused';
  progress: number;
  createdAt: Date;
}

export interface Settings {
  id: string;
  userId: string;
  theme: 'dark' | 'light' | 'green' | 'blue' | 'sunset';
  fontSize: 'small' | 'medium' | 'large';
  startOfWeek: 'saturday' | 'sunday' | 'monday';
  dateFormat: 'jalali' | 'gregorian';
}

export interface PhysicalActivity {
  id: string;
  name: string;
  durationMinutes: number;
  calories?: number;
  avgHeartRate?: number;
}

export interface WeightEntry {
  id: string;
  weight: number;
  time: string;
}

export interface DailyMetric {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  weight?: number; // legacy
  weightTime?: string; // legacy
  weights?: WeightEntry[];
  waterGlasses: number;
  gratitudes: string[];
  activities: PhysicalActivity[];
}
