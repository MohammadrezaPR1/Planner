import { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/database';
import { format, subDays } from 'date-fns-jalali';
import { formatPersianDate } from '../../utils/dateUtils';
import { motion } from 'framer-motion';

const PRIORITY_COLORS = {
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#3b82f6',
  none: '#9ca3af'
};

const PRIORITY_LABELS = {
  high: 'مهم و فوری',
  medium: 'مهم',
  low: 'فوری',
  none: 'بدون اولویت'
};

export default function Analytics() {
  const tasks = useLiveQuery(() => db.tasks.toArray()) || [];

  const taskTrendData = useMemo(() => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const dateStr = format(date, 'yyyy-MM-dd');
      const dayTasks = tasks.filter(t => t.date === dateStr);
      const completed = dayTasks.filter(t => t.status === 'done').length;
      data.push({
        name: format(date, 'EEEEEE'), // short day name
        fullDate: formatPersianDate(date),
        انجام_شده: completed,
        کل: dayTasks.length
      });
    }
    return data;
  }, [tasks]);

  const priorityData = useMemo(() => {
    const counts = { high: 0, medium: 0, low: 0, none: 0 };
    tasks.forEach(t => {
      counts[t.priority]++;
    });
    return Object.entries(counts).map(([key, value]) => ({
      name: PRIORITY_LABELS[key as keyof typeof PRIORITY_LABELS],
      value,
      color: PRIORITY_COLORS[key as keyof typeof PRIORITY_COLORS]
    })).filter(d => d.value > 0);
  }, [tasks]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-bg-primary rounded-2xl p-6 border border-border-subtle shadow-sm flex flex-col"
      >
        <h3 className="font-bold mb-6 text-lg">روند انجام وظایف (۷ روز گذشته)</h3>
        <div className="flex-1 min-h-[250px] w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={taskTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-subtle)" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-elevated)', border: 'none', borderRadius: '12px', color: 'var(--text-primary)' }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
              <Area type="monotone" dataKey="انجام_شده" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorCompleted)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-bg-primary rounded-2xl p-6 border border-border-subtle shadow-sm flex flex-col"
      >
        <h3 className="font-bold mb-6 text-lg">توزیع اولویت وظایف</h3>
        <div className="flex-1 min-h-[250px] w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={priorityData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {priorityData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'var(--bg-elevated)', border: 'none', borderRadius: '12px', color: 'var(--text-primary)' }}
                itemStyle={{ color: 'var(--text-primary)' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {priorityData.map((entry, index) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }}></span>
              <span className="text-text-secondary">{entry.name}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
