import { useState } from 'react';
import { Button } from './components/ui/Button';
import { Input, RadioGroup, Textarea } from './components/ui/Form';
import { Card } from './components/ui/Card';
import { Modal } from './components/ui/Overlay';
import { Spinner, Toast } from './components/ui/Feedback';

export default function App() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState('student');

  return (
    <main className="flex-1 p-4 sm:p-6 max-w-3xl mx-auto w-full space-y-6">
      <h1 className="text-3xl font-bold">MedPhys Sim — UI Primitives</h1>

      <Card title="Buttons">
        <div className="flex flex-wrap gap-2">
          <Button size="sm">Small</Button>
          <Button>Medium</Button>
          <Button size="lg">Large</Button>
          <Button kind="secondary">Secondary</Button>
          <Button kind="ghost">Ghost</Button>
          <Button kind="danger">Danger</Button>
          <Button loading>Loading</Button>
        </div>
      </Card>

      <Card title="Form">
        <div className="space-y-4">
          <Input label="الاسم" placeholder="اسمك" helper="سيظهر للآخرين" />
          <Input label="بريد" type="email" error="بريد غير صالح" />
          <Textarea label="رسالة" placeholder="اكتب رسالتك..." />
          <RadioGroup
            name="ut"
            label="نوع المستخدم"
            value={kind}
            onChange={setKind}
            options={[
              { value: 'student', label: 'طالب', description: 'فيزياء طبية' },
              { value: 'expert', label: 'خبير', description: 'ممارس' },
            ]}
          />
        </div>
      </Card>

      <Card title="Feedback">
        <div className="space-y-2">
          <div className="flex gap-2 items-center">
            <Spinner size="sm" />
            <Spinner />
            <Spinner size="lg" />
          </div>
          <Toast type="success" message="نجح!" />
          <Toast type="error" message="خطأ" />
          <Toast type="info" message="معلومة" />
          <Toast type="warning" message="تنبيه" />
        </div>
      </Card>

      <Card title="Modal">
        <Button onClick={() => setOpen(true)}>فتح المودال</Button>
        <Modal open={open} onClose={() => setOpen(false)} title="مثال">
          محتوى المودال
        </Modal>
      </Card>
    </main>
  );
}
