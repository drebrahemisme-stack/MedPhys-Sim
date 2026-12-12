import { cn } from '../../lib/cn';

export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const s = { sm: 'h-4 w-4 border-2', md: 'h-6 w-6 border-2', lg: 'h-10 w-10 border-[3px]' }[size];
  return (
    <span
      role="status"
      aria-label="loading"
      className={cn('inline-block rounded-full border-current border-t-transparent animate-spin', s)}
    />
  );
}

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
}

const toastColor: Record<ToastType, string> = {
  success: 'border-success text-success',
  error: 'border-danger text-danger',
  warning: 'border-warning text-warning',
  info: 'border-primary text-primary',
};

export function Toast({ type, message }: Omit<ToastItem, 'id'>) {
  return (
    <div
      role="alert"
      className={cn(
        'w-full sm:w-80 min-h-12 px-4 py-3 bg-surface-elevated shadow-lg',
        'border-s-4 flex items-center gap-3',
        toastColor[type]
      )}
      style={{ borderRadius: 'var(--btn-radius)' }}
    >
      <span className="text-sm font-medium flex-1">{message}</span>
    </div>
  );
}
