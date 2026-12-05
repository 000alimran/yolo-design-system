import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Teach tailwind-merge the YOLO scale names so overrides like `rounded-md` replace `rounded-pill`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ['none', 'sm', 'md', 'lg', 'xl', '2xl', 'pill'],
      text: ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl'],
    },
  },
});

/** Merge class names, letting later Tailwind classes win. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
