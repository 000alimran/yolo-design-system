import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from './cn';

/**
 * The YOLO eyebrow chip — a hairline pill with the orchid dot, used above headlines.
 * Latin text is uppercased and tracked; Bangla text (lang="bn") keeps normal case and tracking.
 */
export const Eyebrow = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement> & { dot?: boolean }>(function Eyebrow(
  { className, dot = true, children, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-2 rounded-pill border border-line px-3.5 py-1.5 text-xs text-fg-muted',
        'uppercase tracking-eyebrow [&:lang(bn)]:normal-case [&:lang(bn)]:tracking-normal',
        className,
      )}
      {...props}
    >
      {dot && <i aria-hidden className="size-1.5 rounded-pill bg-plum-400" />}
      {children}
    </span>
  );
});
