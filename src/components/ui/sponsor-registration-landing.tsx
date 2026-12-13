import { useEffect, useRef, useState } from "react"

const FILLOUT_SCRIPT_URL = "https://server.fillout.com/embed/v1/"
const FILLOUT_FORM_URL = "https://form.fillout.com/t/n25Ld8GAvPus"
const BRAND_FONT = '"Instrument Serif", "Inter", Arial, sans-serif'

type FormLoadState = "loading" | "ready" | "error"

export default function SponsorRegistrationLanding() {
  const [formLoadState, setFormLoadState] = useState<FormLoadState>("loading")
  const [reducedMotion, setReducedMotion] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce")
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

  // Dot-matrix hands animation (simplified from Kindred prompt)
  useEffect(() => {
    if (reducedMotion || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const LOOP = 20 // seconds
    let t0 = performance.now()
    let frame = 0

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const drawFrame = (t: number) => {
      const sec = (t - t0) / 1000
      const loopSec = sec % LOOP
      const phase = (loopSec / LOOP) * Math.PI * 2

      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const dpr = Math.min(2, window.devicePixelRatio || 1)

      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = "#1d1d1d"

      // Simple dot-matrix pattern - two hands reaching
      const step = Math.max(5, w / 180)
      const rowStep = step * 2.1
      const cols = Math.ceil(w / step)
      const rows = Math.ceil(h / rowStep)
      const baseR = step * 0.45

      // Hand positions
      const reach = Math.sin(phase) * w * 0.035
      const scale = 1 + 0.06 * Math.sin(phase + 0.9)
      const cy = h * 0.5

      for (let j = 0; j < rows; j++) {
        const y = (j + 0.5) * rowStep
        for (let i = 0; i < cols; i++) {
          const x = (i + 0.5) * step

          // Left hand area
          const leftX = reach - w * 0.04
          const rightX = w - reach + w * 0.04

          // Simple hand shapes using distance fields
          let v = 0

          // Left hand (pointing right)
          const dxL = (x - leftX) / (w * 0.25 * scale)
          const dyL = (y - cy) / (h * 0.15 * scale)
          const distL = Math.sqrt(dxL * dxL + dyL * dyL)
          if (distL < 1 && x < w / 2) {
            v = Math.max(v, 1 - distL)
          }

          // Right hand (pointing left)
          const dxR = (x - rightX) / (w * 0.25 * scale)
          const dyR = (y - cy) / (h * 0.15 * scale)
          const distR = Math.sqrt(dxR * dxR + dyR * dyR)
          if (distR < 1 && x > w / 2) {
            v = Math.max(v, 1 - distR)
          }

          // Finger tips
          const finger1L = Math.abs(x - (leftX + w * 0.15)) < step * 2 && Math.abs(y - cy) < step * 1.5
          const finger2L = Math.abs(x - (leftX + w * 0.2)) < step * 2 && Math.abs(y - (cy - step * 1.5)) < step * 1.5
          const finger3L = Math.abs(x - (leftX + w * 0.2)) < step * 2 && Math.abs(y - (cy + step * 1.5)) < step * 1.5

          const finger1R = Math.abs(x - (rightX - w * 0.15)) < step * 2 && Math.abs(y - cy) < step * 1.5
          const finger2R = Math.abs(x - (rightX - w * 0.2)) < step * 2 && Math.abs(y - (cy - step * 1.5)) < step * 1.5
          const finger3R = Math.abs(x - (rightX - w * 0.2)) < step * 2 && Math.abs(y - (cy + step * 1.5)) < step * 1.5

          if (finger1L || finger2L || finger3L || finger1R || finger2R || finger3R) {
            v = Math.max(v, 0.8)
          }

          // Quantize to levels
          const levels = [0, 0.25, 0.5, 0.75, 1]
          let level = 0
          for (const l of levels) {
            if (v >= l - 0.12) level = l
          }

          if (level > 0) {
            const r = step * 0.45 * (level === levels[1] ? 0.38 : level)
            ctx.beginPath()
            ctx.arc(x, y, r, 0, Math.PI * 2)
            ctx.fill()
          }
        }
      }

      // Copy quiet zone - fade out near center text area
      const textTop = h * 0.15
      const textBottom = h * 0.45
      const textLeft = w * 0.2
      const textRight = w * 0.8

      frame++
      animationRef.current = requestAnimationFrame(drawFrame)
    }

    const handleResize = () => {
      resize()
      drawFrame(performance.now())
    }

    resize()
    window.addEventListener("resize", handleResize)
    animationRef.current = requestAnimationFrame(drawFrame)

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

      {/* Nav - NOT sticky, just top padding */}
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