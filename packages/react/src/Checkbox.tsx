import { forwardRef, useId, type ReactNode } from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { cn } from './cn';
import { FieldMessage } from './Field';
import { CheckIcon, MinusIcon } from './icons';

export interface CheckboxProps extends Omit<CheckboxPrimitive.CheckboxProps, 'children'> {
  /** Visible label. Clicking it toggles the box. */
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  /** Wrapper class. `className` goes to the box. */
  containerClassName?: string;
}

/** A checkbox with label, hint and error. Supports `checked="indeterminate"`. */
export const Checkbox = forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox(
  { label, hint, error, id, className, containerClassName, ...props },
  ref,
) {
  const autoId = useId();
  const boxId = id ?? autoId;
  const hintId = hint ? `${boxId}-hint` : undefined;
  const errorId = error ? `${boxId}-error` : undefined;

  return (
    <div className={cn('flex flex-col gap-1.5', containerClassName)}>
      <div className="flex items-start gap-3">
        <CheckboxPrimitive.Root
          ref={ref}
          id={boxId}
          aria-invalid={error ? true : undefined}
          aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}
          className={cn(
            'peer mt-[0.15em] grid size-(--yolo-checkbox-size) shrink-0 place-items-center rounded-(--yolo-checkbox-radius)',
            'border border-(color:--yolo-checkbox-border) bg-(--yolo-checkbox-bg) transition-[background-color,border-color] duration-150 ease-standard',
            'hover:border-(color:--yolo-checkbox-border-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
            'data-[state=checked]:border-(color:--yolo-checkbox-bg-checked) data-[state=checked]:bg-(--yolo-checkbox-bg-checked) data-[state=checked]:text-(color:--yolo-checkbox-fg-checked)',
            'data-[state=indeterminate]:border-(color:--yolo-checkbox-bg-checked) data-[state=indeterminate]:bg-(--yolo-checkbox-bg-checked) data-[state=indeterminate]:text-(color:--yolo-checkbox-fg-checked)',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-(color:--yolo-checkbox-border-error)',
            className,
          )}
          {...props}
        >
          <CheckboxPrimitive.Indicator className="group grid place-items-center">
            <CheckIcon className="size-3.5 group-data-[state=indeterminate]:hidden" />
            <MinusIcon className="hidden size-3.5 group-data-[state=indeterminate]:block" />
          </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
        {label && (
          <label htmlFor={boxId} className="cursor-pointer text-sm text-fg peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
            {label}
          </label>
        )}
      </div>
      {(hint || error) && (
        <div className="pl-8">
          <FieldMessage id={hintId} hint={hint} error={error} errorId={errorId} />
        </div>
      )}
    </div>
  );
});
