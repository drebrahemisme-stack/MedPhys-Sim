import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ROUTES } from '../lib/constants';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="max-w-3xl mx-auto space-y-6 mt-8">
      {/* ═══ الأجهزة المتاحة ═══ */}
      <Card title="الأجهزة">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* CT — مفتوح */}
          <button
            type="button"
            onClick={() => navigate('/devices/ct')}
            className="text-right rounded-soft bg-bg p-4 shadow-out hover:shadow-in transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-3xl" aria-hidden="true">🩻</span>
              <span className="text-[10px] font-bold text-accent bg-bg px-2 py-0.5 rounded-soft shadow-in">
                متاح
              </span>
            </div>
            <h3 className="text-sm font-bold text-text">جهاز CT</h3>
            <p className="text-xs text-dim mt-1 leading-relaxed">
              تعرّف على أجزاء الجهاز والاختبارات اليومية.
            </p>
          </button>

          {/* Linear Accelerator — مقفول */}
          <div className="text-right rounded-soft bg-bg p-4 shadow-in opacity-60 cursor-not-allowed">
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="text-3xl" aria-hidden="true">⚛️</span>
              <span className="text-[10px] font-bold text-dim bg-bg px-2 py-0.5 rounded-soft shadow-in">
                🔒 قريباً
              </span>
            </div>
            <h3 className="text-sm font-bold text-text">مسرّع خطي (Linac)</h3>
            <p className="text-xs text-dim mt-1 leading-relaxed">
              قيد التطوير — سيكون متاحاً قريباً.
            </p>
          </div>
        </div>
      </Card>

      {/* ═══ كارت الترحيب (من CORE-01 — بدون تغيير) ═══ */}
      <Card title="مرحباً بك في MedPhys Sim">
        <p className="text-dim mb-6">
          منصة تدريب تفاعلية للفيزيائيين الطبيين.
        </p>

        {user ? (
          <div className="space-y-4">
            <p className="text-accent font-bold">أنت مسجل الدخول حالياً كـ: {user.role}</p>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => navigate(ROUTES.ADMIN)}>لوحة التحكم</Button>
              <Button kind="danger" onClick={logout}>تسجيل الخروج</Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate(ROUTES.LOGIN)}>تسجيل الدخول</Button>
            <Button kind="secondary" onClick={() => navigate(ROUTES.REGISTER)}>حساب جديد</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
