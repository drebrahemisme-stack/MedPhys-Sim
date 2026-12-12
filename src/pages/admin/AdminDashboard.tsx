import { Card } from '../../components/ui/Card';

export default function AdminDashboard() {
  return (
    <div className="max-w-4xl mx-auto w-full mt-8">
      <Card title="لوحة التحكم (Admin)">
        <p className="text-dim mb-6">
          مرحباً أيها المدير. من هنا يمكنك مراجعة طلبات الانضمام وإدارة المستخدمين.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-6 bg-bg shadow-in rounded-soft flex flex-col justify-center items-center">
            <span className="text-3xl font-bold text-accent mb-2">0</span>
            <span className="text-sm text-dim font-bold">طلبات معلقة</span>
          </div>
          
          <div className="p-6 bg-bg shadow-in rounded-soft flex flex-col justify-center items-center">
            <span className="text-3xl font-bold text-safe mb-2">0</span>
            <span className="text-sm text-dim font-bold">مستخدمين نشطين</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
