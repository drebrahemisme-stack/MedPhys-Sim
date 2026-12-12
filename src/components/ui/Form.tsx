import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

const baseField =
  'w-full bg-bg text-text placeholder:text-dim shadow-in rounded-soft ' +
  'transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent ' +
  'disabled:opacity-50 disabled:cursor-not-allowed';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helper, className, id, ...rest }, ref) => {
    const fieldId = id ?? `input-${Math.random().toString(36).slice(2, 8)}`;
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={fieldId} className="block text-sm font-bold text-text">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-err` : helper ? `${fieldId}-help` : undefined}
          className={cn('h-10 px-4', baseField, error && 'ring-2 ring-high ring-inset', className)}
          {...rest}
        />
        {error && <p id={`${fieldId}-err`} className="text-xs font-bold text-high mt-1">{error}</p>}
        {!error && helper && <p id={`${fieldId}-help`} className="text-xs text-dim mt-1">{helper}</p>}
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
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={fieldId} className="block text-sm font-bold text-text">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          aria-invalid={!!error}
          className={cn('py-3 px-4 resize-y min-h-[6rem]', baseField, error && 'ring-2 ring-high ring-inset', className)}
          {...rest}
        />
        {error && <p className="text-xs font-bold text-high mt-1">{error}</p>}
        {!error && helper && <p className="text-xs text-dim mt-1">{helper}</p>}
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
    <fieldset className="w-full space-y-3">
      {label && <legend className="text-sm font-bold text-text mb-2">{label}</legend>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((o) => {
          const isSelected = value === o.value;
          return (
            <label
              key={o.value}
              className={cn(
                'relative flex items-start gap-3 p-4 cursor-pointer rounded-soft transition-all duration-200',
                isSelected
                  ? 'bg-bg shadow-in ring-2 ring-accent'
                  : 'bg-bg shadow-out hover:scale-[1.02]'
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={isSelected}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              {/* Custom Radio Circle */}
              <span className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                isSelected ? "border-accent" : "border-dim"
              )}>
                {isSelected && <span className="h-2.5 w-2.5 rounded-full bg-accent" />}
              </span>
              
              <span className="flex-1">
                <span className={cn("block text-sm font-bold", isSelected ? "text-accent" : "text-text")}>
                  {o.label}
                </span>
                {o.description && (
                  <span className="block text-xs text-dim mt-1">{o.description}</span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
