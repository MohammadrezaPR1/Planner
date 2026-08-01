import { useState, useEffect, FormEvent } from 'react';
import { useHabitsStore } from '../../store/habitsStore';
import { format, subDays } from 'date-fns-jalali';
import { Plus, Flame, Check, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import Modal from '../ui/Modal';

export default function HabitsList() {
  const { habits, completions, loadHabits, addHabit, toggleCompletion, deleteHabit } = useHabitsStore();
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [habitName, setHabitName] = useState('');

  useEffect(() => {
    loadHabits();
  }, [loadHabits]);

  // Generate last 7 days
  const today = new Date();
  const last7Days = Array.from({ length: 7 }).map((_, i) => subDays(today, 6 - i));

  const openModal = () => {
    setHabitName('');
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (habitName.trim()) {
      addHabit({
        name: habitName,
        icon: '🎯',
        color: '#10b981',
        frequency: 'daily',
        targetCount: 1,
        unit: 'بار',
        streak: 0,
        longestStreak: 0,
        order: habits.length
      });
      setIsModalOpen(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Flame className="w-6 h-6 text-warning" />
          عادت‌ها
        </h2>
        
        <button onClick={openModal} className="flex items-center gap-2 bg-accent-primary hover:bg-accent-secondary text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-accent-glow">
          <Plus className="w-4 h-4" />
          <span>عادت جدید</span>
        </button>
      </div>

      <div className="bg-bg-primary rounded-xl border border-border-subtle shadow-sm overflow-hidden flex flex-col">
        {/* Header Days */}
        <div className="flex items-center border-b border-border-subtle bg-bg-secondary p-4">
          <div className="w-48 shrink-0 font-bold text-sm text-text-muted">نام عادت</div>
          <div className="flex-1 flex justify-between pr-4">
            {last7Days.map((date, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1">
                <span className="text-xs text-text-muted">{format(date, 'EEEEEE')}</span>
                <span className="text-sm font-medium persian-number">{format(date, 'd')}</span>
              </div>
            ))}
          </div>
          <div className="w-20 shrink-0 text-center font-bold text-sm text-text-muted">رشته</div>
          <div className="w-10 shrink-0"></div>
        </div>

        {/* Habits List */}
        <div className="divide-y divide-border-subtle">
          {habits.length === 0 ? (
            <div className="p-8 text-center text-text-muted border border-dashed border-border-subtle m-4 rounded-lg">
              هیچ عادتی ثبت نشده است. روی "عادت جدید" کلیک کنید.
            </div>
          ) : (
            habits.map(habit => (
              <div key={habit.id} className="flex items-center p-4 hover:bg-bg-secondary transition-colors group">
                <div className="w-48 shrink-0 flex items-center gap-3">
                  <span className="w-8 h-8 rounded bg-bg-tertiary flex items-center justify-center text-lg shadow-sm" style={{ color: habit.color }}>
                    {habit.icon}
                  </span>
                  <span className="font-medium truncate">{habit.name}</span>
                </div>
                
                <div className="flex-1 flex justify-between pr-4">
                  {last7Days.map((date, idx) => {
                    const dateStr = format(date, 'yyyy-MM-dd');
                    const isCompleted = completions.some(c => c.habitId === habit.id && c.date === dateStr);
                    
                    return (
                      <div key={idx} className="flex-1 flex items-center justify-center">
                        <button 
                          onClick={() => toggleCompletion(habit.id, dateStr)}
                          className={clsx(
                            "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300",
                            isCompleted 
                              ? "bg-success text-white shadow-md shadow-success/20 scale-110" 
                              : "bg-bg-tertiary text-transparent hover:bg-border-default hover:text-white"
                          )}
                        >
                          <Check className="w-5 h-5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
                
                <div className="w-20 shrink-0 text-center flex items-center justify-center gap-1 font-bold">
                  <span className="persian-number">{habit.streak}</span>
                  <Flame className={clsx("w-4 h-4", habit.streak > 0 ? "text-warning streak-fire" : "text-text-muted")} />
                </div>
                
                <div className="w-10 shrink-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => deleteHabit(habit.id)} className="p-1.5 text-text-muted hover:text-danger hover:bg-danger/10 rounded-md transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="عادت جدید"
      >
        <form onSubmit={handleModalSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">نام عادت</label>
            <input 
              autoFocus
              type="text" 
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
              className="bg-bg-secondary border border-border-subtle rounded-lg px-3 md:px-4 py-2 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm focus:outline-none focus:border-accent-primary"
              placeholder="مثلا: مطالعه روزانه..." 
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg text-sm text-text-muted hover:bg-bg-secondary">
              انصراف
            </button>
            <button type="submit" className="px-4 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-lg text-sm font-medium">
              ذخیره عادت
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
