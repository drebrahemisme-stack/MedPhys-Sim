import { useState, useEffect } from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useToast } from '../../contexts/ToastContext';
import { RegistrationRequest } from '../../types';
import { cn } from '../../lib/cn';
import { getMockRequests, updateMockRequestStatus } from '../../lib/mockDb';

export default function AdminDashboard() {
  const [requests, setRequests] = useState<RegistrationRequest[]>([]);
  const { showToast } = useToast();

  // تحميل البيانات عند فتح الصفحة
  useEffect(() => {
    setRequests(getMockRequests());
  }, []);

  const handleAction = (id: string, action: 'approved' | 'rejected') => {
    // 1. تحديث الذاكرة المؤقتة
    updateMockRequestStatus(id, action);
    
    // 2. تحديث الواجهة
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status: action } : r));
    
    // 3. إشعار
    showToast(action === 'approved' ? 'تمت الموافقة على الطلب' : 'تم رفض الطلب', action === 'approved' ? 'success' : 'error');
  };

  const pendingCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className="max-w-5xl mx-auto w-full mt-8 space-y-6">
      
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="flex flex-col justify-center items-center py-6">
          <span className="text-4xl font-bold text-accent mb-2">{pendingCount}</span>
          <span className="text-sm text-dim font-bold">طلبات معلقة</span>
        </Card>
        <Card className="flex flex-col justify-center items-center py-6">
          <span className="text-4xl font-bold text-safe mb-2">{requests.length - pendingCount}</span>
          <span className="text-sm text-dim font-bold">طلبات تمت مراجعتها</span>
        </Card>
      </div>

      {/* Requests List */}
      <Card title="طلبات الانضمام">
        <div className="space-y-4">
          {requests.map((req) => (
            <div key={req.id} className="p-4 bg-bg shadow-out rounded-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all">
              <div>
                <p className="font-bold text-text">{req.displayName}</p>
                <p className="text-sm text-dim">{req.email}</p>
                <div className="flex gap-2 mt-2">
                  <span className="text-xs bg-card px-2 py-1 rounded shadow-sm font-bold">
                    {req.userTypeId === 'student' ? 'طالب' : 'خبير'}
                  </span>
                  <span className={cn(
                    "text-xs px-2 py-1 rounded shadow-sm font-bold",
                    req.status === 'pending' ? 'text-warning' : req.status === 'approved' ? 'text-safe' : 'text-high'
                  )}>
                    {req.status === 'pending' ? 'قيد الانتظار' : req.status === 'approved' ? 'تمت الموافقة' : 'مرفوض'}
                  </span>
                </div>
              </div>

              {req.status === 'pending' && (
                <div className="flex gap-2 w-full sm:w-auto mt-4 sm:mt-0">
                  <Button size="sm" kind="primary" className="flex-1 sm:flex-none" onClick={() => handleAction(req.id, 'approved')}>
                    موافقة
                  </Button>
                  <Button size="sm" kind="danger" className="flex-1 sm:flex-none" onClick={() => handleAction(req.id, 'rejected')}>
                    رفض
                  </Button>
                </div>
              )}
            </div>
          ))}
          {requests.length === 0 && (
            <p className="text-center text-dim py-8">لا يوجد طلبات حالياً. يمكنك تجربة إنشاء حساب جديد من صفحة التسجيل.</p>
          )}
        </div>
      </Card>
    </div>
  );
}
