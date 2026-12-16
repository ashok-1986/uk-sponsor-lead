import { useState, useEffect } from "react"
import DataConfluenceHero, { type ConfluenceTag } from "@/components/ui/data-confluence-hero"
import PrivacyPolicy from "@/components/ui/privacy-policy"

const FILLOUT_SCRIPT_URL = "https://server.fillout.com/embed/v1/"
const FILLOUT_FORM_URL = "https://form.fillout.com/t/n25Ld8GAvPus"

const HERO_TAGS: ConfluenceTag[] = [
  { id: "ST-01", label: "degree match" },
  { id: "ST-02", label: "part-time shifts" },
  { id: "ST-03", label: "20h visa cap" },
  { id: "ST-04", label: "full-time roles" },
  { id: "ST-05", label: "visa sponsorship" },
  { id: "ST-06", label: "new-entrant pay" },
  { id: "ST-07", label: "graduate route" },
  { id: "ST-08", label: "skilled worker" },
  { id: "ST-09", label: "gov.uk sponsors" },
  { id: "ST-10", label: "employer route" },
]

type FormLoadState = "loading" | "ready" | "error"

export default function App() {
  const [path, setPath] = useState(window.location.pathname)
  const [formLoadState, setFormLoadState] = useState<FormLoadState>("loading")

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  useEffect(() => {
    if (path === "/privacy") return
    let active = true
    setFormLoadState("loading")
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

    const timeoutId = window.setTimeout(() => {
      if (active) setFormLoadState((prev) => (prev === "loading" ? "error" : prev))
    }, 10000)

    return () => {
      active = false
      window.clearTimeout(timeoutId)
      script.removeEventListener("load", handleLoad)
      script.removeEventListener("error", handleError)
      script.remove()
    }
  }, [path])

  if (path === "/privacy") {
    return <PrivacyPolicy />
  }

  return (
    <main
      className="w-full bg-background text-foreground font-normal"
      style={{ fontFamily: '"Urbanist", system-ui, sans-serif' }}
    >
      <DataConfluenceHero
        className="min-h-svh w-full"
        logo={{ src: "/logo.webp", alt: "Alchemetryx", href: "/" }}
        eyebrow="UK STUDENTS · BACHELORS & MASTERS"
        titleLines={["Your UK career,", "mapped out."]}
        description="Studying for your Bachelor's or Master's in the UK? Request a tailored route covering part-time options while you study and visa-sponsored full-time paths after graduation."
        primaryAction={{ label: "Request your route", href: "#register" }}
        ctaHint="60-second intake · Unlock your degree-specific sponsor & part-time shortlist (free, no spam)"
        tags={HERO_TAGS}
        tributaries={45}
        flowSpeed={2}
        groundPoints={30}
        depthBlur={10}
        glow={1}
        cameraTravel={5000}
        showTags={true}
        accentColor="#facb0e"
      />

      <section
        id="register"
        className="min-h-svh w-full border-t border-border bg-background px-4 py-12 sm:px-10 sm:py-16 lg:px-16"
      >
        <div className="mx-auto flex w-full max-w-[1165px] flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="inline-block w-fit bg-[#facb0e] px-3 py-1 text-xs font-normal tracking-wide text-foreground">
              BACHELORS &amp; MASTERS · 1-MINUTE INTAKE
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] font-normal tracking-[-0.02em] text-foreground">
              Request your tailored UK route
            </h2>
            <p className="max-w-[38rem] text-base leading-relaxed font-normal text-foreground/80 sm:text-lg">
              Leave your degree, graduation date, and target timeline. Our team will send you a custom plan for part-time work now and sponsored full-time options next.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-muted p-4">
              <span className="inline-block bg-[#facb0e] px-2 py-0.5 text-xs font-normal text-foreground">
                01 · SPONSOR CHECK
              </span>
              <p className="mt-2 text-sm leading-snug font-normal text-foreground/85">
                See which UK roles around your degree actually qualify for visa sponsorship before you apply.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted p-4">
              <span className="inline-block bg-[#facb0e] px-2 py-0.5 text-xs font-normal text-foreground">
                02 · PART-TIME FIT
              </span>
              <p className="mt-2 text-sm leading-snug font-normal text-foreground/85">
                Discover 20-hour/week roles that fit your university schedule and build relevant UK experience.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-muted p-4">
              <span className="inline-block bg-[#facb0e] px-2 py-0.5 text-xs font-normal text-foreground">
                03 · SALARY THRESHOLD
              </span>
              <p className="mt-2 text-sm leading-snug font-normal text-foreground/85">
                Get the exact new-entrant salary floor and target employer shortlist for your graduation year.
              </p>
            </div>
          </div>

          <div className="w-full rounded-2xl border border-border bg-muted p-4 sm:p-8">
            {formLoadState === "loading" && (
              <p className="py-12 text-center text-base font-normal text-foreground/70">
                Loading registration form...
              </p>
            )}
            {formLoadState === "error" && (
              <p className="py-12 text-center text-base font-normal text-foreground">
                Unable to load the embedded form right now. Please use the direct link below.
              </p>
            )}

            <div
              aria-busy={formLoadState === "loading"}
              style={{
                width: "100%",
                minHeight: "500px",
                display: formLoadState === "error" ? "none" : "block",
              }}
              data-fillout-id="n25Ld8GAvPus"
              data-fillout-embed-type="standard"
              data-fillout-inherit-parameters
              data-fillout-dynamic-resize
            />

            <p className="mt-4 text-center text-sm font-normal text-foreground/80">
              Having trouble with the embedded form?{" "}
              <a
                href={FILLOUT_FORM_URL}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 text-foreground"
              >
                Open it in a new tab
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="faq-heading"
        className="w-full border-t border-border bg-background px-4 py-12 sm:px-10 sm:py-16 lg:px-16"
      >
        <div className="mx-auto flex w-full max-w-[1165px] flex-col gap-6">
          <h2 id="faq-heading" className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] font-normal tracking-[-0.02em] text-foreground">
            Frequently asked questions
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-border bg-muted p-5">
              <h3 className="text-base font-normal text-foreground">
                Who is this UK career route intake for?
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-normal text-foreground/80">
                This intake is built for Bachelor&apos;s and Master&apos;s students studying in the UK who want a clear plan for part-time work during term time and visa-sponsored full-time roles after graduation.
              </p>
            </article>
            <article className="rounded-xl border border-border bg-muted p-5">
              <h3 className="text-base font-normal text-foreground">
                Is Alchemetryx a job board or job portal?
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-normal text-foreground/80">
                No. Alchemetryx is not a job board. Instead of listing hundreds of unverified openings, we collect your degree, graduation timeline, and goals in a 1-minute intake to send you a tailored UK career and sponsorship route.
              </p>
            </article>
            <article className="rounded-xl border border-border bg-muted p-5">
              <h3 className="text-base font-normal text-foreground">
                What does the tailored UK route include?
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-normal text-foreground/80">
                Your tailored route covers degree-aligned UK roles, 20-hour/week part-time options that fit your study schedule, which full-time roles qualify for Skilled Worker visa sponsorship, and the relevant new-entrant salary thresholds.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
