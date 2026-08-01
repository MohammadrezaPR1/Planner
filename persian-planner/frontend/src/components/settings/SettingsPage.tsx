import { useState, useEffect } from 'react';
import { useAuthStore } from '../../store/authStore';
import { User, Palette, Moon, Sun, Lock, Save, Palette as PaletteIcon } from 'lucide-react';
import clsx from 'clsx';

const THEMES = [
  { id: 'dark', label: 'تاریک', icon: Moon, color: 'bg-gray-800' },
  { id: 'light', label: 'روشن', icon: Sun, color: 'bg-gray-200' },
  { id: 'green', label: 'سبز', icon: PaletteIcon, color: 'bg-green-600' },
  { id: 'blue', label: 'آبی', icon: PaletteIcon, color: 'bg-blue-600' },
  { id: 'sunset', label: 'غروب', icon: PaletteIcon, color: 'bg-orange-500' },
];

export default function SettingsPage() {
  const { user, updateProfile, isLoading, error } = useAuthStore();
  
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  
  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('persian_planner_theme') || 'dark';
  });

  const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('persian_planner_theme', currentTheme);
  }, [currentTheme]);

  // Sync state if user changes externally
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const success = await updateProfile(name, email, password);
    if (success) {
      setMessage({ type: 'success', text: 'اطلاعات کاربری با موفقیت بروزرسانی شد.' });
      setPassword(''); // clear password field
    } else {
      setMessage({ type: 'error', text: error || 'خطا در بروزرسانی اطلاعات.' });
    }
  };

  return (
    <div className="h-full overflow-y-auto p-6 animate-in fade-in duration-500 custom-scrollbar">
      <div className="max-w-3xl mx-auto space-y-8 pb-12">
        
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">تنظیمات</h1>
          <p className="text-text-muted">مدیریت حساب کاربری و تنظیمات ظاهری برنامه</p>
        </div>

        {/* Profile Settings */}
        <section className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-border-subtle pb-4">
            <User className="w-5 h-5 text-accent-primary" />
            <h2 className="text-xl font-bold text-text-primary">اطلاعات کاربری</h2>
          </div>

          {message && (
            <div className={clsx(
              "p-4 rounded-xl mb-6 flex items-center justify-between transition-all",
              message.type === 'success' ? "bg-success/10 text-success border border-success/20" : "bg-danger/10 text-danger border border-danger/20"
            )}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleProfileUpdate} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-text-secondary mb-2">نام و نام خانوادگی</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-bg-primary border border-border-default rounded-xl px-4 py-3 text-text-primary outline-none focus:border-accent-primary transition-colors"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm text-text-secondary mb-2">ایمیل</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-bg-primary border border-border-default rounded-xl px-4 py-3 text-text-primary outline-none focus:border-accent-primary transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-text-secondary mb-2">رمز عبور جدید (اختیاری)</label>
              <div className="relative">
                <Lock className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="در صورت عدم تغییر، خالی بگذارید"
                  className="w-full bg-bg-primary border border-border-default rounded-xl pr-11 pl-4 py-3 text-xs md:text-sm placeholder:text-[11px] md:placeholder:text-sm text-text-primary outline-none focus:border-accent-primary transition-colors"
                  minLength={6}
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="bg-accent-primary hover:bg-accent-secondary disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2 shadow-sm"
              >
                {isLoading ? (
                  <span>در حال ذخیره...</span>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>ذخیره تغییرات</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </section>

        {/* Appearance Settings */}
        <section className="bg-bg-secondary border border-border-subtle rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-6 border-b border-border-subtle pb-4">
            <Palette className="w-5 h-5 text-accent-primary" />
            <h2 className="text-xl font-bold text-text-primary">ظاهر برنامه</h2>
          </div>

          <div>
            <label className="block text-sm text-text-secondary mb-4">تم رنگی</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {THEMES.map((theme) => {
                const Icon = theme.icon;
                return (
                  <button
                    key={theme.id}
                    onClick={() => setCurrentTheme(theme.id)}
                    className={clsx(
                      "flex flex-col items-center gap-3 p-4 rounded-xl border-2 transition-all duration-300",
                      currentTheme === theme.id 
                        ? "border-accent-primary bg-accent-glow" 
                        : "border-border-default hover:border-accent-primary/50 bg-bg-primary"
                    )}
                  >
                    <div className={clsx("w-8 h-8 rounded-full flex items-center justify-center", theme.color)}>
                      <Icon className="w-4 h-4 text-gray-100" />
                    </div>
                    <span className="text-sm font-medium">{theme.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
