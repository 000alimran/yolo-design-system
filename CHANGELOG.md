# Changelog

All notable changes to the YOLO Design System are recorded here. Versions follow [Semantic Versioning](https://semver.org): breaking changes bump the major version (from 1.0 on; before 1.0, the minor).

## 0.2.0 — 2026-12-06

Four interactive components, built on Radix primitives (pinned versions) for keyboard and screen-reader support. Not yet published to npm.

### Added
- **Select** — label, hint, error, placeholder; type-ahead and full keyboard support; looks identical to Input. Also `SelectGroup`, `SelectLabel`, `SelectSeparator`.
- **Checkbox** — label, hint, error; `checked="indeterminate"`; clicking the label toggles it.
- **Modal** — `Modal`, `ModalTrigger`, `ModalContent` (required `title`, optional `description`, sizes sm/md/lg), `ModalFooter`, `ModalClose`. Focus is trapped and returned; Esc and the overlay close it; buttons stack on phones.
- **Toast** — mount `<Toaster />` once, call `toast({ title, description, variant, action })` from anywhere. Variants default/success/danger, one optional action, max three on screen, swipe to dismiss.
- Component tokens for all four (`--yolo-select-*`, `--yolo-checkbox-*`, `--yolo-modal-*`, `--yolo-toast-*`) and a semantic `overlay` color.
- Motion: `animate-yolo-fade-in/out`, `animate-yolo-pop-in/out`, `animate-yolo-slide-in`, driven by the duration and easing tokens.
- Bangla in portals: Select menus pick up `lang` from their trigger; Modal and Toaster take a `lang` prop, so Bangla sizing works under `<body>` too.
- Contrast check now covers 25 pairs, including highlighted menu items and text inside modals.

### Changed
- Dark `accent-soft` is now plum-900 (was plum-950, darker than the menu surface it sits on).

## 0.1.1 — 2026-12-06

A foundations fix-up after the first review. Not yet published to npm.

### Added
- **Component tokens** — the third tier is real now: `--yolo-button-*`, `--yolo-input-*`, `--yolo-card-*`, `--yolo-eyebrow-*`, pointing at semantic tokens. Components read only these, so a client theme can restyle them by overriding a few variables on a wrapper.
- **Control heights** `size.control.sm/md/lg` (36 / 44 / 52px), shared by Button and Input so they line up in a row.
- **Elevation** `elevation-1/2/3` per theme: shadows in light, a top highlight plus a deeper shadow in dark (plain shadows were invisible on the dark ground).
- **Automated contrast check** (`check-contrast.mjs`): 20 text/background pairs, both themes, run on every build and in CI. A failing pair fails the build.
- Docs: `.htaccess` so a new deploy shows at once (no-cache HTML, long-cached hashed assets) and HTTP redirects to HTTPS.
- Docs: copyable code examples and props tables for every component, a Theming section with a live client-theme example, a mobile nav, the real YOLO mark, favicon and a social share image.

### Changed
- **Bangla optical size:** inside `lang="bn"` every text size is multiplied by `font.bangla-scale` (1.08) and gets Bangla line-heights, including elements with Tailwind `text-*` and `leading-tight/snug/none` classes.
- Eyebrow: Bangla text is 14px instead of 12px (12px Bangla breaks conjuncts).
- `base.css` now lives in `@layer base`, so utilities and your own CSS always win.
- Docs fonts are self-hosted (Fontsource) instead of Google Fonts.
- The docs no longer show a `pnpm add` command for packages that aren't on npm yet.

### Removed
- `vercel.json` — docs are hosted on Hostinger.

## 0.1.0 — 2026-12-06

The first foundation release. Not yet published to npm.

### Added
- **Tokens** (`@yolo-ds/tokens`) in the W3C DTCG format, built with Style Dictionary into CSS variables, a Tailwind v4 theme and flat JSON.
- Primitive palette from the YOLO brand: ink-black `#050307`, brand plum `#b04aa8`, orchid, violet and deep plum, plus neutral and status scales.
- 22 semantic color tokens with **light and dark** themes (`data-theme="dark"`); every text pair checked for 4.5:1 contrast.
- Typography: Geist + Noto Sans Bengali + Instrument Serif accent; Bangla line-heights (`bangla`, `bangla-heading`) and a rule that removes negative tracking on `lang="bn"` text.
- Space (4px grid), radius (pill is the default shape), shadow (including the plum `glow`), duration and easing tokens.
- `base.css` with Bangla-first defaults, the `.yolo-accent` serif-italic class and visible focus rings.
- **Components** (`@yolo-ds/react`): `Button` (primary, accent, secondary, ghost, danger; sm/md/lg/icon; loading), `Input` (label, hint, error), `Card` family and `Eyebrow`.
- **Docs site** (`apps/docs`) with bilingual UI, theme toggle, color, type, layout and component pages, and this changelog.
- Docs live at [yds.theyolostudio.com](https://yds.theyolostudio.com), hosted on Hostinger with auto-deploy from `main`.
- Project files: MIT license, contributing guide, code of conduct, roadmap, CI build.
