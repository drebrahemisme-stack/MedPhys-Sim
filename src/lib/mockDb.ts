import { RegistrationRequest } from '../types';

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
  // منع التكرار لو نفس الإيميل سجل تاني
  const filtered = current.filter(r => r.email !== req.email);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...filtered, req]));
}

export function updateMockRequestStatus(id: string, status: 'approved' | 'rejected') {
  const current = getMockRequests();
  const updated = current.map(r => r.id === id ? { ...r, status } : r);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}
