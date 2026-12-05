import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from './cn';

/**
 * The YOLO eyebrow chip — a hairline pill with the orchid dot, used above headlines.
 * Latin text is uppercased and tracked; Bangla (lang="bn") gets normal case, normal tracking and a larger size,
 * because 12px Bangla breaks its conjuncts.
 */
export const Eyebrow = forwardRef<HTMLSpanElement, HTMLAttributes<HTMLSpanElement> & { dot?: boolean }>(function Eyebrow(
  { className, dot = true, children, ...props },
  ref,
) {
  return (
    <span
      ref={ref}
      className={cn(
        'inline-flex items-center gap-2 rounded-pill border border-(color:--yolo-eyebrow-border) px-3.5 py-1.5',
        'text-xs uppercase tracking-eyebrow text-(color:--yolo-eyebrow-fg) [&:lang(bn)]:text-sm',
        className,
      )}
      {...props}
    >
      {dot && <i aria-hidden className="size-1.5 shrink-0 rounded-pill bg-(--yolo-eyebrow-dot)" />}
      {children}
    </span>
  );
});
