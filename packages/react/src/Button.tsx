import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './cn';

export const buttonVariants = cva(
  'inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap ' +
    'rounded-(--yolo-button-radius) [font-weight:var(--yolo-button-font-weight)] ' +
    'transition-[background-color,border-color,color,transform] duration-150 ease-standard ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ' +
    'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        /** Ink on ground — the YOLO signature. One per view. */
        primary: 'bg-(--yolo-button-primary-bg) text-(color:--yolo-button-primary-fg) hover:bg-(--yolo-button-primary-bg-hover)',
        /** Brand plum, for the one action that should glow. */
        accent: 'bg-(--yolo-button-accent-bg) text-(color:--yolo-button-accent-fg) hover:bg-(--yolo-button-accent-bg-hover)',
        /** Hairline outline for secondary actions. */
        secondary:
          'border border-(color:--yolo-button-secondary-border) bg-transparent text-(color:--yolo-button-secondary-fg) hover:bg-(--yolo-button-secondary-bg-hover)',
        /** Text-only, for tertiary actions and toolbars. */
        ghost: 'bg-transparent text-(color:--yolo-button-secondary-fg) hover:bg-(--yolo-button-secondary-bg-hover)',
        /** Destructive actions. Always confirm. */
        danger: 'bg-(--yolo-button-danger-bg) text-(color:--yolo-button-danger-fg) hover:bg-(--yolo-button-danger-bg-hover)',
      },
      size: {
        sm: 'h-(--yolo-button-height-sm) px-(--yolo-button-padding-x-sm) text-sm',
        md: 'h-(--yolo-button-height-md) px-(--yolo-button-padding-x-md) text-sm',
        lg: 'h-(--yolo-button-height-lg) px-(--yolo-button-padding-x-lg) text-base',
        icon: 'size-(--yolo-button-height-md)',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  /** Shows a spinner and disables the button. */
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, loading = false, disabled, children, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span aria-hidden className="size-3.5 animate-spin rounded-pill border-2 border-current border-r-transparent" />
      )}
      {children}
    </button>
  );
});
