import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './cn';

export const buttonVariants = cva(
  'inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium ' +
    'transition-[background-color,border-color,color,transform] duration-150 ease-standard ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ' +
    'active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        /** Ink on ground — the YOLO signature. One per view. */
        primary: 'bg-primary text-on-primary hover:bg-primary-hover',
        /** Brand plum, for the one action that should glow. */
        accent: 'bg-accent text-on-accent hover:bg-accent-hover',
        /** Hairline outline for secondary actions. */
        secondary: 'border border-line-strong bg-transparent text-fg hover:bg-surface',
        /** Text-only, for tertiary actions and toolbars. */
        ghost: 'bg-transparent text-fg hover:bg-surface',
        /** Destructive actions. Always confirm. */
        danger: 'bg-danger text-white hover:bg-danger-hover',
      },
      size: {
        sm: 'h-8 px-3.5 text-sm',
        md: 'h-10 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
        icon: 'size-10',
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
