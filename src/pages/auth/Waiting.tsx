import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { ROUTES } from '../../lib/constants';

export default function Waiting() {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto w-full mt-12 px-4 text-center">
      <Card padding="lg" className="flex flex-col items-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-bg shadow-out flex items-center justify-center text-4xl text-accent animate-pulse">
          ⏳
        </div>
        
        <div className="space-y-2">
          <h2 className="text-xl font-bold text-text">طلبك قيد المراجعة</h2>
          <p className="text-dim text-sm">
            لقد تم استلام طلبك بنجاح. سيتم مراجعته من قبل الإدارة، وستصلك رسالة عند الموافقة عليه.
          </p>
        </div>

        <div className="flex flex-col w-full gap-3 pt-4">
          <Button kind="primary" className="w-full" onClick={() => window.location.reload()}>
            تحديث الحالة
          </Button>
          <Button kind="ghost" className="w-full" onClick={() => navigate(ROUTES.LOGIN)}>
            العودة لتسجيل الدخول
          </Button>
        </div>
      </Card>
    </div>
  );
}
