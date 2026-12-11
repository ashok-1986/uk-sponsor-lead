import React, { useState, useEffect, useId } from "react";
import logo from "./logo.webp";

// 11 PRD sections in correct body order from landing-page-prd.md
const sections = [
  {
    id: "tracks",
    title: "Choose Your Track",
    subtitle: "Part-time or Full-time learning pathways for your tech career in the UK",
    className: "bg-bg py-16 text-ink",
  },
  {
    id: "the-problem",
    title: "The Problem",
    subtitle: "International students face complex sponsorship hurdles and unclear pathways to tech careers",
    className: "bg-white py-16 text-ink",
  },
  {
    id: "what-youll-get",
    title: "What You'll Get",
    subtitle: "Structured guidance, visa insights, and career support to land your role faster",
    className: "bg-bg py-16 text-ink",
  },
  {
    id: "how-it-works",
    title: "How It Works",
    subtitle: "A simple 3-step process from selection to registration",
    className: "bg-white py-16 text-ink",
  },
  {
    id: "honest-box",
    title: "Honest Box",
    subtitle: "Transparent pricing: one-off £16.99. No subscription. Nothing to pay today.",
    className: "bg-bg py-16 text-ink",
  },
  {
    id: "price-access",
    title: "Price Access",
    subtitle: "Planned price: one-off £16.99. No subscription. Nothing to pay today.",
    className: "bg-white py-16 text-ink",
  },
  {
    id: "form",
    title: "Early-Access Form",
    subtitle: "Join the early-access test for student registrations at £16.99 one-off",
    className: "bg-bg py-16 text-ink",
  },
  {
    id: "early-access-form",
    title: "Early-Access Form",
    subtitle: "3-step inline form with progress indicator",
    className: "bg-white py-16 text-ink",
  },
  {
    id: "faq",
    title: "FAQ",
    subtitle: "Common questions about the programme, visas, and pricing",
    className: "bg-bg py-16 text-ink",
  },
  {
    id: "cta",
    title: "Call to Action",
    subtitle: "Ready to start your UK tech career? Register your interest today.",
    className: "bg-white py-16 text-ink",
  },
  {
    id: "footer",
    title: "Footer",
    subtitle: "Alchemetryx Consulting · UK Lead Generation",
    className: "bg-bg py-8 text-muted-foreground",
  },
];

// Form step component with 3-step progress indicator and GA4 tracking
function FormStep({ step, setStep, progress }: { step: number; setStep: (s: number) => void; progress: number }) {
  const [track, setTrack] = useState<string | null>(null);
  const [email, setEmail] = useState<string>("");
  const [priceOption, setPriceOption] = useState<string | null>(null);
  const [priceYes, setPriceYes] = useState<boolean>(false);
  const [priceMaybe, setPriceMaybe] = useState<boolean>(false);
  const [priceTooMuch, setPriceTooMuch] = useState<boolean>(false);
  const [priceFreeOnly, setPriceFreeOnly] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [emailError, setEmailError] = useState<string | null>(null);

  // Generate unique IDs for accessibility
  const trackId = useId();
  const emailId = useId();
  const priceId = useId();

  useEffect(() => {
    // GA4 tracking for step changes
    if (window.gtag) {
      switch (step) {
        case 1:
          window.gtag("event", "form_start");
          window.gtag("event", "step_complete", { step: "track_select", success: track ? "yes" : "no" });
          break;
        case 2:
          window.gtag("event", "step_complete", { step: "email_input" });
          break;
        case 3:
          window.gtag("event", "step_complete", { step: "price_answer", price_option: priceOption || "none" });
          break;
      }
    }
  }, [step, track, priceOption]);

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleNext = () => {
    if (step === 2) {
      // Validate email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        setEmailError("Please enter a valid email address");
        return;
      }
      setEmailError(null);
    }
    if (step < 3) setStep(step + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!priceOption) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      if (window.gtag) {
        window.gtag("event", "form_submit", {
          track: track,
          email: email,
          price_option: priceOption,
        });
      }
      if (window.gtag) {
        window.gtag("event", "thank_you_view", {
          track: track,
          email: email,
          price_option: priceOption,
        });
      }
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitStatus("success");
      setTimeout(() => setStep(1), 3000); // Reset after 3 seconds
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const radioOptionClassName = "flex items-center gap-3 rounded-lg border-2 border-ink/20 bg-white py-4 px-4 transition-all duration-200 hover:border-burgundy hover:bg-yellow/10 cursor-pointer focus-within:ring-2 focus-within:ring-burgundy focus-within:ring-offset-2";

  const selectedRadioClassName = "border-burgundy bg-yellow/20 ring-2 ring-burgundy ring-offset-2";

  return (
    <div className="space-y-6" role="form" aria-label="Early access registration form">
      {/* Progress Indicator */}
      <div className="flex gap-2 justify-center mb-8" role="progressbar" aria-valuenow={progress} aria-valuemin={1} aria-valuemax={3} aria-label="Form progress">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 text-sm font-medium ${
            progress >= 1 ? "bg-burgundy text-white" : "bg-yellow/20 text-yellow"
          }`}
        >
          <span>1</span>
        </div>
        <div className="w-1 h-8 bg-yellow/50 shrink-0 self-center" />
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 text-sm font-medium ${
            progress >= 2 ? "bg-burgundy text-white" : "bg-yellow/20 text-yellow"
          }`}
        >
          <span>2</span>
        </div>
        <div className="w-1 h-8 bg-yellow/50 shrink-0 self-center" />
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 text-sm font-medium ${
            progress >= 3 ? "bg-burgundy text-white" : "bg-yellow/20 text-yellow"
          }`}
        >
          <span>3</span>
        </div>
      </div>

      {/* Step 1: Select Track */}
      {step === 1 && (
        <fieldset className="space-y-4">
          <legend className="text-xl font-bold text-inter ink mb-2">Select Your Track</legend>
          <p className="text-muted-foreground mb-4">Choose the learning pathway that fits your schedule and goals.</p>
          <div className="space-y-3" role="radiogroup" aria-labelledby={`${trackId}-legend`}>
            <div id={`${trackId}-legend`} className="sr-only">Select your track</div>
            <label className={`${radioOptionClassName} ${track === "part-time" ? selectedRadioClassName : ""}`}>
              <input
                type="radio"
                name="track"
                id="track-part-time"
                value="part-time"
                checked={track === "part-time"}
                onChange={(e) => {
                  setTrack(e.target.value);
                  if (window.gtag) {
                    window.gtag("event", "track_card_click");
                  }
                }}
                className="sr-only"
                aria-describedby="track-part-time-desc"
              />
              <div className="flex-1">
                <span className="font-medium text-ink">Part-time</span>
                <p id="track-part-time-desc" className="text-sm text-muted-foreground">Flexible schedule for working professionals</p>
              </div>
              <svg className={`w-5 h-5 transition-transform ${track === "part-time" ? "rotate-0 text-burgundy" : "rotate-90 text-transparent"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </label>
            <label className={`${radioOptionClassName} ${track === "full-time" ? selectedRadioClassName : ""}`}>
              <input
                type="radio"
                name="track"
                id="track-full-time"
                value="full-time"
                checked={track === "full-time"}
                onChange={(e) => {
                  setTrack(e.target.value);
                  if (window.gtag) {
                    window.gtag("event", "track_card_click");
                  }
                }}
                className="sr-only"
                aria-describedby="track-full-time-desc"
              />
              <div className="flex-1">
                <span className="font-medium text-ink">Full-time</span>
                <p id="track-full-time-desc" className="text-sm text-muted-foreground">Intensive immersive learning experience</p>
              </div>
              <svg className={`w-5 h-5 transition-transform ${track === "full-time" ? "rotate-0 text-burgundy" : "rotate-90 text-transparent"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </label>
          </div>
          <button
            type="button"
            onClick={() => {
              if (window.gtag) {
                window.gtag("event", "cta_click");
              }
              setStep(2);
            }}
            disabled={!track}
            className="inline-flex items-center justify-center w-full gap-2 bg-burgundy text-white font-medium px-6 py-3 rounded-lg hover:bg-burgundy/90 focus:ring-2 focus:ring-burgundy focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </button>
        </fieldset>
      )}

      {/* Step 2: Your Email */}
      {step === 2 && (
        <fieldset className="space-y-4">
          <legend className="text-xl font-bold text-inter ink mb-2">Your Email</legend>
          <p className="text-muted-foreground mb-4">We'll send you updates about the early-access programme.</p>
          <div className="space-y-2">
            <label htmlFor={emailId} className="block text-sm font-medium text-ink">
              Email address
            </label>
            <input
              type="email"
              id={emailId}
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailError) setEmailError(null);
              }}
              onBlur={() => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (email && !emailRegex.test(email)) {
                  setEmailError("Please enter a valid email address");
                }
              }}
              className={`w-full rounded-lg border-2 py-3 px-4 bg-white text-inter ink transition-colors focus:outline-none focus:ring-2 focus:ring-burgundy focus:ring-offset-2 ${
                emailError ? "border-red-500" : "border-ink/30 hover:border-ink/50"
              }`}
              required
              aria-invalid={emailError ? "true" : "false"}
              aria-describedby={emailError ? `${emailId}-error` : `${emailId}-hint`}
            />
            {emailError && (
              <p id={`${emailId}-error`} className="text-sm text-red-600" role="alert">
                {emailError}
              </p>
            )}
            {!emailError && (
              <p id={`${emailId}-hint`} className="text-sm text-muted-foreground">
                We'll never share your email. Unsubscribe anytime.
              </p>
            )}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center justify-center flex-1 gap-2 bg-white text-ink font-medium px-6 py-3 rounded-lg border-2 border-ink/30 hover:bg-ink/5 hover:border-ink/50 focus:ring-2 focus:ring-ink focus:ring-offset-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              Back
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center flex-1 gap-2 bg-burgundy text-white font-medium px-6 py-3 rounded-lg hover:bg-burgundy/90 focus:ring-2 focus:ring-burgundy focus:ring-offset-2 transition-colors"
            >
              Next
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </fieldset>
      )}

      {/* Step 3: Price Options */}
      {step === 3 && (
        <fieldset className="space-y-4">
          <legend className="text-xl font-bold text-inter ink mb-2">Price Options</legend>
          <p className="text-muted-foreground mb-6">Planned price: one-off £16.99. No subscription. Nothing to pay today.</p>
          <div className="space-y-3" role="radiogroup" aria-labelledby={`${priceId}-legend`}>
            <div id={`${priceId}-legend`} className="sr-only">Select your price option</div>
            {[
              { value: "yes", label: "Yes, I'll pay £16.99", desc: "Ready to join the early-access programme" },
              { value: "maybe", label: "Maybe later", desc: "Interested but need more time to decide" },
              { value: "too_much", label: "Too much", desc: "Price exceeds my budget for now" },
              { value: "free_only", label: "Free only", desc: "Only interested in free resources" },
            ].map((option) => (
              <label key={option.value} className={`${radioOptionClassName} ${priceOption === option.value ? selectedRadioClassName : ""}`}>
                <input
                  type="radio"
                  name="price"
                  id={`price-${option.value}`}
                  value={option.value}
                  checked={priceOption === option.value}
                  onChange={() => {
                    setPriceOption(option.value);
                    // Update individual states for backward compatibility
                    setPriceYes(option.value === "yes");
                    setPriceMaybe(option.value === "maybe");
                    setPriceTooMuch(option.value === "too_much");
                    setPriceFreeOnly(option.value === "free_only");
                  }}
                  className="sr-only"
                />
                <div className="flex-1">
                  <span className="font-medium text-ink">{option.label}</span>
                  <p className="text-sm text-muted-foreground">{option.desc}</p>
                </div>
                <svg className={`w-5 h-5 transition-transform ${priceOption === option.value ? "rotate-0 text-burgundy" : "rotate-90 text-transparent"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </label>
            ))}
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handlePrev}
              className="inline-flex items-center justify-center flex-1 gap-2 bg-white text-ink font-medium px-6 py-3 rounded-lg border-2 border-ink/30 hover:bg-ink/5 hover:border-ink/50 focus:ring-2 focus:ring-ink focus:ring-offset-2 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
              Back
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!priceOption || isSubmitting}
              className="inline-flex items-center justify-center flex-1 gap-2 bg-burgundy text-white font-medium px-6 py-3 rounded-lg hover:bg-burgundy/90 focus:ring-2 focus:ring-burgundy focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" /></svg>
                  Submitting...
                </>
              ) : (
                <>
                  Submit
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                </>
              )}
            </button>
          </div>
        </fieldset>
      )}

      {/* Thank you / Success state */}
      {(step === 4 || submitStatus === "success") && (
        <div className="text-center py-12" role="status" aria-live="polite">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-6">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h3 className="text-2xl font-bold text-inter ink mb-4">Thank You!</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            {submitStatus === "success" 
              ? "You're on the early-access list. We'll be in touch soon with updates." 
              : "We'll be in touch soon with early-access updates."
            }
          </p>
          <button
            onClick={() => {
              setStep(1);
              setSubmitStatus("idle");
            }}
            className="inline-flex items-center justify-center gap-2 bg-burgundy text-white font-medium px-6 py-3 rounded-lg hover:bg-burgundy/90 focus:ring-2 focus:ring-burgundy focus:ring-offset-2 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            Start Again
          </button>
        </div>
      )}

      {/* Error state */}
      {submitStatus === "error" && (
        <div className="text-center py-6" role="alert">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 text-red-600 mb-4">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </div>
          <p className="text-red-600 mb-4">Something went wrong. Please try again.</p>
          <button
            onClick={() => setSubmitStatus("idle")}
            className="inline-flex items-center justify-center gap-2 bg-burgundy text-white font-medium px-6 py-3 rounded-lg hover:bg-burgundy/90 focus:ring-2 focus:ring-burgundy focus:ring-offset-2 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);
  const progress = step; // 1, 2, or 3

  // Respect prefers-reduced-motion
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <div className={`min-h-screen bg-bg font-inter ${reducedMotion ? "motion-reduce" : ""}`}>
      {/* Header */}
      <header className="border-b border-yellow/20 py-4 sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="max-w-1184 mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <img
            src={logo}
            alt="Alchemetryx Logo"
            className="h-8 w-auto"
          />
          <nav aria-label="Main navigation">
            <ul className="flex flex-wrap gap-4 sm:gap-8 text-sm text-muted-foreground">
              <li><a href="#tracks" className="hover:text-ink transition-colors font-medium">Tracks</a></li>
              <li><a href="#the-problem" className="hover:text-ink transition-colors font-medium">The Problem</a></li>
              <li><a href="#what-youll-get" className="hover:text-ink transition-colors font-medium">What You'll Get</a></li>
              <li><a href="#how-it-works" className="hover:text-ink transition-colors font-medium">How It Works</a></li>
              <li><a href="#honest-box" className="hover:text-ink transition-colors font-medium">Honest Box</a></li>
              <li><a href="#price-access" className="hover:text-ink transition-colors font-medium">Price</a></li>
              <li><a href="#form" className="hover:text-ink transition-colors font-medium">Register</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-1184 mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Hero section with Gemini-generated background image */}
        <section className="relative hero-section bg-bg/80 border-y border-yellow/20" aria-labelledby="hero-title">
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-br from-burgundy to-yellow/30 opacity-80 blur-xl ${reducedMotion ? "animate-none" : ""}`}
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-1184 mx-auto px-4 py-16 sm:py-24 lg:py-32 text-center">
            <h1 id="hero-title" className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-inter ink mb-6 leading-tight">
              Early Access: Tech Career in the UK
            </h1>
            <p className="text-lg sm:text-xl text-yellow-accent mb-8 max-w-2xl mx-auto">
              £16.99 one-off · No subscription · Nothing to pay today
            </p>
            <a 
              href="#form" 
              className="inline-flex items-center justify-center gap-2 bg-burgundy text-white font-medium px-8 py-4 rounded-lg hover:bg-burgundy/90 focus:ring-2 focus:ring-burgundy focus:ring-offset-2 transition-colors"
            >
              Register Your Interest
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </a>
          </div>
        </section>

        {/* PRD Sections - 11 sections in correct body order */}
        <div className="space-y-12 sm:space-y-16">
          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className={section.className}
              aria-labelledby={`${section.id}-title`}
            >
              <div className="max-w-1184 mx-auto px-4 sm:px-6 lg:px-8">
                <header className="mb-8">
                  <h2 id={`${section.id}-title`} className="text-2xl sm:text-3xl md:text-4xl font-bold text-inter ink mb-4 leading-tight">
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {section.subtitle}
                  </p>
                </header>
                <div className="prose prose-in max-w-none text-ink">
                  <p className="leading-relaxed">{getSectionContent(section.id)}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* 3-step form with progress indicator and GA4 tracking */}
        <section
          id="form"
          className="mt-12 sm:mt-16 bg-bg py-12 sm:py-16 text-ink"
          aria-labelledby="form-title"
        >
          <div className="max-w-1184 mx-auto px-4 sm:px-6 lg:px-8">
            <header className="text-center mb-10">
              <h2 id="form-title" className="text-2xl sm:text-3xl md:text-4xl font-bold text-inter ink mb-4">
                Early-Access Form
              </h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Join the early-access test for student registrations at £16.99 one-off. Spaces are limited.
              </p>
            </header>
            <FormStep
              step={step}
              setStep={setStep}
              progress={progress}
            />
          </div>
        </section>
      </main>

      <footer className="border-t border-yellow/20" role="contentinfo">
        <div className="max-w-1184 mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>Alchemetryx Consulting</p>
          <nav aria-label="Footer links">
            <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <li><a href="#" className="hover:text-ink transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-ink transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-ink transition-colors">Contact</a></li>
            </ul>
          </nav>
        </div>
      </footer>
    </div>
  );
}

// Helper function to get section-specific content from landing-page-copy.md
function getSectionContent(sectionId: string) {
  const contentMap: Record<string, string> = {
    tracks:
      "Part-time or Full-time learning pathways for your tech career in the UK. Choose the path that fits your schedule and goals. Our programmes are designed for international students seeking tech roles with UK sponsorship opportunities.",
    "the-problem":
      "International students face complex sponsorship hurdles and unclear pathways to tech careers. The visa system can be difficult to navigate, and many students don't know which roles are eligible for sponsorship. We're here to simplify that journey.",
    "what-youll-get":
      "Structured guidance, visa insights, and career support to land your role faster. Get access to role maps, sponsorship eligibility checks, and interview preparation tailored for international students. We'll help you understand the landscape and position yourself for success.",
    "how-it-works":
      "A simple 3-step process from selection to registration. First, choose your track (part-time or full-time). Second, provide your email address. Third, select your price option. Each step brings you closer to accessing tech roles in the UK with clear sponsorship pathways.",
    "honest-box":
      "Transparent pricing: one-off £16.99. No subscription. Nothing to pay today. We believe in honest communication about the cost of career transition. The £16.99 one-off fee gives you access to our full guidance and visa insights programme with no recurring charges or hidden costs.",
    "price-access":
      "Planned price: one-off £16.99. No subscription. Nothing to pay today. The planned price of £16.99 is a one-time payment with no ongoing subscription. There's nothing to pay today until you decide to proceed with the full programme.",
    form:
      "Join the early-access test for student registrations at £16.99 one-off. This is your opportunity to be part of the first cohort of students testing our structured pathway to UK tech careers. Spaces are limited and we're building a community of motivated learners.",
    "early-access-form":
      "3-step inline form with progress indicator. A simple three-step process to register your interest: 1) Select your track (part-time or full-time), 2) Provide your email address, 3) Choose your price option. We keep it simple and respectful of your time.",
    faq:
      "Common questions about the programme, visas, and pricing. Find answers to frequently asked questions about visa sponsorship, role eligibility, pricing, and the early-access experience. We're committed to transparency and helping you make an informed decision.",
    cta:
      "Ready to start your UK tech career? Register your interest today. Take the first step toward a tech career in the UK by joining our early-access programme. Spaces are limited, so register now to secure your spot.",
    footer:
      "Alchemetryx Consulting · UK Lead Generation. Thank you for exploring tech career opportunities in the UK with Alchemetryx Consulting. We're dedicated to helping international students navigate the pathway to sponsored tech roles.",
  };

  return contentMap[sectionId] || "Content for this section would go here.";
}