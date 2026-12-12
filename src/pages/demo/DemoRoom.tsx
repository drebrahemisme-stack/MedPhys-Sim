import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

export default function DemoRoom() {
  const { user } = useAuth();
  const { showToast } = useToast();

  return (
    <div className="max-w-4xl mx-auto w-full mt-4 sm:mt-8 space-y-6">
      {/* Demo Banner */}
      {user?.registrationStatus === 'demo' && (
        <div className="bg-warning/20 border border-warning text-text p-4 rounded-soft shadow-in flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">⏳</span>
            <div>
              <p className="font-bold">أنت في وضع الديمو (30 دقيقة)</p>
              <p className="text-sm text-dim">مقتصر على غرفة جهاز CT فقط.</p>
            </div>
          </div>
          <Button 
            size="sm" 
            kind="secondary" 
            onClick={() => showToast('سيتم تفعيل طلب الوصول قريباً', 'info')}
          >
            طلب وصول كامل
          </Button>
        </div>
      )}

      {/* CT Device Room Placeholder */}
      <Card title="غرفة جهاز الأشعة المقطعية (CT)" className="text-center py-16 space-y-6">
        <div className="text-6xl">🩻</div>
        <div>
          <h3 className="text-xl font-bold text-text mb-2">واجهة الجهاز</h3>
          <p className="text-dim max-w-md mx-auto">
            هذه الصفحة مخصصة لاستكشاف الأجزاء والمحاضرات المجانية في وضع الديمو. 
            (سيتم بناء غرفة الجهاز بالكامل في الشاتس المخصصة لذلك).
          </p>
        </div>
      </Card>
    </div>
  );
}
