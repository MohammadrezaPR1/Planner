import { useEffect, useState, FormEvent } from 'react';
import { useTasksStore } from '../../store/tasksStore';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Task } from '../../types';
import TaskItem from './TaskItem';
import { Plus } from 'lucide-react';
import Modal from '../ui/Modal';

const statuses = [
  { id: 'inbox', label: 'اینباکس' },
  { id: 'today', label: 'امروز' },
  { id: 'scheduled', label: 'برنامه‌ریزی شده' },
  { id: 'done', label: 'انجام شده' }
] as const;

export default function TaskBoard() {
  const { tasks, loadTasks, addTask, updateTask } = useTasksStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStatus, setModalStatus] = useState<Task['status']>('inbox');
  const [modalTitle, setModalTitle] = useState('');
  const [modalDate, setModalDate] = useState('');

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
      priority: 'none',
      tags: [],
      date: modalDate || undefined,
    });
    setModalTitle('');
    setModalDate('');
    setIsModalOpen(false);
  };

  const openModalForStatus = (status: Task['status']) => {
    setModalStatus(status);
    setModalTitle('');
    setIsModalOpen(true);
  };

  return (
    <div className="h-full flex flex-col space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">وظایف</h2>
        <form onSubmit={handleAddTask} className="flex gap-2">
          <input 
            type="text" 
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="وظیفه جدید..." 
            className="bg-bg-secondary border border-border-subtle rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-text-muted"
          />
          <button type="submit" className="bg-accent-primary hover:bg-accent-secondary text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-accent-glow">
            افزودن سریع
          </button>
        </form>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4">
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          {statuses.map(status => {
            const columnTasks = tasks.filter(t => t.status === status.id);
            return (
              <div key={status.id} className="flex-1 min-w-[280px] flex flex-col bg-bg-secondary rounded-xl border border-border-subtle shadow-sm overflow-hidden">
                <div className="p-4 border-b border-border-subtle flex items-center justify-between bg-bg-primary">
                  <h3 className="font-bold text-sm">{status.label}</h3>
                  <span className="text-xs bg-bg-tertiary px-2 py-1 rounded text-text-muted font-bold">{columnTasks.length}</span>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  <SortableContext items={columnTasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
                    {columnTasks.map(task => (
                      <TaskItem key={task.id} task={task} onStatusChange={(newStatus) => updateTask(task.id, { status: newStatus })} onDelete={() => useTasksStore.getState().deleteTask(task.id)} />
                    ))}
                  </SortableContext>
                  
                  {columnTasks.length === 0 && (
                    <div className="text-center py-8 text-text-muted text-sm border border-dashed border-border-subtle rounded-lg">
                      وظیفه‌ای وجود ندارد
                    </div>
                  )}
                </div>
                
                <div className="p-3 border-t border-border-subtle bg-bg-primary">
                  <button 
                    onClick={() => openModalForStatus(status.id)}
                    className="w-full flex items-center justify-center gap-2 text-text-muted hover:text-accent-primary hover:bg-accent-glow py-2 rounded-lg transition-colors text-sm font-medium"
                  >
                    <Plus className="w-4 h-4" />
                    افزودن کارت
                  </button>
                </div>
              </div>
            );
          })}
        </DndContext>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="ایجاد وظیفه جدید"
      >
        <form onSubmit={handleModalSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">عنوان وظیفه</label>
            <input 
              autoFocus
              type="text" 
              value={modalTitle}
              onChange={(e) => setModalTitle(e.target.value)}
              className="bg-bg-secondary border border-border-subtle rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent-primary"
              placeholder="مثلا: خرید از سوپرمارکت..." 
            />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-text-secondary">تاریخ (اختیاری)</label>
            <input 
              type="date" 
              value={modalDate}
              onChange={(e) => setModalDate(e.target.value)}
              className="bg-bg-secondary border border-border-subtle rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent-primary text-left font-sans"
              dir="ltr"
            />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg text-sm text-text-muted hover:bg-bg-secondary">
              انصراف
            </button>
            <button type="submit" className="px-4 py-2 bg-accent-primary hover:bg-accent-secondary text-white rounded-lg text-sm font-medium">
              ذخیره وظیفه
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
