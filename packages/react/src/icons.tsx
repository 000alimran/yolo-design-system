// Small inline icons used by components (stroke = currentColor, hidden from screen readers).
const base = { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export const CheckIcon = (p: { className?: string }) => (
  <svg {...base} {...p}><path d="M3.5 8.5l3 3 6-7" /></svg>
);
export const MinusIcon = (p: { className?: string }) => (
  <svg {...base} {...p}><path d="M4 8h8" /></svg>
);
export const ChevronDownIcon = (p: { className?: string }) => (
  <svg {...base} {...p}><path d="M4 6l4 4 4-4" /></svg>
);
export const CloseIcon = (p: { className?: string }) => (
  <svg {...base} {...p}><path d="M4 4l8 8M12 4l-8 8" /></svg>
);
