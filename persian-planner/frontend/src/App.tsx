import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/dashboard/Dashboard';
import TaskBoard from './components/tasks/TaskBoard';
import NotesList from './components/notes/NotesList';
import CalendarView from './components/calendar/CalendarView';
import HabitsList from './components/habits/HabitsList';
import JournalList from './components/journal/JournalList';
import GoalsList from './components/goals/GoalsList';
import PomodoroTimer from './components/pomodoro/PomodoroTimer';
import SettingsPage from './components/settings/SettingsPage';
import AuthScreen from './components/auth/AuthScreen';
import { useAuthStore } from './store/authStore';

function App() {
  const { user, checkSession, isLoading } = useAuthStore();

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  if (isLoading) {
    return <div className="h-screen w-full flex items-center justify-center bg-bg-secondary text-text-primary">در حال بارگذاری...</div>;
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="flex h-screen bg-bg-secondary text-text-primary overflow-hidden font-sans" data-theme="dark">
      <Sidebar />
      <main className="flex-1 flex flex-col p-6 overflow-hidden">
        <div className="bg-bg-primary rounded-3xl border border-border-subtle shadow-2xl flex-1 overflow-hidden relative">
          <div className="absolute inset-0 p-8 overflow-y-auto custom-scrollbar">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tasks" element={<TaskBoard />} />
              <Route path="/notes" element={<NotesList />} />
              <Route path="/calendar" element={<CalendarView />} />
              <Route path="/habits" element={<HabitsList />} />
              <Route path="/journal" element={<JournalList />} />
              <Route path="/goals" element={<GoalsList />} />
              <Route path="/pomodoro" element={<PomodoroTimer />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
