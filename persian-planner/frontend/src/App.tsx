import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Sidebar from './components/layout/Sidebar';
import BottomNav from './components/layout/BottomNav';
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
import HealthPage from './components/health/HealthPage';
import GratitudePage from './components/gratitude/GratitudePage';
import { useAuthStore } from './store/authStore';

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
    className="h-full w-full"
  >
    {children}
  </motion.div>
);

function App() {
  const { user, checkSession, isLoading } = useAuthStore();
  const location = useLocation();

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-bg-secondary text-text-primary">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
          className="w-12 h-12 border-4 border-accent-primary border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  return (
    <div className="flex h-screen bg-bg-secondary text-text-primary overflow-hidden font-sans" data-theme="dark">
      <Sidebar />
      <main className="flex-1 flex flex-col p-4 pb-24 md:p-6 md:pb-6 overflow-hidden">
        <div className="bg-bg-primary rounded-3xl border border-border-subtle shadow-2xl flex-1 overflow-hidden relative">
          <div className="absolute inset-0 p-4 md:p-8 overflow-y-auto overflow-x-hidden custom-scrollbar">
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageWrapper><Dashboard /></PageWrapper>} />
                <Route path="/tasks" element={<PageWrapper><TaskBoard /></PageWrapper>} />
                <Route path="/notes" element={<PageWrapper><NotesList /></PageWrapper>} />
                <Route path="/calendar" element={<PageWrapper><CalendarView /></PageWrapper>} />
                <Route path="/habits" element={<PageWrapper><HabitsList /></PageWrapper>} />
                <Route path="/journal" element={<PageWrapper><JournalList /></PageWrapper>} />
                <Route path="/goals" element={<PageWrapper><GoalsList /></PageWrapper>} />
                <Route path="/pomodoro" element={<PageWrapper><PomodoroTimer /></PageWrapper>} />
                <Route path="/settings" element={<PageWrapper><SettingsPage /></PageWrapper>} />
                <Route path="/health" element={<PageWrapper><HealthPage /></PageWrapper>} />
                <Route path="/gratitude" element={<PageWrapper><GratitudePage /></PageWrapper>} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}

export default App;
