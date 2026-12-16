import { useState, useEffect } from "react"
import DataConfluenceHero, { type ConfluenceTag } from "@/components/ui/data-confluence-hero"
import PrivacyPolicy from "@/components/ui/privacy-policy"

const HERO_TAGS: ConfluenceTag[] = [
  { id: "UK-01", label: "degree match" },
  { id: "UK-02", label: "sponsor check" },
  { id: "UK-03", label: "part-time roles" },
  { id: "UK-04", label: "salary threshold" },
  { id: "UK-05", label: "gov.uk list" },
  { id: "UK-06", label: "job route plan" },
]

export default function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  if (path === "/privacy") {
    return <PrivacyPolicy />
  }

  return (
    <main
      className="h-svh min-h-svh w-full overflow-hidden bg-background font-normal"
      style={{ fontFamily: '"Urbanist", system-ui, sans-serif' }}
    >
      <DataConfluenceHero
        className="h-svh min-h-svh w-full"
        logo={{ src: "/logo.webp", alt: "Alchemetryx", href: "/" }}
        eyebrow="EARLY ACCESS · UK STUDENTS"
        titleLines={["One clear plan", "for UK jobs."]}
        description="Tell us your degree and what you want. We show roles that fit you, where to look part-time, and which full-time roles can be sponsored."
        primaryAction={{ label: "Join early access", href: "https://form.fillout.com/t/n25Ld8GAvPus" }}
        tags={HERO_TAGS}
        tributaries={11}
        flowSpeed={1}
        groundPoints={28}
        depthBlur={11}
        glow={1}
        cameraTravel={950}
        showTags={true}
        accentColor="#facb0e"
      />
    </main>
  )
}
