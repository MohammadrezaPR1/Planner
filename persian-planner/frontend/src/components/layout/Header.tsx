import { Search, Bell, Plus } from 'lucide-react';

export default function Header() {
  return (
    <header className="h-16 border-b border-border-subtle bg-bg-primary flex items-center justify-between px-6 shrink-0">
      <div className="flex-1 flex items-center max-w-2xl">
        <div className="relative w-full">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="جستجو در همه‌جا (Ctrl+K)..."
            className="w-full bg-bg-secondary border border-border-subtle rounded-lg py-2 pr-10 pl-4 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all text-text-primary"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4 mr-4">
        <button className="p-2 rounded-full hover:bg-bg-secondary text-text-secondary transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full border-2 border-bg-primary"></span>
        </button>
        
        <button className="flex items-center gap-2 bg-accent-primary hover:bg-accent-secondary text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-accent-glow">
          <Plus className="w-4 h-4" />
          <span>جدید</span>
        </button>
      </div>
    </header>
  );
}
