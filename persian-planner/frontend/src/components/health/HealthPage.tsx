import { useEffect, useState, useMemo } from 'react';
import { useDailyMetricsStore } from '../../store/dailyMetricsStore';
import { Droplet, Scale, Activity, Plus, Trash2, Check, Clock, Minus, Flame, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns-jalali';
import { WeightEntry } from '../../types';

export default function HealthPage() {
  const { metric, loadMetric, incrementWater, decrementWater, addWeight, removeWeight, addActivity, removeActivity } = useDailyMetricsStore();
  
  const [showWeightForm, setShowWeightForm] = useState(false);
  const [weightInput, setWeightInput] = useState('');
  const [timeInput, setTimeInput] = useState('');
  
  const [showActivityForm, setShowActivityForm] = useState(false);
  const [actName, setActName] = useState('');
  const [actDuration, setActDuration] = useState('');
  const [actCalories, setActCalories] = useState('');
  const [actHeartRate, setActHeartRate] = useState('');

  const dateStr = format(new Date(), 'yyyy-MM-dd');

  useEffect(() => {
    loadMetric(dateStr);
  }, [dateStr, loadMetric]);

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (weightInput && timeInput) {
      addWeight(dateStr, parseFloat(weightInput), timeInput);
      setShowWeightForm(false);
      setWeightInput('');
    }
  };

  const handleActivitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (actName && actDuration) {
      addActivity(dateStr, {
        name: actName,
        durationMinutes: parseInt(actDuration),
        calories: actCalories ? parseInt(actCalories) : undefined,
        avgHeartRate: actHeartRate ? parseInt(actHeartRate) : undefined,
      });
      setShowActivityForm(false);
      setActName('');
      setActDuration('');
      setActCalories('');
      setActHeartRate('');
    }
  };

  const currentWeights = useMemo(() => {
    if (!metric) return [];
    const list = [...(metric.weights || [])];
    if (metric.weight && metric.weightTime && list.length === 0) {
      list.push({ id: 'legacy', weight: metric.weight, time: metric.weightTime });
    }
    return list;
  }, [metric]);

  if (!metric) return null;

  return (
    <div className="h-full flex flex-col p-4 md:p-6 animate-in fade-in duration-500 max-w-4xl mx-auto w-full overflow-y-auto overflow-x-hidden custom-scrollbar">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-4 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl border border-blue-500/10">
          <Activity className="w-7 h-7 text-blue-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-text-primary to-text-secondary">سلامت من</h1>
          <p className="text-text-muted text-sm mt-1">مدیریت شاخص‌های فیزیکی و ورزشی روزانه</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Water Tracker */}
        <div className="bg-bg-elevated rounded-3xl border border-border-subtle p-8 shadow-xl flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl -translate-y-10 translate-x-10 group-hover:bg-blue-500/10 transition-colors duration-700"></div>
          
          <h3 className="font-bold text-text-primary mb-8 flex items-center gap-2 text-lg">
            <Droplet className="w-5 h-5 text-blue-500" /> مصرف آب امروز
          </h3>
          
          <div className="flex items-center justify-between w-full max-w-[240px] z-10">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => decrementWater(dateStr)}
              disabled={metric.waterGlasses === 0}
              className="w-14 h-14 rounded-2xl bg-bg-secondary border border-border-default flex items-center justify-center text-text-muted hover:text-danger hover:border-danger hover:bg-danger/5 disabled:opacity-30 transition-all shadow-sm"
            >
              <Minus className="w-6 h-6" />
            </motion.button>
            
            <div className="flex flex-col items-center justify-center w-24">
              <span className="text-6xl font-black persian-number text-blue-500 drop-shadow-sm">{metric.waterGlasses}</span>
              <span className="text-sm text-text-muted font-medium mt-1">لیوان</span>
            </div>

            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => incrementWater(dateStr)}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-400 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all"
            >
              <Plus className="w-8 h-8" />
            </motion.button>
          </div>
        </div>

        {/* Weight Tracker */}
        <div className="bg-bg-elevated rounded-3xl border border-border-subtle p-8 shadow-xl flex flex-col relative overflow-hidden group">
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl translate-y-10 -translate-x-10 group-hover:bg-purple-500/10 transition-colors duration-700"></div>
          
          <div className="flex items-center justify-between mb-6 z-10">
            <h3 className="font-bold text-text-primary flex items-center gap-2 text-lg">
              <Scale className="w-5 h-5 text-purple-500" /> وزن امروز
            </h3>
            {!showWeightForm && (
              <button 
                onClick={() => {
                  const now = new Date();
                  setTimeInput(`${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`);
                  setShowWeightForm(true);
                }}
                className="text-purple-500 bg-purple-500/10 hover:bg-purple-500/20 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> ثبت
              </button>
            )}
          </div>
          
          <div className="z-10 flex-1 flex flex-col">
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-2 max-h-[150px]">
              <AnimatePresence mode="popLayout">
                {currentWeights.length === 0 && !showWeightForm ? (
                  <motion.div 
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="h-full flex flex-col items-center justify-center text-text-muted opacity-60 mt-4"
                  >
                    <Scale className="w-10 h-10 mb-2 opacity-50" />
                    <p className="text-sm">وزنی برای امروز ثبت نشده</p>
                  </motion.div>
                ) : (
                  currentWeights.map((w) => (
                    <motion.div 
                      key={w.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95, height: 0 }}
                      className="bg-bg-secondary border border-border-default rounded-xl p-4 flex items-center justify-between group hover:border-purple-500/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-bold persian-number text-text-primary">{w.weight}</span>
                        <span className="text-xs text-text-muted bg-bg-primary px-2 py-1 rounded-md border border-border-subtle">kg</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-sm text-text-muted">
                          <Clock className="w-3.5 h-3.5" />
                          <span className="persian-number">{w.time}</span>
                        </div>
                        {w.id !== 'legacy' && (
                          <button 
                            onClick={() => removeWeight(dateStr, w.id)}
                            className="text-text-muted hover:text-danger opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {showWeightForm && (
              <motion.form 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleWeightSubmit} 
                className="mt-4 bg-bg-secondary p-4 rounded-2xl border border-border-subtle"
              >
                <div className="flex gap-3 mb-3">
                  <div className="flex-1">
                    <label className="text-xs text-text-muted mb-1 block">وزن (kg)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      value={weightInput}
                      onChange={(e) => setWeightInput(e.target.value)}
                      className="w-full bg-bg-primary border border-border-default rounded-xl px-3 py-2 text-sm outline-none focus:border-purple-500 transition-colors"
                      required
                      autoFocus
                    />
                  </div>
                  <div className="flex-1">
                    <label className="text-xs text-text-muted mb-1 block">ساعت</label>
                    <input 
                      type="time" 
                      value={timeInput}
                      onChange={(e) => setTimeInput(e.target.value)}
                      className="w-full bg-bg-primary border border-border-default rounded-xl px-3 py-2 text-sm outline-none focus:border-purple-500 font-sans text-left transition-colors"
                      required
                    />
                  </div>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => setShowWeightForm(false)} className="flex-1 py-2 text-sm font-medium text-text-muted bg-bg-primary border border-border-default rounded-xl hover:bg-border-subtle transition-colors">
                    انصراف
                  </button>
                  <button type="submit" className="flex-1 py-2 text-sm font-medium text-white bg-purple-500 rounded-xl flex items-center justify-center gap-1 shadow-sm hover:bg-purple-600 transition-colors">
                    <Check className="w-4 h-4" /> ذخیره
                  </button>
                </div>
              </motion.form>
            )}
          </div>
        </div>
      </div>

      {/* Physical Activities */}
      <div className="bg-bg-elevated rounded-3xl border border-border-subtle p-6 md:p-8 shadow-xl flex flex-col flex-1 mb-10">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-bold text-xl text-text-primary flex items-center gap-3">
            <Activity className="w-6 h-6 text-accent-primary" />
            فعالیت‌های ورزشی امروز
          </h3>
          {!showActivityForm && (
            <button 
              onClick={() => setShowActivityForm(true)}
              className="bg-accent-primary hover:bg-accent-secondary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md shadow-accent-primary/20 transition-all flex items-center gap-2 hover:-translate-y-0.5"
            >
              <Plus className="w-4 h-4" /> افزودن
            </button>
          )}
        </div>

        <AnimatePresence>
          {showActivityForm && (
            <motion.form 
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              onSubmit={handleActivitySubmit} 
              className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 overflow-hidden"
            >
              <h4 className="font-bold text-text-primary mb-5 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-primary"></div>
                ثبت فعالیت جدید
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                <div>
                  <label className="text-xs font-bold text-text-secondary mb-1.5 block">نام فعالیت (مثلا فوتبال)</label>
                  <input 
                    type="text" 
                    value={actName}
                    onChange={(e) => setActName(e.target.value)}
                    className="w-full bg-bg-primary border border-border-default rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent-primary transition-colors"
                    required
                    autoFocus
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-text-secondary mb-1.5 block">مدت زمان (دقیقه)</label>
                  <input 
                    type="number" 
                    min="1"
                    value={actDuration}
                    onChange={(e) => setActDuration(e.target.value)}
                    className="w-full bg-bg-primary border border-border-default rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent-primary transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-text-secondary mb-1.5 block flex items-center gap-1">کالری مصرفی <span className="text-text-muted font-normal text-[10px]">(اختیاری)</span></label>
                  <input 
                    type="number" 
                    min="1"
                    value={actCalories}
                    onChange={(e) => setActCalories(e.target.value)}
                    className="w-full bg-bg-primary border border-border-default rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-text-secondary mb-1.5 block flex items-center gap-1">میانگین ضربان قلب <span className="text-text-muted font-normal text-[10px]">(اختیاری)</span></label>
                  <input 
                    type="number" 
                    min="40"
                    max="220"
                    value={actHeartRate}
                    onChange={(e) => setActHeartRate(e.target.value)}
                    className="w-full bg-bg-primary border border-border-default rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent-primary transition-colors"
                  />
                </div>
              </div>
              <div className="flex gap-3 justify-end pt-5 border-t border-border-subtle">
                <button type="button" onClick={() => setShowActivityForm(false)} className="px-6 py-2.5 text-sm font-bold text-text-secondary bg-bg-primary border border-border-default hover:bg-border-subtle rounded-xl transition-colors">
                  انصراف
                </button>
                <button type="submit" className="px-8 py-2.5 text-sm font-bold text-white bg-accent-primary rounded-xl shadow-md shadow-accent-primary/20 hover:bg-accent-secondary transition-colors">
                  ثبت فعالیت
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2">
          <AnimatePresence mode="popLayout">
            {(!metric.activities || metric.activities.length === 0) ? (
              <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="py-12 flex flex-col items-center justify-center text-text-muted opacity-50 bg-bg-secondary/50 rounded-2xl border border-dashed border-border-default"
              >
                <div className="w-16 h-16 rounded-full bg-bg-primary flex items-center justify-center mb-4">
                  <Activity className="w-8 h-8 text-border-default" />
                </div>
                <p className="font-medium">امروز هیچ فعالیتی ثبت نکرده‌اید.</p>
                <p className="text-sm mt-1">روی دکمه افزودن کلیک کنید تا اولین فعالیت خود را ثبت کنید.</p>
              </motion.div>
            ) : (
              metric.activities.map((act) => (
                <motion.div 
                  key={act.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, height: 0 }}
                  className="bg-bg-secondary border border-border-subtle rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5 group hover:border-accent-primary/40 hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 border border-accent-primary/20 flex items-center justify-center text-accent-primary shrink-0 group-hover:scale-110 transition-transform">
                      <Activity className="w-7 h-7" />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary text-lg">{act.name}</h4>
                      <div className="flex flex-wrap items-center gap-4 mt-2">
                        <span className="flex items-center gap-1.5 text-sm font-medium text-text-secondary bg-bg-primary px-3 py-1 rounded-lg border border-border-default">
                          <Clock className="w-4 h-4 text-info" /> 
                          <span className="persian-number">{act.durationMinutes}</span> دقیقه
                        </span>
                        {act.calories && (
                          <span className="flex items-center gap-1.5 text-sm font-medium text-text-secondary bg-bg-primary px-3 py-1 rounded-lg border border-border-default">
                            <Flame className="w-4 h-4 text-orange-500" /> 
                            <span className="persian-number text-orange-500">{act.calories}</span> kcal
                          </span>
                        )}
                        {act.avgHeartRate && (
                          <span className="flex items-center gap-1.5 text-sm font-medium text-text-secondary bg-bg-primary px-3 py-1 rounded-lg border border-border-default">
                            <Heart className="w-4 h-4 text-pink-500" /> 
                            <span className="persian-number text-pink-500">{act.avgHeartRate}</span> bpm
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <button 
                    onClick={() => removeActivity(dateStr, act.id)}
                    className="opacity-0 group-hover:opacity-100 p-3 text-text-muted hover:text-danger hover:bg-danger/10 rounded-xl transition-all self-end sm:self-auto shrink-0"
                    title="حذف فعالیت"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
