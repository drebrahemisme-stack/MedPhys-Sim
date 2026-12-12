import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ROUTES } from '../lib/constants';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';

export default function Home() {
  const navigate = useNavigate();
  const { user, mockLogin, logout } = useAuth();
  const { showToast } = useToast();

  const handleLogin = (role: 'admin' | 'trainee') => {
    mockLogin(role);
    showToast(`تم تسجيل الدخول بنجاح كـ ${role === 'admin' ? 'أدمن' : 'طالب'}`, 'success');
    if (role === 'admin') navigate(ROUTES.ADMIN);
  };

  const handleLogout = () => {
    logout();
    showToast('تم تسجيل الخروج', 'info');
    navigate(ROUTES.HOME);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 mt-8">
      <Card title="مرحباً بك في MedPhys Sim">
        <p className="text-dim mb-6">
          منصة تدريب تفاعلية للفيزيائيين الطبيين. (هذه صفحة مؤقتة)
        </p>
        
        {user ? (
          <div className="space-y-4">
            <div className="p-4 bg-bg shadow-in rounded-soft">
              <p className="text-sm font-bold text-text mb-2">حالة الدخول الحالية:</p>
              <p className="text-accent">البريد: {user.email}</p>
              <p className="text-accent">الصلاحية: {user.role}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => navigate(ROUTES.ADMIN)}>الدخول للوحة التحكم</Button>
              <Button kind="danger" onClick={handleLogout}>تسجيل الخروج</Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-dim">أنت غير مسجل دخول حالياً. (استخدم الأزرار أدناه للتجربة)</p>
            <div className="flex flex-wrap gap-3">
              <Button kind="secondary" onClick={() => handleLogin('admin')}>تجربة دخول كـ Admin</Button>
              <Button kind="secondary" onClick={() => handleLogin('trainee')}>تجربة دخول كـ Trainee</Button>
              <Button onClick={() => navigate(ROUTES.LOGIN)}>الذهاب لصفحة الدخول</Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
