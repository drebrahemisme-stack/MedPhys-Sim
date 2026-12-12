import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Form';
import { ROUTES } from '../../lib/constants';
import { cn } from '../../lib/cn';

export default function Login() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'google' | 'email'>('google');

  return (
    <div className="max-w-md mx-auto w-full mt-8 sm:mt-12 px-4">
      <Card padding="lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-text">تسجيل الدخول</h2>
        
        {/* Tabs */}
        <div className="flex bg-bg shadow-in rounded-soft p-1 mb-6">
          <button
            onClick={() => setTab('google')}
            className={cn(
              "flex-1 py-2 text-sm font-bold rounded-soft transition-all",
              tab === 'google' ? "bg-bg shadow-out text-accent" : "text-dim hover:text-text"
            )}
          >
            Google
          </button>
          <button
            onClick={() => setTab('email')}
            className={cn(
              "flex-1 py-2 text-sm font-bold rounded-soft transition-all",
              tab === 'email' ? "bg-bg shadow-out text-accent" : "text-dim hover:text-text"
            )}
          >
            البريد الإلكتروني
          </button>
        </div>

        {/* Google Tab */}
        {tab === 'google' && (
          <div className="space-y-4">
            <Button size="lg" className="w-full" icon="🇬">
              الدخول باستخدام Google
            </Button>
          </div>
        )}

        {/* Email Tab */}
        {tab === 'email' && (
          <div className="space-y-4">
            <Input label="البريد الإلكتروني" type="email" placeholder="name@example.com" />
            <Input label="كلمة المرور" type="password" placeholder="••••••••" />
            <Button size="lg" className="w-full mt-2">
              تسجيل الدخول
            </Button>
          </div>
        )}

        <div className="mt-6 pt-6 border-t border-bg/50 flex flex-col items-center gap-3">
          <Button kind="ghost" size="sm" onClick={() => navigate(ROUTES.REGISTER)}>
            ليس لديك حساب؟ أنشئ حساباً جديداً
          </Button>
          <Button kind="secondary" size="sm" className="w-full">
            تجربة الديمو (بدون حساب)
          </Button>
        </div>
      </Card>
    </div>
  );
}
