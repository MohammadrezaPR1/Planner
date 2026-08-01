import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, CheckSquare, Target, Timer, Settings, HeartPulse, Heart } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

const mobileNavItems = [
  { path: '/', label: 'داشبورد', icon: LayoutDashboard },
  { path: '/tasks', label: 'وظایف', icon: CheckSquare },
  { path: '/goals', label: 'اهداف', icon: Target },
  { path: '/pomodoro', label: 'تایمر', icon: Timer },
  { path: '/health', label: 'سلامتی', icon: HeartPulse },
  { path: '/gratitude', label: 'شکرگزاری', icon: Heart },
  { path: '/settings', label: 'تنظیمات', icon: Settings },
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 px-2 pb-safe pt-2 bg-bg-elevated/80 backdrop-blur-xl border-t border-border-subtle shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.1)] rounded-t-3xl"
    >
      <nav className="flex items-center justify-start sm:justify-center overflow-x-auto custom-scrollbar pb-2 pt-1 gap-1 px-2 hide-scrollbar">
        {mobileNavItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center min-w-[4rem] h-14 shrink-0"
            >
              {isActive && (
                <motion.div
                  layoutId="bottomNavBubble"
                  className="absolute inset-0 bg-accent-glow rounded-2xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={clsx(
                  "relative z-10 flex flex-col items-center gap-1 transition-colors duration-300",
                  isActive ? "text-accent-primary" : "text-text-muted hover:text-text-primary"
                )}
              >
                <item.icon className={clsx("w-6 h-6", isActive && "drop-shadow-md")} strokeWidth={isActive ? 2.5 : 2} />
                <span className={clsx("text-[10px] font-medium transition-all", isActive ? "opacity-100" : "opacity-0 translate-y-1")}>
                  {item.label}
                </span>
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </motion.div>
  );
}
