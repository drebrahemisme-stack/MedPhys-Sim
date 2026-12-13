import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ROUTES } from '../lib/constants';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Home() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="max-w-5xl mx-auto space-y-8 mt-8">
      {/* Welcome Card */}
      <Card title="مرحباً بك في MedPhys Sim">
        <p className="text-dim mb-6">
          منصة تدريب تفاعلية للفيزيائيين الطبيين.
        </p>
        
        {user ? (
          <div className="space-y-4">
            <p className="text-accent font-bold">أنت مسجل الدخول حالياً كـ: {user.role}</p>
            <div className="flex flex-wrap gap-3">
              {user.role === 'admin' && (
                <Button onClick={() => navigate(ROUTES.ADMIN)}>لوحة التحكم</Button>
              )}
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

      {/* Devices Section */}
      <div>
        <h2 className="text-2xl font-bold text-text mb-4 px-2">غرف الأجهزة</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* CT Card */}
          <Card 
            className="flex flex-col items-center justify-center text-center p-8 space-y-4 cursor-pointer border-2 border-transparent hover:border-accent/20 transition-all duration-300 group" 
            onClick={() => navigate('/devices/ct')}
          >
            <div className="text-6xl group-hover:scale-110 transition-transform duration-300">🩻</div>
            <div>
              <h3 className="text-xl font-bold text-text">جهاز الأشعة المقطعية</h3>
              <p className="text-sm text-dim mt-1">CT Scanner</p>
            </div>
            <Button className="w-full mt-4 pointer-events-none" kind="primary">
              دخول الغرفة
            </Button>
          </Card>

          {/* Linac Card (Locked) */}
          <Card className="flex flex-col items-center justify-center text-center p-8 space-y-4 opacity-60 grayscale relative overflow-hidden">
            <div className="absolute top-4 right-4 text-2xl">🔒</div>
            <div className="text-6xl">⚡</div>
            <div>
              <h3 className="text-xl font-bold text-text">جهاز المسرع الخطي</h3>
              <p className="text-sm text-dim mt-1">Linac (قريباً)</p>
            </div>
            <Button className="w-full mt-4" kind="secondary" disabled>
              مغلق
            </Button>
          </Card>

        </div>
      </div>
    </div>
  );
}
