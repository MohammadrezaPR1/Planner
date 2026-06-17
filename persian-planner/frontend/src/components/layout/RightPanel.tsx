import { Calendar, Hash, Link as LinkIcon } from 'lucide-react';

export default function RightPanel() {
  return (
    <aside className="w-[320px] bg-bg-secondary border-r border-border-subtle hidden xl:flex flex-col p-4 overflow-y-auto">
      <div className="space-y-6">
        {/* Mini Calendar Widget */}
        <div className="bg-bg-primary rounded-xl p-4 border border-border-subtle shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm">تقویم کوچک</h3>
            <Calendar className="w-4 h-4 text-text-muted" />
          </div>
          <div className="text-center text-text-muted text-xs py-8 border border-dashed border-border-subtle rounded-lg">
            جایگاه تقویم شمسی
          </div>
        </div>

        {/* Tags Widget */}
        <div className="bg-bg-primary rounded-xl p-4 border border-border-subtle shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm">تگ‌های پرکاربرد</h3>
            <Hash className="w-4 h-4 text-text-muted" />
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-accent-glow text-accent-primary text-xs rounded-md">#پروژه_الف</span>
            <span className="px-2 py-1 bg-bg-tertiary text-text-secondary text-xs rounded-md">#مطالعه</span>
            <span className="px-2 py-1 bg-bg-tertiary text-text-secondary text-xs rounded-md">#جلسه</span>
          </div>
        </div>

        {/* Links Widget */}
        <div className="bg-bg-primary rounded-xl p-4 border border-border-subtle shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm">پیوندهای مرتبط</h3>
            <LinkIcon className="w-4 h-4 text-text-muted" />
          </div>
          <div className="text-center text-text-muted text-xs py-8 border border-dashed border-border-subtle rounded-lg">
            بدون پیوند
          </div>
        </div>
      </div>
    </aside>
  );
}
