import { useEffect, useState } from "react"

const FILLOUT_SCRIPT_URL = "https://server.fillout.com/embed/v1/"
const FILLOUT_FORM_URL = "https://form.fillout.com/t/n25Ld8GAvPus"
const BRAND_FONT = '"Instrument Serif", "Inter", Arial, sans-serif'

type FormLoadState = "loading" | "ready" | "error"

export default function JobRegistrationLanding() {
  const [formLoadState, setFormLoadState] = useState<FormLoadState>("loading")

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

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#e5e4e0",
        color: "#1d1d1d",
        fontFamily: BRAND_FONT,
        fontWeight: 400,
      }}
    >
      <header
        style={{
          maxWidth: "960px",
          margin: "0 auto",
          padding: "72px 24px 48px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            display: "inline-block",
            margin: "0 0 24px",
            padding: "8px 16px",
            background: "#facb0e",
            color: "#1d1d1d",
            fontSize: "18px",
          }}
        >
          For UK-based students
        </p>
        <h1
          style={{
            margin: "0",
            fontFamily: BRAND_FONT,
            fontSize: "clamp(48px, 8vw, 88px)",
            fontWeight: 400,
            lineHeight: 1.05,
          }}
        >
          Find your perfect role
        </h1>
        <p
          style={{
            maxWidth: "680px",
            margin: "24px auto 0",
            fontFamily: BRAND_FONT,
            fontSize: "clamp(22px, 3vw, 28px)",
            lineHeight: 1.4,
          }}
        >
          Register for full-time or part-time opportunities across the UK. Tell us what
          you are looking for and we will help you find a suitable role.
        </p>
      </header>

      <main
        style={{
          width: "min(1165px, 100%)",
          margin: "0 auto",
          padding: "0 24px 64px",
        }}
      >
        <section
          aria-labelledby="registration-heading"
          style={{
            background: "#f1f0ec",
            border: "1px solid #cdcdc9",
            padding: "clamp(20px, 4vw, 40px)",
          }}
        >
          <h2
            id="registration-heading"
            style={{
              margin: "0",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(32px, 5vw, 44px)",
              fontWeight: 400,
            }}
          >
            Register for job opportunities
          </h2>
          <p
            style={{
              margin: "12px 0 28px",
              fontFamily: BRAND_FONT,
              fontSize: "22px",
              lineHeight: 1.4,
            }}
          >
            Complete the registration form below. It only takes a few minutes.
          </p>

          {formLoadState === "loading" && (
            <p role="status" style={{ margin: "0 0 16px", fontSize: "20px" }}>
              Loading the registration form…
            </p>
          )}

          {formLoadState === "error" && (
            <div role="alert" style={{ marginBottom: "20px", fontSize: "20px" }}>
              <p style={{ margin: "0 0 12px" }}>
                The form could not be loaded on this page.
              </p>
              <a
                href={FILLOUT_FORM_URL}
                target="_blank"
                rel="noreferrer"
                style={{ color: "#1d1d1d" }}
              >
                Open the registration form in a new tab
              </a>
            </div>
          )}

          <div
            aria-busy={formLoadState === "loading"}
            style={{
              width: "100%",
              height: "500px",
              display: formLoadState === "error" ? "none" : "block",
            }}
            data-fillout-id="n25Ld8GAvPus"
            data-fillout-embed-type="standard"
            data-fillout-inherit-parameters
            data-fillout-dynamic-resize
          />

          <p style={{ margin: "20px 0 0", fontSize: "18px" }}>
            Having trouble with the embedded form?{" "}
            <a
              href={FILLOUT_FORM_URL}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#1d1d1d" }}
            >
              Open it in a new tab
            </a>
            .
          </p>
        </section>
      </main>

      <footer
        style={{
          borderTop: "1px solid #cdcdc9",
          padding: "24px",
          textAlign: "center",
          fontSize: "18px",
        }}
      >
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} Alchemetryx. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
