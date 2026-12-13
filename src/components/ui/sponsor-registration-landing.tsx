import { useEffect, useRef, useState } from "react"

const FILLOUT_SCRIPT_URL = "https://server.fillout.com/embed/v1/"
const FILLOUT_FORM_URL = "https://form.fillout.com/t/n25Ld8GAvPus"
const BRAND_FONT = '"Instrument Serif", "Inter", Arial, sans-serif'

// Higgsfield hand source sheet (from Kindred spec)
const HAND_SHEET_URL = "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_025250_100df7b8-31fd-4614-aa4a-c1b7d5b6b273.png&w=1600&q=85"

type FormLoadState = "loading" | "ready" | "error"

export default function SponsorRegistrationLanding() {
  const [formLoadState, setFormLoadState] = useState<FormLoadState>("loading")
  const [reducedMotion, setReducedMotion] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const sheetImgRef = useRef<HTMLImageElement>(null)
  const tileCanvasesRef = useRef<{ LA: HTMLCanvasElement; RA: HTMLCanvasElement; LB: HTMLCanvasElement; RB: HTMLCanvasElement } | null>(null)
  const fieldCanvasesRef = useRef<{ fA: HTMLCanvasElement; fB: HTMLCanvasElement } | null>(null)
  const fieldCtxRef = useRef<{ fA: CanvasRenderingContext2D; fB: CanvasRenderingContext2D } | null>(null)
  const sheetLoadedRef = useRef(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  useEffect(() => {
    let active = true
    const script = document.createElement("script")

    script.src = FILLOUT_SCRIPT_URL
    script.async = true
    script.referrerPolicy = "no-referrer"

    const handleLoad = () => {
      if (active) setFormLoadState("ready")
    }
    const handleError = () => {
      if (active) setFormLoadState("error")
    }

    script.addEventListener("load", handleLoad)
    script.addEventListener("error", handleError)
    document.body.appendChild(script)

    return () => {
      active = false
      script.removeEventListener("load", handleLoad)
      script.removeEventListener("error", handleError)
      script.remove()
    }
  }, [])

  // Load hand sheet and slice tiles
  useEffect(() => {
    if (sheetLoadedRef.current) return
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.src = HAND_SHEET_URL
    img.onload = () => {
      sheetImgRef.current = img
      // Slice into 4 tiles (LA, RA, LB, RB) at 420px wide each
      const sheetW = img.naturalWidth
      const sheetH = img.naturalHeight
      const tileW = 420
      const aspect = (0.40 * 1520) / (0.47 * 2688)
      const tileH = Math.round(tileW * aspect)

      const positions = [
        { key: "LA", sx: 0, sy: Math.round(0.06 * sheetH) },
        { key: "RA", sx: Math.round(0.53 * sheetW), sy: Math.round(0.06 * sheetH) },
        { key: "LB", sx: 0, sy: Math.round(0.55 * sheetH) },
        { key: "RB", sx: Math.round(0.53 * sheetW), sy: Math.round(0.55 * sheetH) },
      ]

      const tiles: Record<string, HTMLCanvasElement> = {}
      positions.forEach(({ key, sx, sy }) => {
        const c = document.createElement("canvas")
        c.width = tileW
        c.height = tileH
        const ctx = c.getContext("2d")!
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = "high"
        ctx.drawImage(img, sx, sy, Math.round(0.47 * sheetW), Math.round(0.40 * sheetH), 0, 0, tileW, tileH)
        tiles[key] = c
      })
      tileCanvasesRef.current = tiles as { LA: HTMLCanvasElement; RA: HTMLCanvasElement; LB: HTMLCanvasElement; RB: HTMLCanvasElement }
      sheetLoadedRef.current = true
    }
    img.onerror = () => console.error("Failed to load hand sheet")
  }, [])

  // Dot-matrix hands animation (Kindred spec)
  useEffect(() => {
    if (reducedMotion || !canvasRef.current || !sheetLoadedRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const LOOP = 20 // seconds
    let t0 = performance.now()

    // Field canvases (fA = pose A, fB = pose B)
    let fieldW = 0, fieldH = 0
    const initFields = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      const step = Math.max(5, canvas.offsetWidth / 205)
      const rowStep = step * 2.05
      fieldW = Math.ceil(canvas.offsetWidth / step)
      fieldH = Math.ceil(canvas.offsetHeight / rowStep)

      const fA = document.createElement("canvas")
      fA.width = fieldW
      fA.height = fieldH
      fA.willReadFrequently = true
      const fB = document.createElement("canvas")
      fB.width = fieldW
      fB.height = fieldH
      fB.willReadFrequently = true

      fieldCanvasesRef.current = { fA, fB }
      fieldCtxRef.current = { fA: fA.getContext("2d")!, fB: fB.getContext("2d")! }
    }

    const hash = (a: number, b: number) => {
      return (Math.sin(a * 127.1 + b * 311.7) * 43758.5453) % 1
    }

    const smooth = (a: number, b: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)))
      return t * t * (3 - 2 * t)
    }

    const mixAt = (t: number, on: number, off: number, dur: number) => {
      return smooth(on, on + dur, t) * (1 - smooth(off, off + dur, t))
    }

    const drawFrame = (t: number) => {
      if (!fieldCanvasesRef.current || !tileCanvasesRef.current || !fieldCtxRef.current) return
      const { fA, fB } = fieldCanvasesRef.current
      const { fA: ctxA, fB: ctxB } = fieldCtxRef.current
      const { LA, RA, LB, RB } = tileCanvasesRef.current

      const sec = (t - t0) / 1000
      const loopSec = sec % LOOP
      const phase = (loopSec / LOOP) * Math.PI * 2

      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)

      // Grid
      const step = Math.max(5, w / 205)
      const rowStep = step * 2.05
      const cols = Math.ceil(w / step)
      const rows = Math.ceil(h / rowStep)
      const R = step * 0.46

      // Hand transforms
      const aspect = (0.40 * 1520) / (0.47 * 2688)
      const hw = w * 0.53
      const hh = hw * aspect
      const cy = h * 0.54
      const a = phase
      const reach = (0.035 * Math.sin(a) + 0.012 * Math.sin(2 * a + 1.3)) * w
      const scale = 1 + 0.07 * Math.sin(a + 0.9)
      const rot = 0.045 * Math.sin(a + 2.1)

      // Clear fields
      ctxA.fillStyle = "#fff"
      ctxA.fillRect(0, 0, fieldW, fieldH)
      ctxB.fillStyle = "#fff"
      ctxB.fillRect(0, 0, fieldW, fieldH)

      // Draw pose A (LA, RA) into fA
      // Left hand
      ctxA.save()
      ctxA.translate((reach - w * 0.045) * fieldW / w, cy * fieldH / h)
      ctxA.rotate(rot)
      ctxA.scale(scale, scale)
      ctxA.translate(-hw / 2 * fieldW / w, -hh / 2 * fieldH / h)
      ctxA.drawImage(LA, 0, 0, hw * fieldW / w, hh * fieldH / h)
      ctxA.restore()

      // Right hand
      ctxA.save()
      ctxA.translate((w - hw + w * 0.045 - reach) * fieldW / w + hw * fieldW / w, cy * fieldH / h)
      ctxA.rotate(-rot)
      ctxA.scale(scale, scale)
      ctxA.translate(-hw / 2 * fieldW / w, -hh / 2 * fieldH / h)
      ctxA.drawImage(RA, 0, 0, hw * fieldW / w, hh * fieldH / h)
      ctxA.restore()

      // Draw pose B (LB, RB) into fB
      // Left hand
      ctxB.save()
      ctxB.translate((reach - w * 0.045) * fieldW / w, cy * fieldH / h)
      ctxB.rotate(rot)
      ctxB.scale(scale, scale)
      ctxB.translate(-hw / 2 * fieldW / w, -hh / 2 * fieldH / h)
      ctxB.drawImage(LB, 0, 0, hw * fieldW / w, hh * fieldH / h)
      ctxB.restore()

      // Right hand
      ctxB.save()
      ctxB.translate((w - hw + w * 0.045 - reach) * fieldW / w + hw * fieldW / w, cy * fieldH / h)
      ctxB.rotate(-rot)
      ctxB.scale(scale, scale)
      ctxB.translate(-hw / 2 * fieldW / w, -hh / 2 * fieldH / h)
      ctxB.drawImage(RB, 0, 0, hw * fieldW / w, hh * fieldH / h)
      ctxB.restore()

      // Read field data
      const dataA = ctxA.getImageData(0, 0, fieldW, fieldH).data
      const dataB = ctxB.getImageData(0, 0, fieldW, fieldH).data

      // Pose switches
      const mL = mixAt(loopSec, 6.2, 14.6, 1.6)
      const mR = mixAt(loopSec, 2.4, 10.4, 1.6)

      // Clear visible canvas
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = "#0d0d0d"

      // Draw dots
      for (let j = 0; j < rows; j++) {
        const tick = Math.floor(loopSec * 7)
        const rowShift = hash(j, tick) > 0.965 ? Math.round((hash(tick, j) - 0.5) * 8) : 0

        for (let i = 0; i < cols; i++) {
          const x = (i + 0.5) * (w / cols)
          const y = (j + 0.5) * (h / rows)

          // Sample from fields
          const srcI = Math.max(0, Math.min(cols - 1, i - rowShift))
          const srcJ = j
          const idx = (srcJ * fieldW + srcI) * 4

          const seed = 0.55 * hash(i, j) + 0.45 * hash(j * 3.1, 7.7)

          // Determine which field to use
          const isLeft = i < cols / 2
          const m = isLeft ? mL : mR
          const useB = seed < m

          const data = useB ? dataB : dataA
          const lum = data[idx] / 255

          // Luminance to dot
          let v = Math.max(0, Math.min(1, (1 - lum - 0.16) / 0.42))

          // Shimmer
          v *= 0.86 + 0.14 * Math.sin(sec * 3.2 + seed * 40)

          // Centre fade
          const cx = Math.abs((i + 0.5) / cols - 0.5)
          v *= smooth(0.035, 0.11, cx)

          // Copy quiet zone (headline area)
          const ex = cx / 0.2
          const ey = Math.abs((y / h) - 0.385) / 0.085
          v *= smooth(0.85, 1.25, Math.hypot(ex, ey))

          // Quantize to 5 levels
          const levels = [0, 0.26, 0.52, 0.78, 1]
          let level = 0
          for (const l of levels) {
            if (v >= l - 0.13) level = l
          }

          if (level > 0) {
            const r = R * (level === levels[1] ? 0.38 : level)
            ctx.beginPath()
            ctx.arc(x, y, r, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }
    }

    const handleResize = () => {
      initFields()
      drawFrame(performance.now())
    }

    initFields()
    window.addEventListener("resize", handleResize)
    const animate = (t: number) => {
      drawFrame(t)
      animationRef.current = requestAnimationFrame(animate)
    }
    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", handleResize)
    }
  }, [reducedMotion])

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        background: "#e5e4e0",
        color: "#1d1d1d",
        fontFamily: BRAND_FONT,
        fontWeight: 400,
        overflowX: "hidden",
      }}
    >
      {/* Canvas - Dot Matrix Hands */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 1,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      />

      {/* Nav - NOT sticky */}
      <nav
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 32px",
          zIndex: 10,
        }}
      >
        <img
          src="/logo.webp"
          alt="Alchemetryx"
          style={{
            width: "120px",
            height: "120px",
            objectFit: "contain",
          }}
        />
        <a
          href={FILLOUT_FORM_URL}
          target="_blank"
          rel="noreferrer"
          style={{
            padding: "14px 28px",
            fontSize: "16px",
            fontFamily: BRAND_FONT,
            fontWeight: 400,
            background: "#facb0e",
            color: "#1d1d1d",
            borderRadius: "9999px",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            whiteSpace: "nowrap",
            transition: "all 0.2s ease",
            boxShadow: "0 2px 8px rgba(250, 203, 14, 0.3)",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#e6b800"
            e.currentTarget.style.boxShadow = "0 4px 16px rgba(250, 203, 14, 0.4)"
            e.currentTarget.style.transform = "translateY(-1px)"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#facb0e"
            e.currentTarget.style.boxShadow = "0 2px 8px rgba(250, 203, 14, 0.3)"
            e.currentTarget.style.transform = "translateY(0)"
          }}
        >
          Join early access
        </a>
      </nav>

      {/* Main Content */}
      <main style={{ paddingTop: "120px", paddingBottom: "80px", position: "relative", zIndex: 10 }}>
        {/* Hero Section */}
        <section
          style={{
            maxWidth: "960px",
            margin: "0 auto",
            padding: "64px 32px 48px",
            textAlign: "center",
          }}
        >
          <p
            style={{
              margin: "0 0 24px",
              padding: "10px 20px",
              background: "#facb0e",
              color: "#1d1d1d",
              fontSize: "18px",
              fontFamily: BRAND_FONT,
              fontWeight: 400,
              display: "inline-block",
            }}
          >
            For UK-based international students
          </p>
          <h1
            style={{
              margin: "0 0 16px",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(40px, 7vw, 72px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Part-time now. Full-time later. One clear plan.
          </h1>
          <p
            style={{
              maxWidth: "680px",
              margin: "0 auto 32px",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(20px, 2.5vw, 26px)",
              lineHeight: 1.4,
              color: "#333",
            }}
          >
            Early access. Not live yet. Nothing to pay today. We are building a simple plan
            that shows roles that fit your degree and which ones can be sponsored, using public
            gov.uk lists.
          </p>
        </section>

        {/* How it works - simple visual flow */}
        <section
          style={{
            maxWidth: "720px",
            margin: "0 auto 48px",
            padding: "0 32px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "clamp(16px, 3vw, 32px)",
              flexWrap: "wrap",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(16px, 1.3vw, 18px)",
              lineHeight: 1.4,
              color: "#333",
            }}
          >
            <span style={{ fontWeight: 500, color: "#1d1d1d" }}>
              Your degree
            </span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#facb0e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            <span style={{ fontWeight: 500, color: "#1d1d1d" }}>
              Matched sponsors
            </span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#facb0e"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
            <span style={{ fontWeight: 500, color: "#1d1d1d" }}>
              Apply with confidence
            </span>
          </div>
        </section>

        {/* Form Section - Fillout Embed */}
        <section
          aria-labelledby="registration-heading"
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            padding: "0 32px",
          }}
        >
          <div
            style={{
              background: "#f1f0ec",
              border: "1px solid #cdcdc9",
              padding: "clamp(24px, 5vw, 48px)",
            }}
          >
            <h2
              id="registration-heading"
              style={{
                margin: "0 0 12px",
                fontFamily: BRAND_FONT,
                fontSize: "clamp(32px, 5vw, 44px)",
                fontWeight: 400,
              }}
            >
              Join early access
            </h2>
            <p
              style={{
                margin: "0 0 28px",
                fontFamily: BRAND_FONT,
                fontSize: "22px",
                lineHeight: 1.4,
              }}
            >
              Tell us what you want help with. Takes 1 minute.
            </p>

            {formLoadState === "loading" && (
              <p
                role="status"
                style={{
                  margin: "0 0 16px",
                  fontSize: "20px",
                  opacity: 0.7,
                }}
              >
                Loading the registration form…
              </p>
            )}

            {formLoadState === "error" && (
              <div
                role="alert"
                style={{
                  marginBottom: "20px",
                  fontSize: "20px",
                  padding: "16px 20px",
                  background: "#fff5f5",
                  border: "1px solid #feb2b2",
                  borderRadius: "8px",
                  color: "#c53030",
                }}
              >
                <p style={{ margin: "0 0 12px" }}>
                  The form could not be loaded on this page.
                </p>
                <a
                  href={FILLOUT_FORM_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "#c53030",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  Open the form in a new tab
                </a>
              </div>
            )}

            <div
              aria-busy={formLoadState === "loading"}
              style={{
                width: "100%",
                height: "500px",
                display: formLoadState === "error" ? "none" : "block",
                opacity: formLoadState === "ready" ? 1 : 0,
                transition: "opacity 300ms ease",
              }}
              data-fillout-id="n25Ld8GAvPus"
              data-fillout-embed-type="standard"
              data-fillout-inherit-parameters
              data-fillout-dynamic-resize
            />

            <p style={{ margin: "20px 0 0", fontSize: "18px" }}>
              Form not loading?{" "}
              <a
                href={FILLOUT_FORM_URL}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#1d1d1d",
                  fontWeight: 500,
                  textDecoration: "underline",
                  textUnderlineOffset: "2px",
                }}
              >
                Open the form in a new tab
              </a>
              .
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid #cdcdc9",
          padding: "24px 32px",
          textAlign: "center",
          fontSize: "16px",
          color: "#777",
        }}
      >
        <p style={{ margin: "0 0 8px" }}>
          © {new Date().getFullYear()} Alchemetryx. All rights reserved.
        </p>
        <p style={{ margin: 0, fontSize: "14px" }}>
          <a href="/privacy" style={{ color: "#78bae6", textDecoration: "underline", marginRight: "16px" }}>
            Privacy policy
          </a>
          <a href="mailto:support@alchemetryx.com" style={{ color: "#78bae6", textDecoration: "underline" }}>
            Contact
          </a>
        </p>
      </footer>

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          canvas {
            display: none;
          }
        }
        @media (max-width: 640px) {
          nav {
            padding: 16px 20px;
          }
          nav img {
            width: 96px !important;
            height: 96px !important;
          }
          nav a {
            padding: 12px 20px !important;
            font-size: 14px !important;
          }
          main {
            padding-top: 100px !important;
          }
        }
      `}</style>
    </div>
  )
}