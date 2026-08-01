import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar as CalendarIcon, FileText, CheckSquare, Activity, BookOpen, Target, Timer, Settings, LogOut, HeartPulse, Heart } from 'lucide-react';
import clsx from 'clsx';
import { useAuthStore } from '../../store/authStore';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', label: 'داشبورد', icon: LayoutDashboard },
  { path: '/calendar', label: 'تقویم', icon: CalendarIcon },
  { path: '/notes', label: 'یادداشت‌ها', icon: FileText },
  { path: '/tasks', label: 'وظایف', icon: CheckSquare },
  { path: '/habits', label: 'عادت‌ها', icon: Activity },
  { path: '/journal', label: 'ژورنال', icon: BookOpen },
  { path: '/health', label: 'سلامت من', icon: HeartPulse },
  { path: '/gratitude', label: 'شکرگزاری', icon: Heart },
  { path: '/goals', label: 'اهداف', icon: Target },
  { path: '/pomodoro', label: 'پومودورو', icon: Timer },
];

export default function Sidebar() {
  const location = useLocation();
  const { logout, user } = useAuthStore();

  return (
    <motion.aside 
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-[280px] bg-bg-elevated backdrop-blur-xl border border-border-subtle rounded-3xl my-6 mr-6 flex flex-col hidden md:flex shadow-2xl overflow-hidden"
    >
      <div className="p-6 border-b border-border-subtle flex items-center gap-4 bg-bg-secondary/50">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-primary to-accent-secondary text-white flex items-center justify-center font-bold text-2xl shadow-lg shadow-accent-primary/30"
        >
          پ
        </motion.div>
        <div>
          <h1 className="font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-text-primary to-text-secondary">پلنر فارسی</h1>
          <p className="text-sm text-text-muted truncate max-w-[140px]">{user?.email || 'نسخه ۱.۰ حرفه‌ای'}</p>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className="block"
            >
              <motion.div
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.98 }}
                className={clsx(
                  'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300',
                  isActive 
                    ? 'bg-accent-primary text-white shadow-md shadow-accent-primary/20' 
                    : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
                )}
              >
                <item.icon className={clsx('w-5 h-5', isActive ? 'text-white' : 'text-text-muted')} />
                <span className="font-medium">{item.label}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border-subtle bg-bg-secondary/30 space-y-2">
        <Link to="/settings" className="block">
          <motion.div
            whileHover={{ x: -5 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-all"
          >
            <Settings className="w-5 h-5 text-text-muted" />
            <span className="font-medium">تنظیمات</span>
          </motion.div>
        </Link>
        <motion.button
          whileHover={{ x: -5 }}
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-danger hover:bg-danger/10 transition-all font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>خروج از حساب</span>
        </motion.button>
      </div>
    </motion.aside>
  );
}
