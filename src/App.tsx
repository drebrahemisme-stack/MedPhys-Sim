import { useState, useEffect } from 'react';
import { PageWrapper } from './components/layout/PageWrapper';
import { Button } from './components/ui/Button';
import { Input, RadioGroup, Textarea } from './components/ui/Form';
import { Card } from './components/ui/Card';
import { Modal } from './components/ui/Overlay';
import { Spinner, Toast } from './components/ui/Feedback';

const THEMES = [
  { id: '', name: 'Medical Blue' },
  { id: 'rose', name: 'Rose' },
  { id: 'dark', name: 'Dark' },
  { id: 'mint', name: 'Mint' },
  { id: 'lavender', name: 'Lavender' },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState('student');
  const [theme, setTheme] = useState('');

  useEffect(() => {
    if (theme) {
      document.body.setAttribute('data-theme', theme);
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [theme]);

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto w-full space-y-8 pb-20">
        <header className="text-center space-y-2 mt-4">
          <h1 className="text-3xl font-bold text-text">MedPhys Sim — Layout</h1>
          <p className="text-dim">تجربة الهيكل الأساسي مع التصميم الجديد</p>
        </header>

        {/* Theme Switcher */}
        <Card title="Themes" padding="sm">
          <div className="flex flex-wrap gap-3">
            {THEMES.map((t) => (
              <Button
                key={t.id}
                size="sm"
                kind={theme === t.id ? 'primary' : 'secondary'}
                onClick={() => setTheme(t.id)}
              >
                {t.name}
              </Button>
            ))}
          </div>
        </Card>

        <Card title="Buttons">
          <div className="flex flex-wrap gap-4">
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg">Large</Button>
            <Button kind="secondary">Secondary</Button>
            <Button kind="ghost">Ghost</Button>
            <Button kind="danger">Danger</Button>
            <Button loading>Loading</Button>
          </div>
        </Card>

        <Card title="Form Elements">
          <div className="space-y-6">
            <Input label="الاسم" placeholder="اكتب اسمك هنا..." helper="سيظهر للآخرين" />
            <Input label="بريد إلكتروني" type="email" error="بريد غير صالح" />
            <Textarea label="رسالة" placeholder="اكتب رسالتك هنا..." />
            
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
          <div className="space-y-4">
            <div className="flex gap-4 items-center">
              <Spinner size="sm" />
              <Spinner />
              <Spinner size="lg" />
            </div>
            <Toast type="success" message="تم الحفظ بنجاح!" />
            <Toast type="error" message="حدث خطأ ما" />
          </div>
        </Card>

        <Card title="Modal">
          <Button onClick={() => setOpen(true)}>فتح المودال</Button>
          <Modal open={open} onClose={() => setOpen(false)} title="نافذة تجريبية">
            <div className="space-y-4">
              <p className="text-text">هذا محتوى داخل المودال.</p>
              <div className="flex justify-end gap-2">
                <Button kind="secondary" onClick={() => setOpen(false)}>إلغاء</Button>
                <Button onClick={() => setOpen(false)}>موافق</Button>
              </div>
            </div>
          </Modal>
        </Card>
      </div>
    </PageWrapper>
  );
}
