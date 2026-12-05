import { useSyncExternalStore, type ReactNode } from 'react';
import * as ToastPrimitive from '@radix-ui/react-toast';
import { cn } from './cn';
import { CloseIcon } from './icons';

export type ToastVariant = 'default' | 'success' | 'danger';

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  variant?: ToastVariant;
  /** One optional action. `altText` tells screen-reader users how to do it another way. */
  action?: { label: string; altText: string; onClick: () => void };
  /** Milliseconds before it closes. Default 5000. Danger toasts default to 8000. */
  duration?: number;
}

type ToastItem = ToastOptions & { id: string; open: boolean };

// ── A tiny store so `toast()` can be called from anywhere, not only inside React.
let items: ToastItem[] = [];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
let counter = 0;

/** Show a toast. Returns its id. Needs one <Toaster /> mounted near the app root. */
export function toast(options: ToastOptions): string {
  const id = `yolo-toast-${++counter}`;
  items = [...items, { ...options, id, open: true }].slice(-3); // at most 3 on screen
  emit();
  return id;
}

/** Close a toast early. */
toast.dismiss = (id: string) => {
  items = items.map((t) => (t.id === id ? { ...t, open: false } : t));
  emit();
};

const remove = (id: string) => {
  items = items.filter((t) => t.id !== id);
  emit();
};

const dot: Record<ToastVariant, string> = {
  default: 'bg-(--yolo-toast-dot-default)',
  success: 'bg-(--yolo-toast-dot-success)',
  danger: 'bg-(--yolo-toast-dot-danger)',
};

export interface ToasterProps {
  /** Pass lang="bn" for a Bangla app; toasts render under <body>. */
  lang?: string;
  /** Close button label for screen readers. Default "Close". */
  closeLabel?: string;
  /** Word read before each toast by screen readers. Default "Notification" (use "বিজ্ঞপ্তি" for Bangla). */
  label?: string;
}

/** Mount once, near the root of the app. */
export function Toaster({ lang, closeLabel = 'Close', label = 'Notification' }: ToasterProps) {
  const list = useSyncExternalStore(subscribe, () => items, () => items);

  return (
    <ToastPrimitive.Provider swipeDirection="right" label={label}>
      {list.map((t) => {
        const variant = t.variant ?? 'default';
        return (
          <ToastPrimitive.Root
            key={t.id}
            open={t.open}
            onOpenChange={(open) => {
              if (!open) {
                toast.dismiss(t.id);
                setTimeout(() => remove(t.id), 200);
              }
            }}
            duration={t.duration ?? (variant === 'danger' ? 8000 : 5000)}
            type={variant === 'danger' ? 'foreground' : 'background'}
            className={cn(
              'relative flex items-start gap-3 rounded-(--yolo-toast-radius) border border-(color:--yolo-toast-border) bg-(--yolo-toast-bg) p-4 pr-11 text-fg shadow-(--yolo-toast-shadow)',
              'data-[state=open]:animate-yolo-slide-in data-[state=closed]:animate-yolo-fade-out',
              'data-[swipe=move]:translate-x-(--radix-toast-swipe-move-x) data-[swipe=cancel]:translate-x-0 data-[swipe=cancel]:transition-transform',
              'data-[swipe=end]:animate-yolo-fade-out',
            )}
          >
            <span aria-hidden className={cn('mt-[0.45em] size-2 shrink-0 rounded-pill', dot[variant])} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <ToastPrimitive.Title className="text-sm font-medium">{t.title}</ToastPrimitive.Title>
              {t.description && <ToastPrimitive.Description className="text-sm text-fg-muted">{t.description}</ToastPrimitive.Description>}
              {t.action && (
                <ToastPrimitive.Action
                  altText={t.action.altText}
                  onClick={t.action.onClick}
                  className="mt-2 self-start rounded-pill border border-line-strong px-3 py-1 text-sm font-medium hover:bg-surface focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {t.action.label}
                </ToastPrimitive.Action>
              )}
            </div>
            <ToastPrimitive.Close
              aria-label={closeLabel}
              className="absolute top-3 right-3 grid size-7 place-items-center rounded-pill text-fg-muted hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-ring"
            >
              <CloseIcon className="size-3.5" />
            </ToastPrimitive.Close>
          </ToastPrimitive.Root>
        );
      })}
      <ToastPrimitive.Viewport
        lang={lang}
        className="fixed right-0 bottom-0 z-[100] flex w-full flex-col gap-2 p-4 outline-none sm:max-w-[calc(var(--yolo-toast-width)+2rem)]"
      />
    </ToastPrimitive.Provider>
  );
}
