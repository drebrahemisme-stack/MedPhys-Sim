import { RegistrationRequest } from '../types';

// ── 1. نظام طلبات الانضمام (موجود من CORE-01) ──
const STORAGE_KEY = 'medphys_mock_requests';

export function getMockRequests(): RegistrationRequest[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveMockRequest(req: RegistrationRequest) {
  const current = getMockRequests();
  const filtered = current.filter(r => r.email !== req.email);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...filtered, req]));
}

export function updateMockRequestStatus(id: string, status: 'approved' | 'rejected') {
  const current = getMockRequests();
  const updated = current.map(r => r.id === id ? { ...r, status } : r);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

// ── 2. بيانات جهاز الـ CT (جديد) ──
export interface CTPart {
  id: string;
  name: string;
  description: string;
  x: number; // إحداثيات النسبة المئوية (0-100)
  y: number;
}

export interface CTDevice {
  id: string;
  name: string;
  model: string;
  parts: CTPart[];
}

export const MOCK_CT_DEVICE: CTDevice = {
  id: 'ct-1',
  name: 'جهاز الأشعة المقطعية',
  model: 'Siemens Somatom Go.Up',
  parts: [
    { id: 'gantry', name: 'Gantry (الهيكل الدائري)', description: 'يحتوي على أنبوب الأشعة والكاشفات التي تدور حول المريض لالتقاط الصور.', x: 40, y: 50 },
    { id: 'table', name: 'Patient Table (طاولة المريض)', description: 'طاولة متحركة توضع عليها المريضة وتتحرك داخل الـ Gantry.', x: 60, y: 75 },
    { id: 'xray', name: 'X-Ray Tube (أنبوب الأشعة)', description: 'المصدر الذي ينتج أشعة إكس. يتحكم فيه الفيزيائي لضبط الجرعة.', x: 30, y: 40 },
    { id: 'detector', name: 'Detector Array (المستشعرات)', description: 'تحول الأشعة السينية إلى إشارات ضوئية لتحويلها إلى صورة.', x: 50, y: 40 },
    { id: 'console', name: 'Operator Console (لوحة التحكم)', description: 'شاشة الكمبيوتر التي يتحكم منها الفني في إعدادات المسح.', x: 80, y: 30 },
    { id: 'injector', name: 'Contrast Injector (حاقن الصبغة)', description: 'جهاز يضخ صبغة التباين في دم المريض قبل التصوير.', x: 85, y: 60 },
  ],
};
