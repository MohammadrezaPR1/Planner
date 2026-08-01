import { useState, useEffect } from 'react';
import { Target, Plus, Check, Trash2 } from 'lucide-react';
import clsx from 'clsx';
import { useGoalsStore } from '../../store/goalsStore';

export default function GoalsList() {
  const { goals, loadGoals, addGoal, updateGoal, deleteGoal, isLoading } = useGoalsStore();
  const [newGoalTitle, setNewGoalTitle] = useState('');

  useEffect(() => {
    loadGoals();
  }, [loadGoals]);

  const handleAddGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalTitle.trim()) return;
    
    await addGoal({
      title: newGoalTitle.trim(),
      category: 'عمومی',
      targetDate: new Date(new Date().setMonth(new Date().getMonth() + 1)), // Next month by default
      status: 'active',
      progress: 0,
    });
    
    setNewGoalTitle('');
  };

  const toggleGoal = (id: string, currentStatus: string) => {
    updateGoal(id, { status: currentStatus === 'completed' ? 'active' : 'completed' });
  };

  const handleDeleteGoal = (id: string) => {
    deleteGoal(id);
  };

  const completedCount = goals.filter(g => g.status === 'completed').length;
  const totalCount = goals.length;
  const progress = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="h-full flex flex-col p-4 md:p-6 animate-in fade-in duration-500 max-w-3xl mx-auto w-full overflow-x-hidden">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-accent-glow rounded-xl">
          <Target className="w-6 h-6 text-accent-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary">اهداف من</h1>
          <p className="text-text-muted text-sm mt-1">مدیریت و پیگیری اهداف بلند مدت</p>
        </div>
      </div>

      {/* Progress Card */}
      <div className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 mb-8 shadow-sm">
        <div className="flex justify-between items-center mb-2">
          <span className="font-medium">پیشرفت کلی اهداف</span>
          <span className="font-bold text-accent-primary persian-number">{progress}٪</span>
        </div>
        <div className="h-3 bg-bg-tertiary rounded-full overflow-hidden">
          <div 
            className="h-full bg-accent-primary rounded-full transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="mt-3 text-sm text-text-muted persian-number">
          {completedCount} از {totalCount} هدف تکمیل شده
        </div>
      </div>

      {/* Add New Goal */}
      <form onSubmit={handleAddGoal} className="flex flex-col sm:flex-row gap-3 mb-8 w-full">
        <input
          type="text"
          value={newGoalTitle}
          onChange={(e) => setNewGoalTitle(e.target.value)}
          placeholder="هدف جدیدی اضافه کنید..."
          className="flex-1 bg-bg-secondary border border-border-default rounded-xl px-3 md:px-4 py-3 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm text-text-primary outline-none focus:border-accent-primary transition-colors w-full"
        />
        <button 
          type="submit"
          disabled={!newGoalTitle.trim()}
          className="bg-accent-primary hover:bg-accent-secondary disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 sm:py-0 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-sm w-full sm:w-auto flex-shrink-0"
        >
          <Plus className="w-5 h-5" />
          <span>افزودن</span>
        </button>
      </form>

      {/* Goals List */}
      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {isLoading ? (
          <div className="flex justify-center p-8">
            <div className="w-8 h-8 border-4 border-accent-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : goals.length === 0 ? (
          <div className="text-center py-12 text-text-muted">
            <Target className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>هنوز هدفی اضافه نکرده‌اید.</p>
          </div>
        ) : (
          goals.map(goal => (
            <div 
              key={goal.id} 
              className={clsx(
                "group flex items-center justify-between p-4 rounded-xl border transition-all duration-300",
                goal.status === 'completed'
                  ? "bg-bg-secondary/50 border-border-subtle opacity-75" 
                  : "bg-bg-secondary border-border-default hover:border-accent-primary/50 shadow-sm"
              )}
            >
              <div className="flex items-center gap-4 flex-1">
                <button 
                  onClick={() => toggleGoal(goal.id, goal.status)}
                  className={clsx(
                    "w-6 h-6 rounded-full flex items-center justify-center border transition-colors flex-shrink-0",
                    goal.status === 'completed'
                      ? "bg-success border-success text-white" 
                      : "border-text-muted hover:border-success text-transparent"
                  )}
                >
                  <Check className="w-4 h-4" />
                </button>
                
                <span className={clsx(
                  "font-medium transition-all",
                  goal.status === 'completed' && "line-through text-text-muted"
                )}>
                  {goal.title}
                </span>
              </div>
              
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleDeleteGoal(goal.id)}
                  className="p-2 text-text-muted hover:text-danger hover:bg-danger/10 rounded-lg transition-colors"
                  title="حذف"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
