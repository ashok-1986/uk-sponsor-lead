# 001 — Remove decorative continuous animations (orb float + orbital rings)

- **Status**: DONE
- **Commit**: 077820a
- **Severity**: HIGH
- **Category**: Purpose & Frequency / Interruptibility
- **Estimated scope**: 2 files (src/index.css, src/App.tsx)

## Problem

Three continuous decorative animations run perpetually on the hero section with no UX purpose:

**src/index.css:285-298 — current @keyframes**
```css
@keyframes float {
  0%,100% { transform: translate(0,0) scale(1); }
  25% { transform: translate(12px,-8px) scale(1.02); }
  50% { transform: translate(-6px,12px) scale(0.98); }
  75% { transform: translate(-12px,-6px) scale(1.01); }
}

@keyframes orbit {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse {
  0%,100% { opacity: 0.3; }
  50% { opacity: 0.8; }
}
```

**src/index.css:320-326 — current animate-* classes**
```css
.animate-float { animation: float 25s ease-in-out infinite; }
.animate-orbit { animation: orbit 70s linear infinite; }
.animate-orbit-reverse { animation: orbit 90s linear infinite reverse; }
.animate-pulse { animation: pulse 3s ease-in-out infinite; }
```

**src/App.tsx:263-277 — current LuminousOrb component (renders all three)**
```tsx
function LuminousOrb({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="luminous-orb animate-float absolute" style={{ width: "560px", height: "560px", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
      <div className="orbital-ring absolute" style={{ width: "560px", height: "560px", top: "50%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0.3, animation: "orbit 70s linear infinite" }} />
      <div className="orbital-ring absolute" style={{ width: "680px", height: "680px", top: "50%", left: "50%", transform: "translate(-50%, -50%)", opacity: 0.2, animation: "orbit 90s linear infinite reverse" }} />
    </div>
  );
}
```

**Why it matters:**
- AUDIT.md: "Infinite animations are distracting" — "Do not use for decorative elements"
- Three simultaneous continuous animations (float 25s, orbit 70s, orbit 90s reverse) compete for attention
- No UX purpose — pure decoration that distracts from the headline and CTA
- CSS `animation` cannot be interrupted; user has no control (violates Interruptibility)
- `prefers-reduced-motion` disables them but the markup still renders

## Target

Remove the three decorative continuous animations entirely. Keep only the static luminous gradient orb (no motion).

**src/index.css — target (remove these keyframes and classes)**
```css
/* DELETE @keyframes float */
/* DELETE @keyframes orbit */
/* DELETE @keyframes pulse */

/* DELETE these classes: */
.animate-float
.animate-orbit
.animate-orbit-reverse
.animate-pulse
```

**src/App.tsx:263-277 — target (LuminousOrb simplified)**
```tsx
function LuminousOrb({ reducedMotion }: { reducedMotion: boolean }) {
  // Static luminous gradient — no animation
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="luminous-orb absolute" style={{ width: "560px", height: "560px", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }} />
    </div>
  );
}
```

## Repo conventions to follow

- Motion tokens live in `src/index.css` @theme (but we're removing, not adding)
- Component pattern: simple functional components in App.tsx
- `prefers-reduced-motion` respected via CSS MQ in `src/index.css:37-43`

## Steps

1. **src/index.css** — Delete `@keyframes float`, `@keyframes orbit`, `@keyframes pulse` (lines ~285-305)
2. **src/index.css** — Delete `.animate-float`, `.animate-orbit`, `.animate-orbit-reverse`, `.animate-pulse` classes (lines ~320-326)
3. **src/App.tsx** — Replace `LuminousOrb` component (lines ~263-277) with static version (no animate-* classes, no inline animation styles)

## Boundaries

- Do NOT touch `.luminous-orb` class (keep the static gradient)
- Do NOT touch `.orbital-ring` class (used elsewhere as static decorative ring)
- Do NOT touch `animate-fade-up`, `animate-bounce`, `animate-spin` (used for form submit, scroll indicator)
- Do NOT touch `prefers-reduced-motion` media query
- Do NOT change markup structure — only remove animation classes/styles

## Verification

- **Mechanical**:
  - `npm run build` — succeeds
  - `npm run lint` (if exists) — passes
  - No TypeScript errors

- **Feel check** (open dev server at localhost:5173):
  - Hero loads: luminous gradient orb is visible but **static** (no float, no orbiting rings)
  - No perpetual motion on hero — attention stays on headline and CTA
  - Toggle `prefers-reduced-motion` (DevTools Rendering panel) — no change (already static)
  - In DevTools Animations panel — no continuous animations running on hero

- **Done when**:
  - Build succeeds
  - No `animate-float`, `animate-orbit`, `animate-orbit-reverse`, `animate-pulse` classes in compiled CSS
  - LuminousOrb renders static gradient only
  - Hero feels calmer, headline/CTA clearly focal point