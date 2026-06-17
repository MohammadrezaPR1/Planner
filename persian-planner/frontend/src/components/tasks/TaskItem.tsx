import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Task } from '../../types';
import { CheckCircle2, Circle, MoreVertical, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { useState } from 'react';

interface TaskItemProps {
  task: Task;
  onStatusChange: (status: Task['status']) => void;
  onDelete: () => void;
}

export default function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const [showMenu, setShowMenu] = useState(false);

  const isDone = task.status === 'done';

  const toggleDone = () => {
    onStatusChange(isDone ? 'inbox' : 'done');
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={clsx(
        'group relative bg-bg-primary p-3 rounded-lg border border-border-subtle shadow-sm flex flex-col gap-2 transition-all',
        isDragging ? 'opacity-50 scale-105 z-10 shadow-lg border-accent-primary' : 'hover:border-border-default',
        isDone && 'opacity-60'
      )}
      {...attributes}
      {...listeners}
    >
      <div className="flex items-start gap-3">
        <button 
          onPointerDown={(e) => e.stopPropagation()} 
          onClick={toggleDone}
          className="mt-0.5 shrink-0 text-text-muted hover:text-success transition-colors"
        >
          {isDone ? <CheckCircle2 className="w-5 h-5 text-success" /> : <Circle className="w-5 h-5" />}
        </button>
        
        <div className="flex-1 min-w-0">
          <h4 className={clsx('text-sm font-medium truncate', isDone && 'line-through text-text-muted')}>
            {task.title}
          </h4>
        </div>

        <div className="relative">
          <button 
            onPointerDown={(e) => { e.stopPropagation(); setShowMenu(!showMenu); }}
            className="shrink-0 p-1 rounded-md text-text-muted hover:bg-bg-secondary hover:text-text-primary opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
          
          {showMenu && (
            <div className="absolute left-0 top-full mt-1 w-32 bg-bg-elevated border border-border-subtle rounded-lg shadow-lg z-20 py-1 overflow-hidden">
              <button 
                onPointerDown={(e) => { e.stopPropagation(); onDelete(); setShowMenu(false); }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-danger/10 transition-colors text-right"
              >
                <Trash2 className="w-4 h-4" />
                <span>حذف</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
