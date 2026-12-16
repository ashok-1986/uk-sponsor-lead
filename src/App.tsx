import { useState, useEffect } from "react"
import DataConfluenceHero, { type ConfluenceTag } from "@/components/ui/data-confluence-hero"
import PrivacyPolicy from "@/components/ui/privacy-policy"

const FILLOUT_SCRIPT_URL = "https://server.fillout.com/embed/v1/"
const FILLOUT_FORM_URL = "https://form.fillout.com/t/n25Ld8GAvPus"

const HERO_TAGS: ConfluenceTag[] = [
  { id: "UK-01", label: "degree match" },
  { id: "UK-02", label: "sponsor check" },
  { id: "UK-03", label: "part-time roles" },
  { id: "UK-04", label: "salary threshold" },
  { id: "UK-05", label: "gov.uk list" },
  { id: "UK-06", label: "job route plan" },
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
        eyebrow="EARLY ACCESS · UK STUDENTS"
        titleLines={["One clear plan", "for UK jobs."]}
        description="Tell us your degree and what you want. We show roles that fit you, where to look part-time, and which full-time roles can be sponsored."
        primaryAction={{ label: "Join early access", href: "#register" }}
        tags={HERO_TAGS}
        tributaries={11}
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
        className="min-h-svh w-full border-t border-border bg-background px-6 py-16 sm:px-10 lg:px-16"
      >
        <div className="mx-auto flex w-full max-w-[1165px] flex-col gap-6">
          <div className="flex flex-col gap-3">
            <p className="inline-block w-fit bg-[#facb0e] px-3 py-1 text-xs font-normal tracking-wide text-foreground">
              EARLY ACCESS · TAKES ABOUT 1 MINUTE
            </p>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] font-normal tracking-[-0.02em] text-foreground">
              Get your UK job route plan
            </h2>
            <p className="max-w-[38rem] text-base leading-relaxed font-normal text-foreground/80 sm:text-lg">
              Share your degree, target roles, and whether you need part-time work now or sponsored full-time roles after graduation.
            </p>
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
                height: "520px",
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
    </main>
  )
}
