import { useEffect, useState, FormEvent } from 'react';
import { useTasksStore } from '../../store/tasksStore';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task } from '../../types';
import TaskItem from './TaskItem';
import { Plus, LayoutGrid, Grid3X3 } from 'lucide-react';
import Modal from '../ui/Modal';
import EisenhowerMatrix from './EisenhowerMatrix';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

const statuses = [
  { id: 'inbox', label: 'اینباکس' },
  { id: 'today', label: 'امروز' },
  { id: 'scheduled', label: 'برنامه‌ریزی شده' },
  { id: 'done', label: 'انجام شده' }
] as const;

export default function TaskBoard() {
  const { tasks, loadTasks, addTask, updateTask } = useTasksStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [viewMode, setViewMode] = useState<'board' | 'matrix'>('board');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<Task['status']>('inbox');
  const [modalTitle, setModalTitle] = useState('');
  const [modalDate, setModalDate] = useState('');
  const [modalPriority, setModalPriority] = useState<Task['priority']>('none');

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {}
  };

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    addTask({
      title: newTaskTitle,
      status: 'inbox',
      priority: 'none',
      tags: [],
    });
    setNewTaskTitle('');
  };

  const handleModalSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!modalTitle.trim()) return;
    
    addTask({
      title: modalTitle,
      status: modalStatus,
      priority: modalPriority,
      tags: [],
      date: modalDate || undefined,
    });
    setModalTitle('');
    setModalDate('');
    setModalPriority('none');
    setIsModalOpen(false);
  };

  const openModalForStatus = (status: Task['status']) => {
    setModalStatus(status);
    setModalTitle('');
    setModalPriority('none');
    setIsModalOpen(true);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center justify-between md:justify-start gap-4">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-accent-primary to-accent-secondary">وظایف</h2>
          <div className="bg-bg-secondary p-1 rounded-xl flex gap-1 border border-border-subtle">
            <button
              onClick={() => setViewMode('board')}
              className={clsx('p-2 rounded-lg flex items-center justify-center transition-all', viewMode === 'board' ? 'bg-bg-elevated shadow-sm text-accent-primary' : 'text-text-muted hover:text-text-primary')}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('matrix')}
              className={clsx('p-2 rounded-lg flex items-center justify-center transition-all', viewMode === 'matrix' ? 'bg-bg-elevated shadow-sm text-accent-primary' : 'text-text-muted hover:text-text-primary')}
            >
              <Grid3X3 className="w-5 h-5" />
            </button>
          </div>
        </div>
        <form onSubmit={handleAddTask} className="flex gap-2 w-full md:w-auto">
          <input 
            type="text" 
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="وظیفه جدید..." 
            className="flex-1 md:flex-none bg-bg-secondary border border-border-subtle rounded-xl px-3 md:px-4 py-2 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all text-text-primary"
          />
          <button type="submit" className="bg-accent-primary hover:bg-accent-secondary text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-lg shadow-accent-glow whitespace-nowrap">
            افزودن سریع
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {viewMode === 'board' ? (
            <motion.div
              key="board"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 flex gap-6 overflow-x-auto pb-4 custom-scrollbar"
            >
              <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                {statuses.map(status => {
                  const columnTasks = tasks.filter(t => t.status === status.id);
                  return (
                    <div key={status.id} className="flex-1 min-w-[280px] flex flex-col bg-bg-secondary rounded-2xl border border-border-subtle shadow-sm overflow-hidden">
                      <div className="p-4 border-b border-border-subtle flex items-center justify-between bg-bg-secondary/80 backdrop-blur-md">
                        <h3 className="font-bold text-sm">{status.label}</h3>
                        <span className="text-xs bg-bg-tertiary px-2 py-1 rounded-md text-text-muted font-bold">{columnTasks.length}</span>
                      </div>
                      
                      <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                        <SortableContext items={columnTasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                          {columnTasks.map(task => (
                            <TaskItem key={task.id} task={task} onStatusChange={(newStatus) => updateTask(task.id, { status: newStatus })} onDelete={() => useTasksStore.getState().deleteTask(task.id)} />
                          ))}
                        </SortableContext>
                        
                        {columnTasks.length === 0 && (
                          <div className="text-center py-8 text-text-muted text-sm border border-dashed border-border-subtle rounded-xl bg-bg-primary/50">
                            وظیفه‌ای وجود ندارد
                          </div>
                        )}
                      </div>
                      
                      <div className="p-3 border-t border-border-subtle bg-bg-secondary/50">
                        <button 
                          onClick={() => openModalForStatus(status.id)}
                          className="w-full flex items-center justify-center gap-2 text-text-muted hover:text-accent-primary hover:bg-accent-glow py-2.5 rounded-xl transition-all text-sm font-medium"
                        >
                          <Plus className="w-4 h-4" />
                          افزودن کارت
                        </button>
                      </div>
                    </div>
                  );
                })}
              </DndContext>
            </motion.div>
          ) : (
            <motion.div
              key="matrix"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <EisenhowerMatrix />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="ایجاد وظیفه جدید"
      >
        <form onSubmit={handleModalSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">عنوان وظیفه</label>
            <input 
              autoFocus
              type="text" 
              value={modalTitle}
              onChange={(e) => setModalTitle(e.target.value)}
              className="bg-bg-secondary border border-border-subtle rounded-xl px-3 md:px-4 py-2 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm focus:outline-none focus:border-accent-primary focus:ring-2 focus:ring-accent-primary/20 transition-all text-text-primary"
              placeholder="مثلا: خرید از سوپرمارکت..." 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">اولویت (آیزنهاور)</label>
            <select
              value={modalPriority}
              onChange={(e) => setModalPriority(e.target.value as any)}
              className="bg-bg-secondary border border-border-subtle rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-accent-primary"
            >
              <option value="none">بدون اولویت</option>
              <option value="high">مهم و فوری</option>
              <option value="medium">مهم اما غیر فوری</option>
              <option value="low">فوری اما غیر مهم</option>
            </select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">تاریخ (اختیاری)</label>
            <input 
              type="date" 
              value={modalDate}
              onChange={(e) => setModalDate(e.target.value)}
              className="bg-bg-secondary border border-border-subtle rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-accent-primary text-left font-sans"
              dir="ltr"
            />
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-5 py-2 rounded-xl text-sm font-medium text-text-muted hover:bg-bg-secondary transition-colors">
              انصراف
            </button>
            <button type="submit" className="px-5 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-xl text-sm font-medium shadow-lg shadow-accent-glow transition-all">
              ذخیره وظیفه
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
