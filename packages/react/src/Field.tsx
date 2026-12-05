import type { ReactNode } from 'react';

/** Shared hint / error line for form controls. */
export function FieldMessage({ id, hint, error, errorId }: { id?: string; hint?: ReactNode; error?: ReactNode; errorId?: string }) {
  if (error) {
    return (
      <p id={errorId} role="alert" className="text-sm text-danger-text">
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p id={id} className="text-sm text-fg-muted">
        {hint}
      </p>
    );
  }
  return null;
}
