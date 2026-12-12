import { useEffect, useState } from "react"

const FILLOUT_SCRIPT_URL = "https://server.fillout.com/embed/v1/"
const FILLOUT_FORM_URL = "https://form.fillout.com/t/n25Ld8GAvPus"
const BRAND_FONT = '"Instrument Serif", "Inter", Arial, sans-serif'

type FormLoadState = "loading" | "ready" | "error"

export default function SponsorRegistrationLanding() {
  const [formLoadState, setFormLoadState] = useState<FormLoadState>("loading")
  const [reducedMotion, setReducedMotion] = useState(false)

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

  const entranceStyle = reducedMotion
    ? { opacity: 1, transform: "none", transition: "none" }
    : {
        opacity: 1,
        transform: "translateY(0)",
        transition: "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
      }

  const initialStyle = reducedMotion
    ? { opacity: 1, transform: "none" }
    : { opacity: 0, transform: "translateY(24px)" }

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
      {/* Top Bar - Logo left, CTA right */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "24px 32px",
          pointerEvents: "none",
        }}
      >
        <img
          src="/logo.png"
          alt="Alchemetryx"
          style={{
            width: "120px",
            height: "120px",
            objectFit: "contain",
            pointerEvents: "auto",
            opacity: reducedMotion ? 1 : 0,
            transform: reducedMotion ? "none" : "translateY(-16px)",
            transition: reducedMotion
              ? "none"
              : "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1)",
            transitionDelay: "100ms",
          }}
        />
        <a
          href={FILLOUT_FORM_URL}
          target="_blank"
          rel="noreferrer"
          style={{
            pointerEvents: "auto",
            padding: "14px 28px",
            fontSize: "16px",
            fontFamily: BRAND_FONT,
            fontWeight: 400,
            background: "#1d1d1d",
            color: "#e5e4e0",
            borderRadius: "9999px",
            textDecoration: "none",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            whiteSpace: "nowrap",
            opacity: reducedMotion ? 1 : 0,
            transform: reducedMotion ? "none" : "translateY(-16px)",
            transition: reducedMotion
              ? "none"
              : "opacity 600ms cubic-bezier(0.16, 1, 0.3, 1), transform 600ms cubic-bezier(0.16, 1, 0.3, 1), background-color 200ms ease",
            transitionDelay: "200ms",
          }}
          onMouseEnter={(e) => {
            if (!reducedMotion) e.currentTarget.style.background = "#333"
          }}
          onMouseLeave={(e) => {
            if (!reducedMotion) e.currentTarget.style.background = "#1d1d1d"
          }}
        >
          See your matches
        </a>
      </header>

      {/* Main Content */}
      <main style={{ paddingTop: "200px", paddingBottom: "80px" }}>
        {/* Hero Section - Full Bleed */}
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
              ...initialStyle,
              ...entranceStyle,
              display: "inline-block",
              margin: "0 0 24px",
              padding: "10px 20px",
              background: "#facb0e",
              color: "#1d1d1d",
              fontSize: "18px",
              fontFamily: BRAND_FONT,
              fontWeight: 400,
              transitionDelay: reducedMotion ? "0ms" : "300ms",
            }}
          >
            For UK-based international students
          </p>
          <h1
            style={{
              ...initialStyle,
              ...entranceStyle,
              margin: "0 0 16px",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(40px, 7vw, 72px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              transitionDelay: reducedMotion ? "0ms" : "400ms",
            }}
          >
            Which UK sponsors actually hire your degree?
          </h1>
          <p
            style={{
              ...initialStyle,
              ...entranceStyle,
              maxWidth: "680px",
              margin: "0 auto 32px",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(20px, 2.5vw, 26px)",
              lineHeight: 1.4,
              color: "#333",
              transitionDelay: reducedMotion ? "0ms" : "500ms",
            }}
          >
            The gov.uk register lists 6,000+ sponsors. But it won't tell you which ones
            hire <em style={{ fontStyle: "italic" }}>your</em> degree, in <em style={{ fontStyle: "italic" }}>your</em> city, with <em style={{ fontStyle: "italic" }}>your</em> skills. We will.
          </p>
        </section>

        {/* Form Section - Full Bleed Card */}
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
              ...initialStyle,
              ...entranceStyle,
              background: "#f1f0ec",
              border: "1px solid #cdcdc9",
              padding: "clamp(24px, 5vw, 48px)",
              transitionDelay: reducedMotion ? "0ms" : "600ms",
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
              See your matched sponsors
            </h2>
            <p
              style={{
                margin: "0 0 28px",
                fontFamily: BRAND_FONT,
                fontSize: "22px",
                lineHeight: 1.4,
              }}
            >
              Enter your degree and target role. We&apos;ll show you the licensed employers
              near you who actually hire your profile.
            </p>

            {formLoadState === "loading" && (
              <p
                role="status"
                style={{
                  margin: "0 0 16px",
                  fontSize: "20px",
                  opacity: reducedMotion ? 1 : 0.7,
                  animation: reducedMotion ? "none" : "pulse 1.5s ease-in-out infinite",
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
                  See your matches in a new tab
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
                See your matches in a new tab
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
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} Alchemetryx. All rights reserved.
        </p>
      </footer>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
        @media (max-width: 640px) {
          header {
            padding: 16px 20px !important;
          }
          header img {
            width: 96px !important;
            height: 96px !important;
          }
          header a {
            padding: 12px 20px !important;
            font-size: 14px !important;
          }
          main {
            padding-top: 180px !important;
          }
        }
      `}</style>
    </div>
  )
}