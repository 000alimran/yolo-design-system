# Contributing to the YOLO Design System

Thanks for helping! This project is maintained by The YOLO Studio and is community-supported — there is no SLA, but every issue and PR is read.

## Setup

```bash
# Node 20+ and pnpm 10+
pnpm install
pnpm dev        # builds tokens, then runs the docs site at http://localhost:5173
pnpm build      # builds tokens + docs (what Hostinger runs on every push to main)
pnpm typecheck
```

## How the repo is organised

```
packages/tokens/src/primitive/   raw values (palette, type, space, effects) — DTCG JSON
packages/tokens/src/semantic/    light.json + dark.json — meaning, mapped to primitives
packages/tokens/src/component/   per-component tokens (button, input, card…), mapped to semantic
packages/tokens/build.mjs        Style Dictionary → dist/css/tokens.css, dist/css/tailwind.css, dist/json
packages/tokens/base.css         Bangla-first base layer (hand-written)
packages/tokens/check-contrast.mjs  fails the build if a text pair drops below 4.5:1
packages/react/src/              React components (Tailwind v4 classes using semantic tokens)
apps/docs/                       yds.theyolostudio.com
```

## Rules

1. **Components use component or semantic tokens only** (`bg-(--yolo-button-accent-bg)`, `text-fg`), never primitives like `plum-600` or raw hex. A new component starts with its tokens in `src/component/`.
2. **Bangla is a first-class language.** Test every component with Bangla text (`lang="bn"`). No negative letter-spacing and no forced uppercase on Bangla.
3. **Accessibility:** text contrast ≥ 4.5:1 in light *and* dark; visible focus ring; labels on every input; keyboard support.
4. **Adding a token:** add it to `src/primitive` or to *both* `semantic/light.json` and `semantic/dark.json`, with a `$description`.
5. **Every change that affects users gets a changeset:** run `pnpm changeset`, pick the packages and bump type, write one line. Docs-only changes don't need one.

## Commits & PRs

- Small PRs, one topic each. Use clear messages: `feat(button): add icon size`, `fix(tokens): darken danger-text in light`.
- Include a screenshot of the docs page for visual changes (light + dark).
- By contributing you agree your work is released under the MIT License.
