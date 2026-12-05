<div align="center">

# YOLO Design System

**Open-source, Bangla-first & themeable design system by [The YOLO Studio](https://theyolostudio.com).**
Design tokens, React + Tailwind components and guidelines for products that speak বাংলা and English.

[Docs → yds.theyolostudio.com](https://yds.theyolostudio.com) · [Changelog](./CHANGELOG.md) · [Roadmap](./ROADMAP.md) · [Contributing](./CONTRIBUTING.md)

![status](https://img.shields.io/badge/status-v0.2%20·%20work%20in%20progress-b04aa8) ![license](https://img.shields.io/badge/license-MIT-050307)

</div>

---

## Why

Most design systems treat Bangla as an afterthought: cramped line-heights that clip matra and যুক্তাক্ষর, negative letter-spacing that breaks conjuncts, fonts with no Bangla glyphs. YOLO DS starts from both languages.

- **Bangla-first** — with `lang="bn"`, text is optically resized, gets Bangla line-heights and loses negative tracking, automatically.
- **Themeable** — primitive → semantic → component tokens. Re-brand by remapping, not rewriting.
- **Accessible** — every text pair checked for 4.5:1 contrast in light and dark on every build; visible focus rings.
- **Practical** — extracted from 75+ real client projects at The YOLO Studio.

## What's inside

| Package | What it is |
|---|---|
| [`@yolo-ds/tokens`](./packages/tokens) | Design tokens (W3C DTCG JSON) in three tiers — primitive → semantic → component — built to CSS variables, a Tailwind v4 theme and JSON |
| [`@yolo-ds/react`](./packages/react) | React components: Button, Input, Select, Checkbox, Card, Eyebrow, Modal, Toast (more coming) |
| [`apps/docs`](./apps/docs) | The documentation site |

> ⚠️ v0.2 is an early release. Packages are **not on npm yet** and APIs may change before 1.0.

## Quick start (from source)

```bash
git clone https://github.com/000alimran/yolo-design-system.git
cd yolo-design-system
pnpm install
pnpm dev          # docs at http://localhost:5173
```

Using the tokens in a Tailwind v4 project:

```css
@import "tailwindcss";
@import "@yolo-ds/tokens/css";          /* CSS variables, light + dark */
@import "@yolo-ds/tokens/tailwind.css"; /* bg-canvas, text-fg, bg-accent, rounded-pill … */
@import "@yolo-ds/tokens/base.css";     /* Bangla-first defaults */
```

```tsx
import { Button } from '@yolo-ds/react';

<html data-theme="dark">           {/* or light (default) */}
<Button variant="accent">শুরু করুন</Button>
```

Re-skinning for a client is a few component-token overrides, no component changes:

```css
.theme-clinic {
  --yolo-button-radius: var(--yolo-radius-md);
  --yolo-button-accent-bg: #0f766e;
  --yolo-button-accent-bg-hover: #115e59;
}
```

## Brand foundations

| | |
|---|---|
| Ground | `#050307` ink-black |
| Accent | `#b04aa8` YOLO plum (+ orchid, violet, deep plum) |
| Type | Geist · Noto Sans Bengali · *Instrument Serif* accent |
| Shape | Pill buttons and chips |

---

## বাংলায়

**YOLO Design System** হলো The YOLO Studio-র বানানো একটা ওপেন সোর্স ডিজাইন সিস্টেম, যেটা শুরু থেকেই বাংলা আর ইংরেজি দুই ভাষার কথা মাথায় রেখে বানানো।

- **বাংলা-প্রথম:** `lang="bn"` দিলেই বাংলা টেক্সট সঠিক line-height পায়, আর যুক্তাক্ষর ভাঙে এমন negative letter-spacing বাদ যায়।
- **থিমযোগ্য:** Primitive → Semantic → Component টোকেন। নতুন ব্র্যান্ডে বসাতে শুধু টোকেন ম্যাপিং বদলালেই হয়।
- **সবার জন্য:** লাইট আর ডার্ক দুই মোডে টেক্সট কনট্রাস্ট ৪.৫:১ যাচাই করা।

এটা এখন **v0.1 (কাজ চলছে)**। নিয়মিত আপডেট হবে, আর প্রতিটা পরিবর্তন [CHANGELOG](./CHANGELOG.md)-এ লেখা থাকবে। অবদান রাখতে চাইলে [CONTRIBUTING](./CONTRIBUTING.md) দেখুন।

---

## License

Code: [MIT](./LICENSE). The YOLO name and logo are trademarks of The YOLO Studio and are not covered by the license.

Made in Dhaka 🇧🇩 by The YOLO Studio.
