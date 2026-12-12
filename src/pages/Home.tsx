import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ROUTES } from '../lib/constants';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="max-w-3xl mx-auto space-y-6 mt-8">
      <Card title="مرحباً بك في MedPhys Sim">
        <p className="text-dim mb-6">
          منصة تدريب تفاعلية للفيزيائيين الطبيين. (هذه صفحة مؤقتة)
        </p>
        <div className="flex gap-4">
          <Button onClick={() => navigate(ROUTES.LOGIN)}>تسجيل الدخول</Button>
          <Button kind="secondary" onClick={() => navigate(ROUTES.REGISTER)}>حساب جديد</Button>
        </div>
      </Card>
    </div>
  );
}
