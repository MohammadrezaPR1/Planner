import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useTasksStore } from '../../store/tasksStore';
import { Task } from '../../types';
import { CheckCircle2, Circle } from 'lucide-react';
import clsx from 'clsx';

export default function EisenhowerMatrix() {
  const { tasks, updateTask } = useTasksStore();

  const matrix = useMemo(() => {
    const activeTasks = tasks.filter(t => t.status !== 'done');
    
    return {
      doFirst: activeTasks.filter(t => t.priority === 'urgent' || t.priority === 'high'),
      schedule: activeTasks.filter(t => t.priority === 'medium'),
      delegate: activeTasks.filter(t => t.priority === 'low'),
      dontDo: activeTasks.filter(t => t.priority === 'none')
    };
  }, [tasks]);

  const toggleTask = async (task: Task) => {
    await updateTask(task.id, { status: task.status === 'done' ? 'inbox' : 'done' });
  };

  const MatrixQuadrant = ({ title, desc, tasksList, bgColor, borderColor }: any) => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={clsx('p-4 rounded-2xl border flex flex-col gap-3 h-full max-h-[300px]', bgColor, borderColor)}
    >
      <div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-xs text-text-muted">{desc}</p>
      </div>
      <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-1">
        {tasksList.length === 0 ? (
          <div className="text-center text-sm text-text-muted mt-4">هیچ وظیفه‌ای وجود ندارد</div>
        ) : (
          tasksList.map((task: Task) => (
            <div key={task.id} className="flex items-start gap-2 bg-bg-elevated p-3 rounded-xl shadow-sm border border-border-subtle group hover:border-accent-primary/30 transition-colors">
              <button onClick={() => toggleTask(task)} className="mt-0.5 text-text-muted hover:text-success transition-colors shrink-0">
                {task.status === 'done' ? <CheckCircle2 className="w-5 h-5 text-success" /> : <Circle className="w-5 h-5" />}
              </button>
              <div className="flex-1">
                <p className={clsx("text-sm font-medium transition-all", task.status === 'done' && "line-through text-text-muted")}>{task.title}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </motion.div>
  );

  return (
    <div className="h-full flex flex-col gap-4">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-primary to-accent-secondary">ماتریس آیزنهاور</h2>
          <p className="text-text-secondary text-sm mt-1">وظایف خود را بر اساس اهمیت و فوریت اولویت‌بندی کنید.</p>
        </div>
      </div>
      
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <MatrixQuadrant 
          title="انجام بده (مهم و فوری)" 
          desc="وظایف با اولویت بالا" 
          tasksList={matrix.doFirst}
          bgColor="bg-danger/5"
          borderColor="border-danger/20"
        />
        <MatrixQuadrant 
          title="برنامه‌ریزی کن (مهم و غیر فوری)" 
          desc="وظایف با اولویت متوسط" 
          tasksList={matrix.schedule}
          bgColor="bg-info/5"
          borderColor="border-info/20"
        />
        <MatrixQuadrant 
          title="محول کن (فوری و غیر مهم)" 
          desc="وظایف با اولویت پایین" 
          tasksList={matrix.delegate}
          bgColor="bg-warning/5"
          borderColor="border-warning/20"
        />
        <MatrixQuadrant 
          title="حذف کن (غیر مهم و غیر فوری)" 
          desc="وظایف بدون اولویت" 
          tasksList={matrix.dontDo}
          bgColor="bg-text-muted/5"
          borderColor="border-border-default"
        />
      </div>
    </div>
  );
}
