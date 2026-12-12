import { useEffect, useState } from "react"

const BRAND_FONT = '"Instrument Serif", "Inter", Arial, sans-serif'

export default function PrivacyPolicy() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(mediaQuery.matches)
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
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

  const lastUpdated = "13 December 2026"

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
          src="/logo.webp"
          alt="Alchemetryx"
          style={{
            width: "120px",
            height: "120px",
            objectFit: "contain",
            pointerEvents: "auto",
            ...entranceStyle,
            transitionDelay: reducedMotion ? "0ms" : "100ms",
          }}
        />
        <a
          href="/"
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
            ...entranceStyle,
            transitionDelay: reducedMotion ? "0ms" : "200ms",
          }}
          onMouseEnter={(e) => {
            if (!reducedMotion) e.currentTarget.style.background = "#333"
          }}
          onMouseLeave={(e) => {
            if (!reducedMotion) e.currentTarget.style.background = "#1d1d1d"
          }}
        >
          Back to home
        </a>
      </header>

      <main style={{ paddingTop: "200px", paddingBottom: "80px" }}>
        <section
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            padding: "64px 32px 48px",
          }}
        >
          <h1
            style={{
              ...initialStyle,
              ...entranceStyle,
              margin: "0 0 8px",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(40px, 7vw, 72px)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
            }}
          >
            Privacy policy
          </h1>
          <p
            style={{
              ...initialStyle,
              ...entranceStyle,
              margin: "0 0 48px",
              fontFamily: BRAND_FONT,
              fontSize: "clamp(18px, 2vw, 22px)",
              lineHeight: 1.4,
              color: "#555",
            }}
          >
            Last updated: {lastUpdated}
          </p>

          <div
            style={{
              ...initialStyle,
              ...entranceStyle,
              transitionDelay: reducedMotion ? "0ms" : "300ms",
            }}
          >
            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                1. Who we are
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                Alchemetryx Consulting ("we", "us", "our") operates this early-access registration page
                for international students in the UK. Our registered address is in the United Kingdom.
                You can contact us at <a href="mailto:support@alchemetryx.com" style={{ color: "#78bae6", textDecoration: "underline" }}>support@alchemetryx.com</a>.
              </p>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                2. What data we collect
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                When you join our early-access list via the Fillout form, we collect:
              </p>
              <ul style={{ margin: 0, paddingLeft: "24px", fontSize: "18px", lineHeight: 1.8 }}>
                <li>Your name</li>
                <li>Your email address</li>
                <li>Your degree subject</li>
                <li>Your target role (part-time, full-time, or both)</li>
                <li>Your price preference (research question only)</li>
              </ul>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                3. How we use your data
              </h2>
              <ul style={{ margin: 0, paddingLeft: "24px", fontSize: "18px", lineHeight: 1.8 }}>
                <li>To email you about the early-access product and updates</li>
                <li>To understand which degree/role combinations students are interested in</li>
                <li>To gauge willingness to pay for product development decisions</li>
                <li>We do <strong>not</strong> sell your data to third parties</li>
              </ul>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                4. Lawful basis (UK GDPR)
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                We process your data on the basis of <strong>consent</strong> (Article 6(1)(a) UK GDPR).
                You give consent by ticking the checkbox on the form. You may withdraw consent at any time
                by clicking "unsubscribe" in any email or emailing us at
                <a href="mailto:support@alchemetryx.com" style={{ color: "#78bae6", textDecoration: "underline" }}>support@alchemetryx.com</a>.
              </p>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                4. Data retention
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                We keep your details for <strong>90 days</strong> after you join the early-access list,
                then delete them. If you want them deleted sooner, email us at
                <a href="mailto:support@alchemetryx.com" style={{ color: "#78bae6", textDecoration: "underline" }}>support@alchemetryx.com</a>.
              </p>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                5. Third-party processors
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                We use <strong>Fillout</strong> (fillout.com) to host the registration form.
                Fillout processes your form submissions on our behalf. Their privacy policy applies
                to data submitted through the form. We do not share your data with any other third parties.
              </p>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                6. Your rights
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                Under UK GDPR you have the right to:
              </p>
              <ul style={{ margin: 0, paddingLeft: "24px", fontSize: "18px", lineHeight: 1.8 }}>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request erasure ("right to be forgotten")</li>
                <li>Object to processing</li>
                <li>Request data portability</li>
                <li>Lodge a complaint with the ICO (Information Commissioner's Office)</li>
              </ul>
              <p style={{ margin: "16px 0 0", fontSize: "18px", lineHeight: 1.6 }}>
                To exercise any of these rights, email
                <a href="mailto:support@alchemetryx.com" style={{ color: "#78bae6", textDecoration: "underline" }}>support@alchemetryx.com</a>.
              </p>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                7. Cookies and analytics
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                This page does not set any marketing or analytics cookies. Fillout may set essential
                session cookies for the form to function. See Fillout's cookie policy for details.
              </p>
            </section>

            <section style={{ marginBottom: "40px" }}>
              <h2 style={{ margin: "0 0 16px", fontFamily: BRAND_FONT, fontSize: "28px", fontWeight: 400 }}>
                8. Changes to this policy
              </h2>
              <p style={{ margin: "0 0 16px", fontSize: "18px", lineHeight: 1.6 }}>
                We may update this policy. The "Last updated" date at the top will change.
                Material changes will be notified by email.
              </p>
            </section>
          </div>
        </section>
      </main>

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
          <a href="/" style={{ color: "#78bae6", textDecoration: "underline", marginRight: "16px" }}>
            Back to home
          </a>
          <a href="mailto:support@alchemetryx.com" style={{ color: "#78bae6", textDecoration: "underline" }}>
            Contact
          </a>
        </p>
      </footer>

      <style jsx>{`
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