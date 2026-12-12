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

const toastBorder: Record<ToastType, string> = {
  success: 'border-safe',
  error: 'border-high',
  warning: 'border-mild',
  info: 'border-accent',
};

export function Toast({ type, message }: Omit<ToastItem, 'id'>) {
  return (
    <div
      role="alert"
      className={cn(
        'w-full sm:w-80 min-h-12 px-4 py-3 bg-bg shadow-out',
        'border-s-4 flex items-center gap-3',
        toastBorder[type]
      )}
      style={{ borderRadius: 'var(--radius)' }}
    >
      <span className="text-sm font-bold flex-1 text-text">{message}</span>
    </div>
  );
}
