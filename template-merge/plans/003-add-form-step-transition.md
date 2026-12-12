# 003 — Add form step transition (cross-fade)

- **Status**: DONE
- **Commit**: 077820a
- **Severity**: LOW
- **Category**: Missed Opportunities
- **Estimated scope**: 2 files (src/index.css, src/App.tsx)

## Problem

Form steps swap instantly with no transition — jarring UX:

**src/App.tsx:332-340 — current step rendering (instant swap)**
```tsx
{formStep === 1 && <TrackSelectionStep ... />}
{formStep === 2 && <EmailStep ... />}
{formStep === 3 && <PriceStep ... />}
{formStep === "success" && <SuccessStep ... />}
```

Each conditional renders/unmounts instantly. No `AnimatePresence`, no cross-fade, no slide — user sees abrupt content replacement.

**Why it matters:**
- AUDIT.md Missed Opportunities: "a jarring state change"
- Users lose spatial context between steps
- Feels like a page reload rather than smooth progression
- Progress indicator animates (0.5s ease-out) but content doesn't — mismatch

## Target

Add cross-fade transition between form steps using CSS animations (no Framer Motion dependency).

**src/index.css — target (add step transition keyframes & classes)**
```css
/* Form step transitions — added by plan 003 */
@keyframes stepFadeOut {
  from { opacity: 1; transform: translateX(0); }
  to { opacity: 0; transform: translateX(-20px); }
}

@keyframes stepFadeIn {
  from { opacity: 0; transform: translateX(20px); }
  to { opacity: 1; transform: translateX(0); }
}

.step-exit {
  animation: stepFadeOut var(--duration-normal) var(--ease-out) forwards;
  pointer-events: none;
}

.step-enter {
  animation: stepFadeIn var(--duration-normal) var(--ease-out) forwards;
}
```

**src/App.tsx — target (wrap steps in transition container)**
```tsx
// Add state for previous step to animate out
const [prevStep, setPrevStep] = useState<FormStep | null>(null);

// In handleNext/handleBack:
const handleNext = (step: number) => {
  if (step === 2) { /* email validation */ }
  // ... existing validation ...
  
  setPrevStep(formStep);
  // Brief delay to let exit animation start
  setTimeout(() => setFormStep(step as FormStep), 50);
};

const handleBack = () => {
  setPrevStep(formStep);
  setTimeout(() => setFormStep(formStep - 1), 50);
};

// In render — replace conditional rendering with:
<div className="relative min-h-[380px]">
  {/* Exiting step */}
  {prevStep !== null && prevStep !== formStep && (
    <div key={prevStep} className="step-exit absolute inset-0">
      {renderStep(prevStep)}
    </div>
  )}
  {/* Entering step */}
  <div key={formStep} className="step-enter">
    {renderStep(formStep)}
  </div>
</div>

// Helper to render step content
const renderStep = (step: FormStep) => {
  switch (step) {
    case 1: return <TrackSelectionStep ... />;
    case 2: return <EmailStep ... />;
    case 3: return <PriceStep ... />;
    case "success": return <SuccessStep ... />;
  }
};
```

## Repo conventions to follow

- Motion tokens from Plan 002: `--duration-normal` (250ms), `--ease-out` (cubic-bezier(0.23,1,0.32,1))
- Animations in `@layer utilities` in `src/index.css`
- Component state in `App.tsx` using React hooks
- No Framer Motion, no external deps — pure CSS + React state
- `prefers-reduced-motion` respected via existing MQ

## Steps

1. **src/index.css** — Add `@keyframes stepFadeOut`, `@keyframes stepFadeIn`, `.step-exit`, `.step-enter` to `@layer utilities` (after existing animations)

2. **src/App.tsx** — Add `prevStep` state and `renderStep` helper function

3. **src/App.tsx** — Modify `handleNext` and `handleBack` to set `prevStep` then delay `setFormStep`

3. **src/App.tsx** — Replace conditional `{formStep === 1 && ...}` block with transition container using `prevStep` and `formStep`

4. **src/App.tsx** — Ensure `prefers-reduced-motion` skips animation (instant swap)

## Boundaries

- Do NOT change form validation logic or GA4 tracking
- Do NOT add Framer Motion or any animation library
- Do NOT change step content components (TrackSelectionStep, EmailStep, etc.)
- Do NOT modify progress indicator animation (already works)
- Do NOT change success step rendering (no transition needed after submit)
- Respect `prefers-reduced-motion` — instant swap when enabled

## Verification

- **Mechanical**:
  - `npm run build` — succeeds
  - TypeScript compiles — no errors

- **Feel check** (open dev server, go through form):
  - Step 1 → Step 2: current step fades out left, next fades in right (smooth cross-fade)
  - Step 2 → Step 3: same cross-fade
  - Step 3 → Success: same cross-fade
  - Back button: reverse cross-fade (right to left)
  - In DevTools Animations panel (10% speed): both exit and enter animations visible, no layout shift
  - Toggle `prefers-reduced-motion`: instant swap, no animation
  - Rapid Next/Back clicks: no animation queue buildup, no double-render

- **Done when**:
  - Build succeeds
  - Form steps transition with 250ms cross-fade using `--duration-normal` and `--ease-out`
  - Back navigation animates in reverse direction
  - Reduced motion = instant swap
  - No layout shift, no flicker, no double content