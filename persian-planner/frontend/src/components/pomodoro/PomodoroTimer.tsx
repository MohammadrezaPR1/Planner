import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, Square, Settings2, Coffee, Brain, Timer, X } from 'lucide-react';
import clsx from 'clsx';

type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

const BASE_MODES = {
  focus: { label: 'تمرکز', icon: Brain, color: 'text-accent-primary', bg: 'bg-accent-primary' },
  shortBreak: { label: 'استراحت کوتاه', icon: Coffee, color: 'text-success', bg: 'bg-success' },
  longBreak: { label: 'استراحت طولانی', icon: Timer, color: 'text-info', bg: 'bg-info' },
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

  // Handle settings update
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

  // Effect for timer tick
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

  // Effect for handling zero time
  useEffect(() => {
    if (isActive && timeLeft <= 0) {
      setIsActive(false);
      
      // Auto switch logic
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
      
      // Play sound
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

  return (
    <div className="h-full flex items-center justify-center p-6 animate-in fade-in duration-500 relative">
      <div className="bg-bg-secondary border border-border-subtle rounded-3xl p-8 shadow-xl max-w-md w-full flex flex-col items-center">
        
        {/* Header / Stats */}
        <div className="w-full flex justify-between items-center mb-8">
          <div className="flex items-center gap-2 text-text-muted font-medium text-sm bg-bg-primary px-3 py-1.5 rounded-full border border-border-subtle">
            <Brain className="w-4 h-4" />
            <span className="persian-number">جلسات: {sessions}</span>
          </div>
          <button 
            onClick={() => setShowSettings(true)}
            className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-primary rounded-full transition-colors"
          >
            <Settings2 className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="flex p-1 bg-bg-primary rounded-xl mb-10 w-full">
          {(Object.keys(BASE_MODES) as TimerMode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={clsx(
                "flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-300",
                mode === m 
                  ? "bg-bg-elevated shadow-sm text-text-primary" 
                  : "text-text-muted hover:text-text-primary"
              )}
            >
              {BASE_MODES[m].label}
            </button>
          ))}
        </div>

        {/* Circular Timer Display */}
        <div className="relative w-64 h-64 flex items-center justify-center mb-10">
          <svg className="absolute inset-0 w-full h-full -rotate-90 drop-shadow-lg">
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              className="text-bg-primary"
            />
            <circle
              cx="128"
              cy="128"
              r="120"
              stroke="currentColor"
              strokeWidth="6"
              fill="transparent"
              strokeDasharray={120 * 2 * Math.PI}
              strokeDashoffset={120 * 2 * Math.PI * (1 - progress / 100)}
              className={clsx("transition-all duration-1000 ease-linear", BASE_MODES[mode].color)}
              strokeLinecap="round"
            />
          </svg>
          
          <div className="flex flex-col items-center z-10">
            <CurrentIcon className={clsx("w-8 h-8 mb-2", BASE_MODES[mode].color)} />
            <span className="text-6xl font-bold tracking-widest text-text-primary drop-shadow-md font-mono">
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6">
          <button 
            onClick={stopTimer}
            className="p-4 text-text-muted hover:text-text-primary bg-bg-primary hover:bg-bg-elevated rounded-2xl transition-colors shadow-sm"
            title="توقف و بازنشانی"
          >
            <Square className="w-6 h-6 fill-current" />
          </button>
          
          <button 
            onClick={toggleTimer}
            className={clsx(
              "w-20 h-20 rounded-3xl flex items-center justify-center text-white shadow-lg transition-transform hover:scale-105 active:scale-95",
              BASE_MODES[mode].bg
            )}
          >
            {isActive ? <Pause className="w-8 h-8 fill-current" /> : <Play className="w-8 h-8 ml-1 fill-current" />}
          </button>
        </div>

      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 rounded-xl">
          <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 w-[90%] max-w-sm shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">تنظیمات زمان (دقیقه)</h3>
              <button 
                onClick={() => setShowSettings(false)}
                className="text-text-muted hover:text-text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={saveSettings} className="space-y-4">
              <div>
                <label className="block text-sm text-text-secondary mb-1">تمرکز</label>
                <input 
                  type="number" 
                  name="focus"
                  defaultValue={customTimes.focus}
                  min="1"
                  max="60"
                  className="w-full bg-bg-primary border border-border-default rounded-lg px-3 py-2 text-text-primary outline-none focus:border-accent-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">استراحت کوتاه</label>
                <input 
                  type="number" 
                  name="shortBreak"
                  defaultValue={customTimes.shortBreak}
                  min="1"
                  max="30"
                  className="w-full bg-bg-primary border border-border-default rounded-lg px-3 py-2 text-text-primary outline-none focus:border-accent-primary"
                />
              </div>
              <div>
                <label className="block text-sm text-text-secondary mb-1">استراحت طولانی</label>
                <input 
                  type="number" 
                  name="longBreak"
                  defaultValue={customTimes.longBreak}
                  min="1"
                  max="60"
                  className="w-full bg-bg-primary border border-border-default rounded-lg px-3 py-2 text-text-primary outline-none focus:border-accent-primary"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-accent-primary hover:bg-accent-secondary text-white font-bold py-2 rounded-lg transition-colors mt-6"
              >
                ذخیره تنظیمات
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
