import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input, RadioGroup, Textarea } from '../../components/ui/Form';
import { ROUTES } from '../../lib/constants';
import { useToast } from '../../contexts/ToastContext';
import { saveMockRequest } from '../../lib/mockDb';

export default function Register() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('student');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // حفظ الطلب في الذاكرة المؤقتة (Mock)
    saveMockRequest({
      id: Math.random().toString(36).substring(2, 9),
      displayName,
      email,
      userTypeId: userType,
      requestedDevices: ['ct'], // قيمة مبدئية
      message,
      status: 'pending',
    });

    showToast('تم إرسال طلبك بنجاح، بانتظار موافقة الإدارة.', 'success');
    navigate(ROUTES.WAITING);
  };

  return (
    <div className="max-w-lg mx-auto w-full mt-8 sm:mt-12 px-4 pb-12">
      <Card padding="lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-text">إنشاء حساب جديد</h2>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input 
            label="الاسم بالكامل" 
            placeholder="أحمد محمد" 
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required 
          />
          <Input 
            label="البريد الإلكتروني" 
            type="email" 
            placeholder="name@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <Input 
            label="كلمة المرور" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
            minLength={8} 
          />
          
          <RadioGroup
            name="userType"
            label="نوع الحساب"
            value={userType}
            onChange={setUserType}
            options={[
              { value: 'student', label: 'طالب', description: 'فيزياء طبية / طالب' },
              { value: 'expert', label: 'خبير', description: 'فيزيائي طبي ممارس' },
            ]}
          />

          <Textarea 
            label="رسالة إلى الإدارة (اختياري)" 
            placeholder="لماذا ترغب في الانضمام للمنصة؟" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <Button type="submit" size="lg" className="w-full mt-4">
            إرسال طلب الانضمام
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-bg/50 text-center">
          <Button kind="ghost" size="sm" onClick={() => navigate(ROUTES.LOGIN)}>
            لديك حساب بالفعل؟ سجل الدخول
          </Button>
        </div>
      </Card>
    </div>
  );
}
