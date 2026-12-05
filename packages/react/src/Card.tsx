import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from './cn';

type DivProps = HTMLAttributes<HTMLDivElement>;

/** A surface for grouped content. Compose with CardHeader, CardTitle, CardDescription, CardContent, CardFooter. */
export const Card = forwardRef<HTMLDivElement, DivProps & { interactive?: boolean }>(function Card(
  { className, interactive, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col rounded-(--yolo-card-radius) border border-(color:--yolo-card-border) bg-(--yolo-card-bg) text-fg shadow-(--yolo-card-shadow)',
        interactive &&
          'transition-[border-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-(color:--yolo-card-border-hover) hover:shadow-(--yolo-card-shadow-hover)',
        className,
      )}
      {...props}
    />
  );
});

export const CardHeader = forwardRef<HTMLDivElement, DivProps>(function CardHeader({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex flex-col gap-1.5 p-(--yolo-card-padding) pb-0', className)} {...props} />;
});

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement>>(function CardTitle(
  { className, ...props },
  ref,
) {
  return <h3 ref={ref} className={cn('text-xl font-medium tracking-tight', className)} {...props} />;
});

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  function CardDescription({ className, ...props }, ref) {
    return <p ref={ref} className={cn('text-sm text-fg-muted', className)} {...props} />;
  },
);

export const CardContent = forwardRef<HTMLDivElement, DivProps>(function CardContent({ className, ...props }, ref) {
  return <div ref={ref} className={cn('p-(--yolo-card-padding)', className)} {...props} />;
});

export const CardFooter = forwardRef<HTMLDivElement, DivProps>(function CardFooter({ className, ...props }, ref) {
  return <div ref={ref} className={cn('flex items-center gap-3 border-t border-(color:--yolo-card-border) px-(--yolo-card-padding) py-4', className)} {...props} />;
});
