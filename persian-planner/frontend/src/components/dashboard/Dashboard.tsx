import { useEffect, useState } from 'react';
import { CheckCircle2, Flame, Calendar as CalendarIcon, Check, ChevronRight, ChevronLeft } from 'lucide-react';
import { useTasksStore } from '../../store/tasksStore';
import { useHabitsStore } from '../../store/habitsStore';
import { useCalendarStore } from '../../store/calendarStore';
import { formatPersianDate, isSameDay } from '../../utils/dateUtils';
import { format, addDays, subDays } from 'date-fns-jalali';
import clsx from 'clsx';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import Analytics from './Analytics';

export default function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const userName = user?.name || 'کاربر عزیز';
  
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  const { tasks, loadTasks, updateTask } = useTasksStore();
  const { habits, completions, loadHabits, toggleCompletion } = useHabitsStore();
  const { events, loadEvents } = useCalendarStore();
  
  useEffect(() => {
    loadTasks();
    loadHabits();
    loadEvents();
  }, [loadTasks, loadHabits, loadEvents]);

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const isToday = isSameDay(selectedDate, new Date());

  // Filter Data for selectedDate
  const todayTasks = tasks.filter(t => t.date === dateStr && t.status !== 'done');
  const doneTodayTasks = tasks.filter(t => t.date === dateStr && t.status === 'done');
  const totalTasks = todayTasks.length + doneTodayTasks.length;
  const taskProgress = totalTasks === 0 ? 0 : Math.round((doneTodayTasks.length / totalTasks) * 100);

  const todayEvents = events.filter(e => isSameDay(e.startDate, selectedDate));

  return (
    <div className="space-y-6">
      {/* Date Switcher */}
      <div className="flex items-center justify-between bg-bg-primary p-4 rounded-2xl border border-border-subtle shadow-sm">
        <button 
          onClick={() => setSelectedDate(subDays(selectedDate, 1))}
          className="p-2 hover:bg-bg-secondary rounded-xl transition-colors"
        >
          <ChevronRight className="w-6 h-6 text-text-muted" />
        </button>
        
        <div className="flex flex-col items-center">
          <h2 className="text-xl font-bold persian-number">
            {isToday ? 'امروز' : formatPersianDate(selectedDate)}
          </h2>
          <span className="text-xs text-text-muted persian-number mt-1">
            {isToday ? formatPersianDate(selectedDate) : ''}
          </span>
        </div>

        <button 
          onClick={() => setSelectedDate(addDays(selectedDate, 1))}
          className="p-2 hover:bg-bg-secondary rounded-xl transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-text-muted" />
        </button>
      </div>

      {/* Welcome Section */}
      {isToday && (
      <section className="bg-gradient-to-r from-accent-primary to-accent-secondary rounded-2xl p-6 md:p-8 text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl md:text-3xl font-bold mb-2">صبح بخیر، {userName}! ☀️</h2>
          <p className="text-white/90 text-sm md:text-lg persian-number">شما {todayTasks.length} وظیفه انجام نشده برای امروز دارید.</p>
        </div>
        <div className="absolute left-0 top-0 w-64 h-full bg-white/10 skew-x-12 translate-x-16 blur-2xl"></div>
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
      </section>
      )}

      {/* Grid widgets */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        {/* Today's Tasks */}
        <div className="bg-bg-primary rounded-xl p-5 border border-border-subtle shadow-sm flex flex-col hover:border-accent-primary/50 transition-colors">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold flex items-center gap-2 text-lg">
              <CheckCircle2 className="w-5 h-5 text-success" />
              وظایف امروز
            </h3>
            <span className="text-xs bg-bg-secondary px-2 py-1 rounded-md text-text-muted font-bold persian-number">
              {doneTodayTasks.length} / {totalTasks}
            </span>
          </div>
          
          <div className="space-y-2 flex-1 overflow-y-auto max-h-60 custom-scrollbar pr-1">
            {todayTasks.length === 0 && doneTodayTasks.length === 0 ? (
              <div className="text-center py-6 text-text-muted text-sm border border-dashed border-border-subtle rounded-lg">
                وظیفه‌ای برای امروز ثبت نشده.
              </div>
            ) : (
              <>
                {todayTasks.map(task => (
                  <div key={task.id} onClick={() => updateTask(task.id, { status: 'done' })} className="flex items-center gap-3 p-3 bg-bg-secondary hover:bg-border-subtle rounded-xl transition-colors cursor-pointer group">
                    <div className="w-5 h-5 rounded border-2 border-border-default flex-shrink-0 group-hover:border-success transition-colors"></div>
                    <span className="text-sm font-medium">{task.title}</span>
                  </div>
                ))}
                {doneTodayTasks.map(task => (
                  <div key={task.id} className="flex items-center gap-3 p-3 bg-bg-secondary/50 rounded-xl opacity-60">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                    <span className="text-sm line-through">{task.title}</span>
                  </div>
                ))}
              </>
            )}
          </div>
          
          <div className="mt-4 pt-4 border-t border-border-subtle">
            <div className="flex justify-between text-xs text-text-muted mb-1 persian-number">
              <span>پیشرفت</span>
              <span>{taskProgress}٪</span>
            </div>
            <div className="h-2 w-full bg-bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-success transition-all duration-1000" style={{ width: `${taskProgress}%` }}></div>
            </div>
          </div>
        </div>

        {/* Habits */}
        <div className="bg-bg-primary rounded-xl p-5 border border-border-subtle shadow-sm hover:border-warning/50 transition-colors flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold flex items-center gap-2 text-lg">
              <Flame className="w-5 h-5 text-warning" />
              عادت‌های روزانه
            </h3>
          </div>
          
          <div className="space-y-3 flex-1 overflow-y-auto max-h-60 custom-scrollbar pr-1">
            {habits.length === 0 ? (
               <div className="text-center py-6 text-text-muted text-sm border border-dashed border-border-subtle rounded-lg cursor-pointer hover:bg-bg-secondary" onClick={() => navigate('/habits')}>
                 عادت جدیدی بسازید
               </div>
            ) : (
              habits.map(habit => {
                const isCompleted = completions.some(c => c.habitId === habit.id && c.date === dateStr);
                return (
                  <div key={habit.id} className="flex items-center justify-between p-3 bg-bg-secondary rounded-xl group hover:bg-border-subtle transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-bg-primary shadow-sm flex items-center justify-center text-xl" style={{ color: habit.color }}>{habit.icon}</div>
                      <div>
                        <div className="text-sm font-bold">{habit.name}</div>
                        <div className="text-xs text-text-muted flex items-center gap-1 persian-number">
                          رشته: {habit.streak} روز <Flame className={clsx("w-3 h-3", habit.streak > 0 && "text-warning")} />
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => toggleCompletion(habit.id, dateStr)}
                      className={clsx(
                        "w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300",
                        isCompleted ? "bg-success text-white shadow-md scale-110" : "bg-bg-primary text-text-muted hover:text-success border border-border-default"
                      )}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-bg-primary rounded-xl p-5 border border-border-subtle shadow-sm hover:border-info/50 transition-colors flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold flex items-center gap-2 text-lg">
              <CalendarIcon className="w-5 h-5 text-info" />
              رویدادهای امروز
            </h3>
          </div>
          
          <div className="space-y-3 flex-1 overflow-y-auto max-h-60 custom-scrollbar pr-1">
            {todayEvents.length === 0 ? (
               <div className="text-center py-6 text-text-muted text-sm border border-dashed border-border-subtle rounded-lg cursor-pointer hover:bg-bg-secondary" onClick={() => navigate('/calendar')}>
                 هیچ رویدادی برای امروز ثبت نشده.
               </div>
            ) : (
              todayEvents.map(event => (
                <div key={event.id} className="flex gap-4 p-3 bg-bg-secondary rounded-xl border-r-4" style={{ borderColor: event.color }}>
                  <div className="flex flex-col justify-center items-center px-2 border-l border-border-subtle min-w-[3rem]">
                    <span className="text-xs font-bold text-text-muted persian-number">{format(event.startDate, 'HH:mm')}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold">{event.title}</div>
                    {event.category && <div className="text-xs text-text-muted mt-1">{event.category}</div>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

      {/* Analytics Section */}
      <Analytics />
    </div>
  );
}
