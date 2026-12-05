# Changelog

All notable changes to the YOLO Design System are recorded here. Versions follow [Semantic Versioning](https://semver.org): breaking changes bump the major version (from 1.0 on; before 1.0, the minor).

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
