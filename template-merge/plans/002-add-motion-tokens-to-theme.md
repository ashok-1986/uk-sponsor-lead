# 002 — Add motion tokens to @theme (easing + duration)

- **Status**: DONE
- **Commit**: 077820a
- **Severity**: MEDIUM
- **Category**: Cohesion & Tokens / Easing & Duration
- **Estimated scope**: 1 file (src/index.css)

## Problem

No shared motion tokens in `@theme`. Every component invents its own easings and durations:

**src/index.css — current @theme (lines 1-22)**
```css
@theme {
  /* OFF+BRAND Colors — ONLY these */
  --color-canvas: #e5e4e0;
  --color-ink: #1d1d1d;
  --color-panel: #f1f0ec;
  --color-white: #ffffff;
  --color-rule: #cdcdc9;
  --color-orbit: #bfbebe;
  --color-yellow: #facb0e;
  --color-pink: #f06ba8;
  --color-blue: #78bae6;

  /* Semantic aliases */
  --color-bg: var(--color-canvas);
  --color-text: var(--color-ink);
  --color-primary: var(--color-ink);
  --color-accent: var(--color-yellow);

  /* OFF+BRAND Typography — ONLY this stack */
  --font-ataero: "Ataero Retina OB Edition", "Inter", Arial, sans-serif;
}
```

**Current hardcoded values scattered across CSS (no tokens):**

| Location | Property | Value |
|----------|----------|-------|
| `.capsule` | `transition` | `background 0.2s ease, border-color 0.2s ease, transform 0.15s ease` |
| `.capsule:hover` | `transform` | `translateY(-1px)` (0.2s ease) |
| `.capsule:active` | `transform` | `translateY(0)` (0.15s ease) |
| `.capsule:focus-visible` | `box-shadow` | instant (no duration) |
| `.agent-cursor__label` | `transition` | `opacity 0.2s ease` |
| `.board__cell` | `transition` | `all 0.2s ease` |
| `.board__object` | `transition` | `box-shadow 0.2s ease, transform 0.2s ease` |
| `.board__object--card` (placed) | `transition` | `all 0.4s cubic-bezier(0.16,1,0.3,1)` |
| `@keyframes fadeUp` | `animation` | `fadeUp 0.8s cubic-bezier(0.16,1,0.3,1)` |
| `.animate-fade-up` | `animation` | `fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards` |
| `.animate-bounce` | `animation` | `bounce 2s` (Tailwind default) |
| `.animate-spin` | `animation` | `spin 1s linear` |
| Scroll progress | `transition` | none (direct style update) |

**Why it matters:**
- AUDIT.md: "Conventions: existing easing tokens, duration scales, spring configs — plans must extend these, not invent parallel ones"
- 6+ different easing curves, 10+ different durations — no cohesion
- Can't globally adjust motion feel (e.g., "make everything snappier")
- Violates DRY — same values repeated with slight variations
- Hard to globally respect "make motion snappier" or "reduce all motion"

## Target

Add motion tokens to `@theme` following OFF+BRAND design principles (subtle, crisp, no bounce).

**src/index.css:1-22 — target @theme with motion tokens added**
```css
@theme {
  /* OFF+BRAND Colors — ONLY these */
  --color-canvas: #e5e4e0;
  --color-ink: #1d1d1d;
  --color-panel: #f1f0ec;
  --color-white: #ffffff;
  --color-rule: #cdcdc9;
  --color-orbit: #bfbebe;
  --color-yellow: #facb0e;
  --color-pink: #f06ba8;
  --color-blue: #78bae6;

  /* Semantic aliases */
  --color-bg: var(--color-canvas);
  --color-text: var(--color-ink);
  --color-primary: var(--color-ink);
  --color-accent: var(--color-yellow);

  /* OFF+BRAND Typography — ONLY this stack */
  --font-ataero: "Ataero Retina OB Edition", "Inter", Arial, sans-serif;

  /* OFF+BRAND Motion Tokens — added by plan 002 */
  /* Durations (ms) — crisp, no bounce */
  --duration-instant: 0ms;
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;
  --duration-entrance: 800ms;

  /* Easing curves — OFF+BRAND: crisp, no overshoot */
  --ease-instant: linear;
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);      /* expo.out feel */
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);   /* current fadeUp curve */
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);      /* symmetric */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1); /* subtle spring, no bounce */

  /* Transform origins */
  --origin-center: center center;
  --origin-bottom: center bottom;
}
```

**Usage examples (executor will apply in follow-up, but tokens must exist):**
```css
/* Capsule button — uses tokens */
.capsule {
  transition: 
    background var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out),
    transform var(--duration-instant) var(--ease-out);
}
.capsule:hover { transform: translateY(-2px); }
.capsule:active { transform: translateY(0); transition-duration: var(--duration-instant); }

/* Fade-up entrance — uses tokens */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-up {
  animation: fadeUp var(--duration-entrance) var(--ease-out-expo) forwards;
  opacity: 0;
}

/* Capsule hover — uses tokens */
.capsule:hover {
  transform: translateY(-2px);
  transition: transform var(--duration-fast) var(--ease-out);
}
.capsule:active {
  transform: translateY(0);
  transition-duration: var(--duration-instant);
}
```

## Repo conventions to follow

- All design tokens in `@theme` block in `src/index.css` (lines 1-22)
- OFF+BRAND design language: crisp, no bounce, no overshoot
- Existing color tokens use `--color-*` prefix; motion uses `--duration-*`, `--ease-*`, `--origin-*`
- Tailwind v4: tokens in `@theme` become CSS custom properties automatically

## Steps

1. **src/index.css** — Add motion tokens to `@theme` block (after `--font-ataero`, before closing `}`)
   - Add 5 duration tokens: `--duration-instant`, `--duration-fast`, `--duration-normal`, `--duration-slow`, `--duration-entrance`
   - Add 5 easing tokens: `--ease-instant`, `--ease-out`, `--ease-out-expo`, `--ease-in-out`, `--ease-spring`
   - Add 2 origin tokens: `--origin-center`, `--origin-bottom`

2. **src/index.css** — Verify no syntax errors, tokens follow naming convention (`--duration-*`, `--ease-*`, `--origin-*`)

## Boundaries

- Do NOT apply tokens to components yet (separate plan)
- Do NOT change existing `@keyframes` or animation classes
- Do NOT add new dependencies
- Do NOT change color or typography tokens

## Verification

- **Mechanical**:
  - `npm run build` — succeeds
  - Tokens appear in compiled CSS as CSS custom properties

- **Feel check** (open dev server):
  - Open DevTools Elements panel, inspect any element
  - In Computed styles, verify `--duration-fast`, `--ease-out`, `--ease-out-expo` exist as CSS variables
  - No visual change yet (tokens not applied)

- **Done when**:
  - Build succeeds
  - All 12 motion tokens present in `@theme` and available as CSS custom properties
  - Naming follows `--duration-*`, `--ease-*`, `--origin-*` convention
  - Values match OFF+BRAND crisp feel (no bounce, no overshoot)