import { useEffect, useState } from 'react';
import { useDailyMetricsStore } from '../../store/dailyMetricsStore';
import { Heart, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns-jalali';

export default function GratitudePage() {
  const { metric, loadMetric, addGratitude, removeGratitude } = useDailyMetricsStore();
  const [gratitudeInput, setGratitudeInput] = useState('');
  
  // Use today's date for this page
  const dateStr = format(new Date(), 'yyyy-MM-dd');

  useEffect(() => {
    loadMetric(dateStr);
  }, [dateStr, loadMetric]);

  const handleGratitudeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (gratitudeInput.trim()) {
      addGratitude(dateStr, gratitudeInput.trim());
      setGratitudeInput('');
    }
  };

  return (
    <div className="h-full flex flex-col p-4 md:p-6 animate-in fade-in duration-500 max-w-3xl mx-auto w-full overflow-x-hidden">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-pink-500/10 rounded-xl">
          <Heart className="w-6 h-6 text-pink-500" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">شکرگزاری</h1>
          <p className="text-text-muted text-sm mt-1">امروز بابت چه چیزهایی شکرگزار هستید؟</p>
        </div>
      </div>

      <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 shadow-sm flex flex-col h-[500px]">
        <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-3 mb-6">
          <AnimatePresence mode="popLayout">
            {(!metric?.gratitudes || metric.gratitudes.length === 0) ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="h-full flex flex-col items-center justify-center text-text-muted opacity-50"
              >
                <Heart className="w-12 h-12 mb-4 text-border-default" />
                <p>هنوز موردی برای امروز ثبت نکرده‌اید.</p>
              </motion.div>
            ) : (
              metric.gratitudes.map((g, idx) => (
                <motion.div 
                  key={idx}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  className="bg-bg-primary border border-border-default rounded-xl p-4 flex justify-between items-center group shadow-sm hover:border-pink-500/30 transition-colors"
                >
                  <span className="text-text-primary">{g}</span>
                  <button 
                    onClick={() => removeGratitude(dateStr, idx)}
                    className="opacity-0 group-hover:opacity-100 p-2 text-text-muted hover:text-danger hover:bg-danger/10 rounded-lg transition-all shrink-0"
                    title="حذف"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        <form onSubmit={handleGratitudeSubmit} className="flex gap-2 shrink-0">
          <input 
            type="text"
            placeholder="مثلا: سلامتی خانواده‌ام، هوای خوب امروز..."
            value={gratitudeInput}
            onChange={(e) => setGratitudeInput(e.target.value)}
            className="flex-1 bg-bg-primary border border-border-default rounded-xl px-3 md:px-4 py-3 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm outline-none focus:border-pink-500 transition-colors"
          />
          <button 
            type="submit"
            disabled={!gratitudeInput.trim()}
            className="bg-pink-500 hover:bg-pink-600 disabled:opacity-50 text-white px-6 rounded-xl flex items-center justify-center transition-colors shrink-0 shadow-sm font-medium gap-2"
          >
            <Plus className="w-5 h-5" />
            <span className="hidden sm:inline">افزودن</span>
          </button>
        </form>
      </div>
    </div>
  );
}
