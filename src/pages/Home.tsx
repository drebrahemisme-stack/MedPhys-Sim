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
