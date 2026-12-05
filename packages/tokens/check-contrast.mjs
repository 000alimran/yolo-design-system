// Fails the build if any text/background pair in either theme drops below WCAG AA.
// Run after build.mjs: reads dist/json/semantic.json (light) and semantic-dark.json (dark).
import { readFileSync } from 'node:fs';

const load = (f) => JSON.parse(readFileSync(new URL(`./dist/json/${f}`, import.meta.url), 'utf8'));
const prim = load('primitives.json');
const themes = {
  light: { ...prim, ...load('semantic.json') },
  dark: { ...prim, ...load('semantic-dark.json') },
};

// [foreground, background, minimum ratio, note]
const PAIRS = [
  ['fg', 'canvas', 4.5],
  ['fg', 'surface', 4.5],
  ['fg', 'surface-raised', 4.5],
  ['fg-muted', 'canvas', 4.5],
  ['fg-muted', 'surface', 4.5],
  ['fg-muted', 'surface-raised', 4.5],
  ['on-primary', 'primary', 4.5],
  ['on-primary', 'primary-hover', 4.5],
  ['on-accent', 'accent', 4.5],
  ['on-accent', 'accent-hover', 4.5],
  ['white', 'danger', 4.5],
  ['white', 'danger-hover', 4.5],
  ['accent-text', 'canvas', 4.5],
  ['accent-text', 'surface', 4.5],
  ['danger-text', 'canvas', 4.5],
  ['danger-text', 'surface', 4.5],
  ['success-text', 'canvas', 4.5],
  ['warning-text', 'canvas', 4.5],
  ['info-text', 'canvas', 4.5],
  ['fg', 'accent-soft', 4.5, 'highlighted select item'],
  ['accent-text', 'surface-raised', 4.5, 'select check mark, links in modals'],
  ['danger-text', 'surface-raised', 4.5, 'toast / modal errors'],
  ['success-text', 'surface-raised', 3, 'toast status dot (non-text)'],
  ['ring', 'canvas', 3, 'focus ring (non-text, 3:1)'],
  ['ring', 'surface-raised', 3, 'focus ring inside modals'],
];

const hex = (h) => {
  const s = h.replace('#', '');
  if (s.length !== 6 && s.length !== 8) throw new Error(`Not a solid hex color: ${h}`);
  if (s.length === 8 && s.slice(6) !== 'ff') throw new Error(`Translucent color in a contrast pair: ${h}`);
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16) / 255);
};
const lum = (h) => {
  const [r, g, b] = hex(h).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

let failed = 0;
for (const [theme, t] of Object.entries(themes)) {
  for (const [fg, bg, min, note] of PAIRS) {
    const a = t[`yolo-color-${fg}`];
    const b = t[`yolo-color-${bg}`];
    if (!a || !b) { console.error(`✗ ${theme}: missing token ${!a ? fg : bg}`); failed++; continue; }
    const r = ratio(a, b);
    if (r < min) {
      console.error(`✗ ${theme}: ${fg} on ${bg} = ${r.toFixed(2)}:1 (needs ${min}:1)${note ? ` — ${note}` : ''}`);
      failed++;
    }
  }
}

if (failed) {
  console.error(`\n${failed} contrast check(s) failed.`);
  process.exit(1);
}
console.log(`✓ contrast: ${PAIRS.length} pairs pass in light and dark`);
