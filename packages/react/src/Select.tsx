import { forwardRef, useId, useRef, type ReactNode } from 'react';
import * as SelectPrimitive from '@radix-ui/react-select';
import { cn } from './cn';
import { FieldMessage } from './Field';
import { CheckIcon, ChevronDownIcon } from './icons';
import { useClosestLang } from './useClosestLang';

export interface SelectProps extends Omit<SelectPrimitive.SelectProps, 'children'> {
  /** Visible label, linked to the trigger. */
  label?: ReactNode;
  /** Shown in the trigger before a value is picked. */
  placeholder?: ReactNode;
  hint?: ReactNode;
  /** Error text. Marks the trigger invalid and is announced. */
  error?: ReactNode;
  /** SelectItem elements. */
  children: ReactNode;
  id?: string;
  /** Class for the wrapper. */
  className?: string;
  /** Class for the trigger button. */
  triggerClassName?: string;
}

/**
 * A single-choice dropdown built on Radix Select: full keyboard support, type-ahead, and screen-reader labels.
 * Looks identical to Input, so the two can share a form row.
 */
export function Select({ label, placeholder, hint, error, children, id, className, triggerClassName, ...props }: SelectProps) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const hintId = hint ? `${triggerId}-hint` : undefined;
  const errorId = error ? `${triggerId}-error` : undefined;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const lang = useClosestLang(triggerRef);

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      {label && (
        <label htmlFor={triggerId} className="text-sm font-medium text-fg">
          {label}
        </label>
      )}
      <SelectPrimitive.Root {...props}>
        <SelectPrimitive.Trigger
          ref={triggerRef}
          id={triggerId}
          aria-invalid={error ? true : undefined}
          aria-describedby={[errorId, hintId].filter(Boolean).join(' ') || undefined}
          className={cn(
            'group flex h-(--yolo-input-height) w-full items-center justify-between gap-2 rounded-(--yolo-input-radius)',
            'border border-(color:--yolo-input-border) bg-(--yolo-input-bg) px-(--yolo-input-padding-x) text-left text-base text-fg',
            'transition-[border-color] duration-150 ease-standard hover:border-(color:--yolo-input-border-hover)',
            'focus-visible:border-(color:--yolo-input-border-focus) focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-(color:--yolo-input-border-focus)',
            'data-[placeholder]:text-fg-muted disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-(color:--yolo-input-border-error)',
            triggerClassName,
          )}
        >
          <span className="truncate">
            <SelectPrimitive.Value placeholder={placeholder} />
          </span>
          <SelectPrimitive.Icon asChild>
            <ChevronDownIcon className="size-4 shrink-0 text-fg-muted transition-transform duration-150 group-data-[state=open]:rotate-180" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            lang={lang}
            position="popper"
            sideOffset={6}
            className={cn(
              'z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden',
              'rounded-(--yolo-select-content-radius) border border-(color:--yolo-select-content-border) bg-(--yolo-select-content-bg) text-fg shadow-(--yolo-select-content-shadow)',
              'data-[state=open]:animate-yolo-pop-in data-[state=closed]:animate-yolo-pop-out',
            )}
          >
            <SelectPrimitive.Viewport className="p-1">{children}</SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>
      <FieldMessage id={hintId} hint={hint} error={error} errorId={errorId} />
    </div>
  );
}

export const SelectItem = forwardRef<HTMLDivElement, SelectPrimitive.SelectItemProps>(function SelectItem(
  { className, children, ...props },
  ref,
) {
  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(
        'relative flex min-h-(--yolo-select-item-height) cursor-default items-center rounded-(--yolo-select-item-radius) py-1.5 pr-8 pl-3 text-sm outline-none select-none',
        'data-[highlighted]:bg-(--yolo-select-item-bg-highlight) data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-2.5 text-(color:--yolo-select-item-check)">
        <CheckIcon className="size-4" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  );
});

/** Group heading inside a Select. */
export function SelectLabel({ className, ...props }: SelectPrimitive.SelectLabelProps) {
  return <SelectPrimitive.Label className={cn('px-3 pt-2 pb-1 text-xs text-fg-muted', className)} {...props} />;
}
export const SelectGroup = SelectPrimitive.Group;
export function SelectSeparator({ className, ...props }: SelectPrimitive.SelectSeparatorProps) {
  return <SelectPrimitive.Separator className={cn('my-1 h-px bg-line', className)} {...props} />;
}
