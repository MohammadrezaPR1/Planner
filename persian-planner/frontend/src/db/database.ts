import Dexie, { Table } from 'dexie';
import { User, Task, Note, CalendarEvent, Habit, HabitCompletion, JournalEntry, Goal, Settings, DailyMetric } from '../types';

export class PersianPlannerDB extends Dexie {
  users!: Table<User>;
  tasks!: Table<Task>;
  notes!: Table<Note>;
  events!: Table<CalendarEvent>;
  habits!: Table<Habit>;
  habitCompletions!: Table<HabitCompletion>;
  journal!: Table<JournalEntry>;
  goals!: Table<Goal>;
  settings!: Table<Settings>;
  dailyMetrics!: Table<DailyMetric>;

  constructor() {
    super('PersianPlannerDB');
    this.version(4).stores({
      users: 'id, email',
      tasks: 'id, userId, status, priority, dueDate, *tags, createdAt, updatedAt, order',
      notes: 'id, userId, *tags, createdAt, updatedAt',
      events: 'id, userId, startDate, endDate, *category',
      habits: 'id, userId, frequency, order',
      habitCompletions: 'id, userId, habitId, date',
      journal: 'id, userId, date, mood, energy, *tags',
      goals: 'id, userId, status, category, targetDate',
      settings: 'id, userId',
      dailyMetrics: 'id, userId, date'
    });
  }
}

export const db = new PersianPlannerDB();
