import { useLayoutEffect, useState, type RefObject } from 'react';

/**
 * Portaled content (select menus, modals, toasts) renders under <body>, outside the lang="bn" wrapper
 * it was opened from. This reads the nearest lang so the portal can carry it along — and with it
 * the Bangla size and line-height rules from base.css.
 */
export function useClosestLang(ref: RefObject<HTMLElement | null>) {
  const [lang, setLang] = useState<string | undefined>(undefined);
  useLayoutEffect(() => {
    const el = ref.current?.closest('[lang]');
    setLang(el?.getAttribute('lang') ?? undefined);
  });
  return lang;
}
