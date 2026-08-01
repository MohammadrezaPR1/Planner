import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, Square, Settings2, Coffee, Brain, Timer, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

const BASE_MODES = {
  focus: { label: 'تمرکز', icon: Brain, color: 'text-accent-primary', bg: 'bg-accent-primary', shadow: 'shadow-accent-primary/40' },
  shortBreak: { label: 'استراحت کوتاه', icon: Coffee, color: 'text-success', bg: 'bg-success', shadow: 'shadow-success/40' },
  longBreak: { label: 'استراحت طولانی', icon: Timer, color: 'text-info', bg: 'bg-info', shadow: 'shadow-info/40' },
};

export default function PomodoroTimer() {
  const [customTimes, setCustomTimes] = useState({
    focus: 25,
    shortBreak: 5,
    longBreak: 15
  });
  const [showSettings, setShowSettings] = useState(false);
  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(customTimes.focus * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessions, setSessions] = useState(0);

  const switchMode = useCallback((newMode: TimerMode) => {
    setMode(newMode);
    setTimeLeft(customTimes[newMode] * 60);
    setIsActive(false);
  }, [customTimes]);

  const saveSettings = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newTimes = {
      focus: Number(formData.get('focus')) || 25,
      shortBreak: Number(formData.get('shortBreak')) || 5,
      longBreak: Number(formData.get('longBreak')) || 15,
    };
    setCustomTimes(newTimes);
    setTimeLeft(newTimes[mode] * 60);
    setIsActive(false);
    setShowSettings(false);
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (isActive) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive]);

  useEffect(() => {
    if (isActive && timeLeft <= 0) {
      setIsActive(false);
      
      if (mode === 'focus') {
        const newSessions = sessions + 1;
        setSessions(newSessions);
        if (newSessions % 4 === 0) {
          switchMode('longBreak');
        } else {
          switchMode('shortBreak');
        }
      } else {
        switchMode('focus');
      }
      
      const audio = new Audio('/notification.mp3'); 
      audio.play().catch(() => {});
    }
  }, [isActive, timeLeft, mode, sessions, switchMode]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const stopTimer = () => {
    setIsActive(false);
    setTimeLeft(customTimes[mode] * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTime = customTimes[mode] * 60;
  const progress = ((totalTime - timeLeft) / totalTime) * 100;

  const CurrentIcon = BASE_MODES[mode].icon;
  const currentShadow = BASE_MODES[mode].shadow;

  return (
    <div className="h-full flex flex-col p-4 md:p-6 relative overflow-hidden w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-2 shrink-0 z-10">
        <div className="p-3 bg-accent-glow rounded-xl">
          <Timer className="w-6 h-6 text-accent-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">تایمر پومودورو</h1>
          <p className="text-text-muted text-sm mt-1">مدیریت زمان با تکنیک تمرکز</p>
        </div>
      </div>

      {/* Background glow effects */}
      <div className={clsx("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-[100px] opacity-20 transition-colors duration-1000 pointer-events-none", BASE_MODES[mode].bg)} />

      {/* Main Timer Container */}
      <div className="flex-1 flex items-center justify-center z-10">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="bg-bg-elevated/80 backdrop-blur-xl border border-border-subtle rounded-[2.5rem] p-8 shadow-2xl max-w-md w-full flex flex-col items-center"
        >
        {/* Header / Stats */}
        <div className="w-full flex justify-between items-center mb-6 md:mb-10">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 text-text-primary font-medium text-xs md:text-sm bg-bg-secondary px-3 py-1.5 md:px-4 md:py-2 rounded-2xl border border-border-subtle shadow-sm"
          >
            <Brain className={clsx("w-4 h-4", BASE_MODES[mode].color)} />
            <span className="persian-number font-bold">جلسات: {sessions}</span>
          </motion.div>
          <motion.button 
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSettings(true)}
            className="p-2 text-text-muted hover:text-text-primary bg-bg-secondary rounded-2xl border border-border-subtle shadow-sm transition-colors"
          >
            <Settings2 className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Mode Selector */}
        <div className="flex p-1 bg-bg-secondary rounded-2xl mb-8 md:mb-12 w-full border border-border-subtle relative">
          {(Object.keys(BASE_MODES) as TimerMode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={clsx(
                "flex-1 py-1.5 md:py-2 text-[10px] md:text-xs font-bold rounded-xl transition-all duration-300 relative z-10",
                mode === m ? "text-white" : "text-text-muted hover:text-text-primary"
              )}
            >
              {mode === m && (
                <motion.div
                  layoutId="activeMode"
                  className={clsx("absolute inset-0 rounded-xl", BASE_MODES[m].bg, BASE_MODES[m].shadow, "shadow-sm md:shadow-lg")}
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-20">{BASE_MODES[m].label}</span>
            </button>
          ))}
        </div>

        {/* Circular Timer Display */}
        <div className="relative w-48 h-48 md:w-[280px] md:h-[280px] flex items-center justify-center mb-8 md:mb-12">
          {/* Outer glow ring when active */}
          {isActive && (
            <motion.div 
              initial={{ scale: 1, opacity: 0 }}
              animate={{ scale: 1.1, opacity: 0.2 }}
              exit={{ scale: 1, opacity: 0 }}
              transition={{ repeat: Infinity, duration: 2, repeatType: "mirror" }}
              className={clsx("absolute inset-0 rounded-full blur-lg md:blur-xl", BASE_MODES[mode].bg)}
            />
          )}
          
          <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-xl">
            {/* Background Track */}
            <circle
              cx="50%"
              cy="50%"
              r="45%"
              stroke="currentColor"
              strokeWidth="4"
              fill="transparent"
              className="text-bg-secondary"
            />
            {/* Progress Track */}
            <circle
              cx="50%"
              cy="50%"
              r="45%"
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray="283%"
              strokeDashoffset={`${283 * (1 - progress / 100)}%`}
              className={clsx("transition-all duration-1000 ease-linear", BASE_MODES[mode].color)}
              strokeLinecap="round"
            />
          </svg>
          
          <div className="flex flex-col items-center z-10 mt-2">
            <motion.div
              key={mode}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring" }}
            >
              <CurrentIcon className={clsx("w-6 h-6 md:w-8 md:h-8 mb-2 md:mb-4", BASE_MODES[mode].color)} />
            </motion.div>
            <span className="text-5xl md:text-7xl font-bold tracking-tight text-text-primary font-mono persian-number" style={{ fontFeatureSettings: '"tnum"' }}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 md:gap-6">
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={stopTimer}
            className="p-4 md:p-5 text-text-muted hover:text-text-primary bg-bg-secondary rounded-2xl md:rounded-[1.5rem] border border-border-subtle shadow-sm transition-colors"
            title="توقف و بازنشانی"
          >
            <Square className="w-5 h-5 md:w-6 md:h-6 fill-current" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTimer}
            className={clsx(
              "w-16 h-16 md:w-24 md:h-24 rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center text-white shadow-lg md:shadow-xl transition-all",
              BASE_MODES[mode].bg,
              currentShadow
            )}
          >
            {isActive ? <Pause className="w-6 h-6 md:w-10 md:h-10 fill-current" /> : <Play className="w-6 h-6 md:w-10 md:h-10 ml-1 md:ml-2 fill-current" />}
          </motion.button>
        </div>
      </motion.div>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md flex items-center justify-center z-50 p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-bg-elevated border border-border-subtle rounded-[2rem] p-8 w-full max-w-sm shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-bold text-xl">تنظیمات تایمر</h3>
                <button 
                  onClick={() => setShowSettings(false)}
                  className="p-2 text-text-muted hover:text-text-primary bg-bg-secondary rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <form onSubmit={saveSettings} className="space-y-6">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                    <Brain className="w-4 h-4 text-accent-primary" />
                    زمان تمرکز (دقیقه)
                  </label>
                  <input 
                    type="number" 
                    name="focus"
                    defaultValue={customTimes.focus}
                    min="1"
                    max="90"
                    className="w-full bg-bg-secondary border border-border-default rounded-xl px-4 py-3 text-text-primary outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all font-mono text-lg persian-number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                    <Coffee className="w-4 h-4 text-success" />
                    استراحت کوتاه (دقیقه)
                  </label>
                  <input 
                    type="number" 
                    name="shortBreak"
                    defaultValue={customTimes.shortBreak}
                    min="1"
                    max="30"
                    className="w-full bg-bg-secondary border border-border-default rounded-xl px-4 py-3 text-text-primary outline-none focus:border-success focus:ring-2 focus:ring-success/20 transition-all font-mono text-lg persian-number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
                    <Timer className="w-4 h-4 text-info" />
                    استراحت طولانی (دقیقه)
                  </label>
                  <input 
                    type="number" 
                    name="longBreak"
                    defaultValue={customTimes.longBreak}
                    min="1"
                    max="60"
                    className="w-full bg-bg-secondary border border-border-default rounded-xl px-4 py-3 text-text-primary outline-none focus:border-info focus:ring-2 focus:ring-info/20 transition-all font-mono text-lg persian-number"
                  />
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-accent-primary hover:bg-accent-secondary text-white font-bold py-4 rounded-xl shadow-lg shadow-accent-primary/30 transition-all mt-8"
                >
                  ذخیره تنظیمات
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
