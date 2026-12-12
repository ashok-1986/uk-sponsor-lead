import { useState, useEffect } from "react"
import SponsorRegistrationLanding from "@/components/ui/sponsor-registration-landing"
import PrivacyPolicy from "@/components/ui/privacy-policy"

export default function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  const navigate = (newPath: string) => {
    window.history.pushState({}, "", newPath)
    setPath(newPath)
  }

  if (path === "/privacy") {
    return <PrivacyPolicy />
  }

  return <SponsorRegistrationLanding />
}