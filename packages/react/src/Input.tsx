import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from './cn';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Visible label. Required for accessibility — use `aria-label` only when a visible label is impossible. */
  label?: ReactNode;
  /** Helper text under the field. */
  hint?: ReactNode;
  /** Error message. Turns the field red and is announced to screen readers. */
  error?: ReactNode;
  /** Wrapper class. `className` goes to the <input>. */
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, id, className, containerClassName, ...props },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-fg">
          {label}
        </label>
      )}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}
        className={cn(
          'h-(--yolo-input-height) w-full rounded-(--yolo-input-radius) border border-(color:--yolo-input-border)',
          'bg-(--yolo-input-bg) px-(--yolo-input-padding-x) text-base text-fg placeholder:text-fg-muted',
          'transition-[border-color,box-shadow] duration-150 ease-standard hover:border-(color:--yolo-input-border-hover)',
          'focus-visible:border-(color:--yolo-input-border-focus) focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(color:--yolo-input-border-focus)',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-(color:--yolo-input-border-error) focus-visible:outline-(color:--yolo-input-border-error)',
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={errorId} role="alert" className="text-sm text-danger-text">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="text-sm text-fg-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
