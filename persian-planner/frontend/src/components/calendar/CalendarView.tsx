import { useState, useEffect, FormEvent } from 'react';
import { useCalendarStore } from '../../store/calendarStore';
import { getMonthDays, formatMonthYear, isSameDay, isSameMonth } from '../../utils/dateUtils';
import { ChevronRight, ChevronLeft, Plus } from 'lucide-react';
import clsx from 'clsx';
import { addMonths, subMonths, format } from 'date-fns-jalali';
import Modal from '../ui/Modal';

const weekDays = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];

export default function CalendarView() {
  const { events, loadEvents, addEvent } = useCalendarStore();
  const [currentDate, setCurrentDate] = useState(new Date());
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [modalTitle, setModalTitle] = useState('');

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const today = new Date();

  const days = getMonthDays(currentDate);

  const openModalForDate = (date: Date) => {
    setSelectedDate(date);
    setModalTitle('');
    setIsModalOpen(true);
  };

  const handleModalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (modalTitle.trim()) {
      addEvent({
        title: modalTitle,
        startDate: selectedDate,
        endDate: selectedDate,
        isAllDay: true,
        color: '#6c63ff',
        category: 'general'
      });
      setIsModalOpen(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-4">
          <button onClick={prevMonth} className="p-2 hover:bg-bg-secondary rounded-lg transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
          <span className="w-40 text-center persian-number">{formatMonthYear(currentDate)}</span>
          <button onClick={nextMonth} className="p-2 hover:bg-bg-secondary rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
        </h2>
        
        <button onClick={() => openModalForDate(new Date())} className="flex items-center gap-2 bg-accent-primary hover:bg-accent-secondary text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-accent-glow">
          <Plus className="w-4 h-4" />
          <span>رویداد جدید</span>
        </button>
      </div>

      <div className="flex-1 bg-bg-secondary rounded-xl border border-border-subtle shadow-sm overflow-hidden flex flex-col">
        {/* Week Days Header */}
        <div className="grid grid-cols-7 border-b border-border-subtle bg-bg-primary">
          {weekDays.map(day => (
            <div key={day} className="p-3 text-center text-sm font-bold text-text-muted">
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="flex-1 grid grid-cols-7 grid-rows-5 gap-[1px] bg-border-subtle">
          {days.map((day, idx) => {
            const dayEvents = events.filter(e => isSameDay(e.startDate, day));
            const isToday = isSameDay(day, today);
            const isCurrentMonth = isSameMonth(day, currentDate);
            
            return (
              <div 
                key={idx} 
                className={clsx(
                  "bg-bg-primary p-2 flex flex-col gap-1 hover:bg-bg-secondary transition-colors cursor-pointer group",
                  !isCurrentMonth && "opacity-50"
                )}
                onClick={() => openModalForDate(day)}
              >
                <div className="flex items-center justify-between">
                  <span className={clsx(
                    "w-7 h-7 flex items-center justify-center rounded-full text-sm persian-number",
                    isToday ? "bg-accent-primary text-white font-bold shadow-md shadow-accent-glow" : "text-text-primary group-hover:text-accent-primary"
                  )}>
                    {format(day, 'd')}
                  </span>
                </div>
                
                <div className="flex-1 overflow-y-auto space-y-1 mt-1 scrollbar-hide">
                  {dayEvents.map(event => (
                    <div 
                      key={event.id}
                      onClick={(e) => { e.stopPropagation(); }}
                      className="text-[10px] px-1.5 py-1 rounded truncate text-white shadow-sm"
                      style={{ backgroundColor: event.color }}
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={`رویداد جدید برای ${format(selectedDate, 'd MMMM')}`}
      >
        <form onSubmit={handleModalSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">عنوان رویداد</label>
            <input 
              autoFocus
              type="text" 
              value={modalTitle}
              onChange={(e) => setModalTitle(e.target.value)}
              className="bg-bg-secondary border border-border-subtle rounded-lg px-3 md:px-4 py-2 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm focus:outline-none focus:border-accent-primary"
              placeholder="مثلا: جلسه تیم..." 
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg text-sm text-text-muted hover:bg-bg-secondary">
              انصراف
            </button>
            <button type="submit" className="px-4 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-lg text-sm font-medium">
              ذخیره رویداد
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
