import { useState, FormEvent } from 'react';
import { Calendar, User, Mail, Lock, ArrowLeft, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function AuthScreen() {
  const { login, register, isLoading, error } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  
  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (isLogin) {
      if (!email || !password) {
        setFormError('لطفا ایمیل و رمز عبور را وارد کنید.');
        return;
      }
      await login(email, password); // in a real app, hash the password
    } else {
      if (!name || !email || !password) {
        setFormError('لطفا تمام فیلدها را پر کنید.');
        return;
      }
      if (password !== confirmPassword) {
        setFormError('رمز عبور و تکرار آن یکسان نیستند.');
        return;
      }
      await register(name, email, password); // local hash
    }
  };

  return (
    <div className="min-h-screen bg-bg-secondary flex flex-col items-center justify-center p-4 font-sans text-text-primary" data-theme="dark">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-primary opacity-20 blur-[100px] rounded-full"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-info opacity-20 blur-[100px] rounded-full"></div>
      </div>

      <div className="bg-bg-primary/80 backdrop-blur-xl border border-border-subtle p-8 rounded-3xl shadow-2xl max-w-md w-full z-10 animate-in slide-in-from-bottom-8 duration-700">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-accent-primary/10 rounded-2xl flex items-center justify-center border border-accent-primary/20">
            <Calendar className="w-8 h-8 text-accent-primary" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-center mb-2">{isLogin ? 'ورود به حساب کاربری' : 'ثبت نام'}</h1>
        <p className="text-text-muted text-center mb-8 text-sm">
          {isLogin ? 'خوش برگشتید! برای ادامه اطلاعات خود را وارد کنید.' : 'به پلنر شخصی خود خوش آمدید. حساب جدید بسازید.'}
        </p>

        {(error || formError) && (
          <div className="bg-danger/10 border border-danger/20 text-danger text-sm p-3 rounded-xl mb-6 text-center">
            {error || formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-text-muted" />
              </div>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-bg-secondary border border-border-subtle rounded-xl py-3 pr-10 pl-4 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-text-muted"
                placeholder="نام کامل شما..."
                dir="rtl"
              />
            </div>
          )}
          
          <div className="relative">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Mail className="h-5 w-5 text-text-muted" />
            </div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-bg-secondary border border-border-subtle rounded-xl py-3 pr-10 pl-4 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-text-muted text-left"
              placeholder="Email address"
              dir="ltr"
            />
          </div>

          <div className="relative">
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-text-muted" />
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-bg-secondary border border-border-subtle rounded-xl py-3 pr-10 pl-4 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-text-muted text-left"
              placeholder="Password"
              dir="ltr"
            />
          </div>

          {!isLogin && (
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <Lock className="h-5 w-5 text-text-muted" />
              </div>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full bg-bg-secondary border border-border-subtle rounded-xl py-3 pr-10 pl-4 focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary transition-all placeholder:text-text-muted text-left"
                placeholder="Confirm Password"
                dir="ltr"
              />
            </div>
          )}
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-accent-primary hover:bg-accent-secondary disabled:opacity-50 text-white rounded-xl py-3 px-4 font-bold transition-all shadow-lg shadow-accent-glow flex items-center justify-center gap-2 group mt-6"
          >
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
              <>
                <span>{isLogin ? 'ورود به پلنر' : 'ثبت نام و ورود'}</span>
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button 
            onClick={() => { setIsLogin(!isLogin); setFormError(''); }}
            className="text-sm text-text-muted hover:text-accent-primary transition-colors"
          >
            {isLogin ? 'حساب کاربری ندارید؟ ثبت نام کنید' : 'قبلاً ثبت نام کرده‌اید؟ وارد شوید'}
          </button>
        </div>

        <div className="mt-8 text-center text-xs text-text-muted">
          تمام اطلاعات شما فقط روی مرورگر خودتان (Local) ذخیره می‌شود.
        </div>
      </div>
    </div>
  );
}
