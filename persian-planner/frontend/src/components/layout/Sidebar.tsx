import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar as CalendarIcon, FileText, CheckSquare, Activity, BookOpen, Target, Timer, Settings, LogOut } from 'lucide-react';
import clsx from 'clsx';
import { useAuthStore } from '../../store/authStore';

const navItems = [
  { path: '/', label: 'داشبورد', icon: LayoutDashboard },
  { path: '/calendar', label: 'تقویم', icon: CalendarIcon },
  { path: '/notes', label: 'یادداشت‌ها', icon: FileText },
  { path: '/tasks', label: 'وظایف', icon: CheckSquare },
  { path: '/habits', label: 'عادت‌ها', icon: Activity },
  { path: '/journal', label: 'ژورنال', icon: BookOpen },
  { path: '/goals', label: 'اهداف', icon: Target },
  { path: '/pomodoro', label: 'پومودورو', icon: Timer },
];

export default function Sidebar() {
  const location = useLocation();
  const { logout, user } = useAuthStore();

  return (
    <aside className="w-[260px] bg-bg-secondary border-l border-border-subtle flex flex-col hidden md:flex">
      <div className="p-6 border-b border-border-subtle flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-accent-primary text-white flex items-center justify-center font-bold text-xl shadow-lg">
          پ
        </div>
        <div>
          <h1 className="font-bold text-lg">پلنر فارسی</h1>
          <p className="text-xs text-text-muted truncate max-w-[120px]">{user?.email || 'نسخه ۱.۰'}</p>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors duration-200',
                isActive 
                  ? 'bg-accent-glow text-accent-primary font-medium border border-accent-primary/20' 
                  : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
              )}
            >
              <item.icon className={clsx('w-5 h-5', isActive ? 'text-accent-primary' : 'text-text-muted')} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border-subtle space-y-1">
        <Link
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-lg text-text-secondary hover:bg-bg-tertiary hover:text-text-primary transition-colors"
        >
          <Settings className="w-5 h-5 text-text-muted" />
          <span>تنظیمات</span>
        </Link>
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-danger hover:bg-danger/10 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>خروج از حساب</span>
        </button>
      </div>
    </aside>
  );
}
