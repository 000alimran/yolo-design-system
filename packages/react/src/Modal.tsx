import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './cn';
import { CloseIcon } from './icons';

/** Root. Controlled with `open` + `onOpenChange`, or uncontrolled with a ModalTrigger. */
export const Modal = DialogPrimitive.Root;
/** Wrap a Button with `asChild` to open the modal. */
export const ModalTrigger = DialogPrimitive.Trigger;
/** Wrap a Button with `asChild` to close the modal. */
export const ModalClose = DialogPrimitive.Close;

const contentVariants = cva(
  'fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-y-auto ' +
    'rounded-(--yolo-modal-radius) border border-(color:--yolo-modal-border) bg-(--yolo-modal-bg) p-(--yolo-modal-padding) text-fg shadow-(--yolo-modal-shadow) ' +
    'focus:outline-none data-[state=open]:animate-yolo-pop-in data-[state=closed]:animate-yolo-pop-out',
  {
    variants: {
      size: {
        sm: 'max-w-(--yolo-modal-width-sm)',
        md: 'max-w-(--yolo-modal-width-md)',
        lg: 'max-w-(--yolo-modal-width-lg)',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

export interface ModalContentProps
  extends Omit<DialogPrimitive.DialogContentProps, 'title'>,
    VariantProps<typeof contentVariants> {
  /** Required: announced by screen readers when the modal opens. */
  title: ReactNode;
  /** Optional line under the title. */
  description?: ReactNode;
  /** Show the × button in the corner. Default true. */
  showClose?: boolean;
  /** Close button label for screen readers. Default "Close" (use "বন্ধ করুন" for Bangla). */
  closeLabel?: string;
  /** The modal renders under <body>; pass lang="bn" when it is opened from Bangla content. */
  lang?: string;
}

export const ModalContent = forwardRef<HTMLDivElement, ModalContentProps>(function ModalContent(
  { title, description, size, showClose = true, closeLabel = 'Close', className, children, lang, ...props },
  ref,
) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay
        className="fixed inset-0 z-50 bg-(--yolo-modal-overlay) backdrop-blur-[2px] data-[state=open]:animate-yolo-fade-in data-[state=closed]:animate-yolo-fade-out"
      />
      <DialogPrimitive.Content
        ref={ref}
        lang={lang}
        className={cn(contentVariants({ size }), className)}
        {...(description ? {} : { 'aria-describedby': undefined })}
        {...props}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <DialogPrimitive.Title className="text-xl font-medium tracking-tight">{title}</DialogPrimitive.Title>
            {description && <DialogPrimitive.Description className="text-sm text-fg-muted">{description}</DialogPrimitive.Description>}
          </div>
          {showClose && (
            <DialogPrimitive.Close
              aria-label={closeLabel}
              className="-mt-1 -mr-2 grid size-9 shrink-0 place-items-center rounded-pill text-fg-muted transition-colors hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-ring"
            >
              <CloseIcon className="size-4" />
            </DialogPrimitive.Close>
          )}
        </div>
        {children && <div className="mt-5">{children}</div>}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
});

/** Action row at the bottom of a modal. Primary action last. */
export function ModalFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mt-6 flex flex-col-reverse gap-3 first:mt-0 sm:flex-row sm:justify-end', className)} {...props} />;
}
