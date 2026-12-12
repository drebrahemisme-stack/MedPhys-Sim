import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

const baseField =
  'w-full h-10 px-3 bg-surface-elevated border border-border text-text placeholder:text-text-muted ' +
  'transition-colors duration-150 focus:border-primary focus:outline-none disabled:opacity-50';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helper, className, id, ...rest }, ref) => {
    const fieldId = id ?? `input-${Math.random().toString(36).slice(2, 8)}`;
    return (
      <div className="w-full space-y-1">
        {label && (
          <label htmlFor={fieldId} className="block text-sm font-medium text-text">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-err` : helper ? `${fieldId}-help` : undefined}
          className={cn(baseField, error && 'border-danger', className)}
          style={{ borderRadius: 'var(--btn-radius)' }}
          {...rest}
        />
        {error && <p id={`${fieldId}-err`} className="text-xs text-danger">{error}</p>}
        {!error && helper && <p id={`${fieldId}-help`} className="text-xs text-text-muted">{helper}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helper, className, id, rows = 4, ...rest }, ref) => {
    const fieldId = id ?? `ta-${Math.random().toString(36).slice(2, 8)}`;
    return (
      <div className="w-full space-y-1">
        {label && (
          <label htmlFor={fieldId} className="block text-sm font-medium text-text">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          aria-invalid={!!error}
          className={cn(baseField, 'h-auto py-2 resize-y min-h-[6rem]', error && 'border-danger', className)}
          style={{ borderRadius: 'var(--btn-radius)' }}
          {...rest}
        />
        {error && <p className="text-xs text-danger">{error}</p>}
        {!error && helper && <p className="text-xs text-text-muted">{helper}</p>}
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

export function RadioGroup({
  name,
  options,
  value,
  onChange,
  label,
}: {
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (v: string) => void;
  label?: string;
}) {
  return (
    <fieldset className="w-full space-y-2">
      {label && <legend className="text-sm font-medium text-text mb-1">{label}</legend>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              'flex items-start gap-3 p-3 border cursor-pointer transition-colors',
              value === o.value ? 'border-primary bg-surface' : 'border-border hover:bg-surface'
            )}
            style={{ borderRadius: 'var(--btn-radius)' }}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              className="mt-1 accent-primary"
            />
            <span className="flex-1">
              <span className="block text-sm font-medium">{o.label}</span>
              {o.description && (
                <span className="block text-xs text-text-muted mt-0.5">{o.description}</span>
              )}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
