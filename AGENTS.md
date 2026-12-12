# AGENTS.md — Alchemetryx UK Lead Gen

Stack: React 18 + TypeScript + Vite + Tailwind CSS v4 + gsap.

## Commands
- `npm install` — install once before first run (node_modules not committed)
- `npm run dev` — dev server at `http://localhost:3003` (vite.config.ts overrides default 5173)
- `npm run typecheck` — `tsc --noEmit`
- `npm run build` — output to `dist/`
- `npm run preview` — preview production build

## Entry point
`index.html` → `src/main.tsx` → `src/App.tsx` → component in `src/components/ui/`.
- `src/App.tsx` currently renders `JobRegistrationLanding` from `@/components/ui/job-registration-landing`
- Path alias `@` → `./src` (vite.config.ts + tsconfig.json)

## Design system (itsoffbrand.com-DESIGN.md) — use ONLY these
Fonts (strict):
- Stack: `"Instrument Serif", "Inter", Arial, sans-serif`
- Weight 400 for all lettering. No bold, no condensed.

Colors (hex only — no other colors):
- `#e5e4e0` --color-canvas — background/default page ground
- `#f1f0ec` --color-panel — surface/panels
- `#1d1d1d` --color-ink — text, borders, links
- `#f4f4f4` --color-listing — surface for recruitment listing rows
- `#facb0e` --color-yellow — accent/background only (not default link)
- `#f06ba8` --color-pink — accent/background only
- `#78bae6` --color-blue — accent/background only (not default link)
- `#cdcdc9` --color-rule — borders (`rgba(111,111,111,0.2)` over canvas)
- `#bfbebe` --color-orbit — orbital circle borders
- `#ffffff` --color-white — text/highlights

## Known gotchas (from this session)
- Fillout `<script src="https://server.fillout.com/embed/v1/"></script>` does NOT execute inside JSX. Load it dynamically with `useEffect`, do not paste raw `<script>`/`<!-- -->` HTML comments into JSX (Babel parse error).
- The Fillout embed div needs `data-fillout-id="n25Ld8GAvPus"`, `data-fillout-embed-type="standard"`, `data-fillout-inherit-parameters`, `data-fillout-dynamic-resize`.

## Constraints to preserve
- Match `itsoffbrand.com-DESIGN.md` colors and typography exactly. No extra brand colors or fonts.
- Keep existing project dependencies and build setup. Do not add new packages.