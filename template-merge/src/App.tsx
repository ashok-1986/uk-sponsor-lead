import React, { useState, useEffect, useRef } from "react";
import logo from "./logo.webp";

declare global {
  interface Window {
    gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
    Fillout?: {
      onSubmit?: (callback: (data: Record<string, unknown>) => void) => void;
    };
  }
}

const trackEvent = (eventName: string, params?: Record<string, unknown>) => {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", eventName, params);
  }
};

const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(" ");

// ============================================
// Components
// ============================================

function CapsuleButton({ children, variant = "primary", size = "large", onClick, disabled, className = "", ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "ghost"; size?: "large" | "small" | "closing"; }) {
  const base = "capsule inline-flex items-center justify-center gap-3 font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow focus-visible:ring-offset-2 disabled: disabled:cursor-not-allowed";
  const variants = {
    primary: "capsule-primary",
    outline: "border-[var(--color-rule)] hover:border-[var(--color-rule)] bg-[var(--color-canvas)]",
    ghost: "border-transparent bg-transparent hover:bg-[var(--color-panel)]",
  };
  const sizes = { large: "", small: "capsule-small", closing: "capsule-closing" };
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => { e.preventDefault(); if (onClick) onClick(e); };
  return <button type="button" className={cn(base, variants[variant], sizes[size], className)} onClick={handleClick} disabled={disabled} {...props}>{children}</button>;
}

function ProgressIndicator() {
  return (
    <div className="text-center mb-10" aria-label="Form progress">
      <p className="type-caption text-[var(--color-text-muted)]">3 steps to complete</p>
      <div className="flex items-center justify-center gap-4 mt-4" role="img" aria-label="Three step progress indicator">
        {[1, 2, 3].map((num) => (
          <React.Fragment key={num}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-medium bg-[var(--color-ink)] text-[var(--color-canvas)]">{num}</div>
            {num < 3 && <div className="w-16 h-px bg-[var(--color-ink)]"></div>}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function SkipLink() {
  return (
    <a
      href="#form"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-[10000] capsule capsule-primary px-4 py-2"
    >
      Skip to registration form
    </a>
  );
}

function FilloutForm() {
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Fillout script
    const script = document.createElement("script");
    script.src = "https://server.fillout.com/embed/v1/";
    script.async = true;
    document.body.appendChild(script);

    // Track form submission via Fillout's event system
    const handleFilloutSubmit = (data: Record<string, unknown>) => {
      trackEvent("form_submit", data);
      trackEvent("thank_you_view", data);
    };

    // Listen for Fillout ready event
    const checkFillout = setInterval(() => {
      if (window.Fillout?.onSubmit) {
        window.Fillout.onSubmit(handleFilloutSubmit);
        clearInterval(checkFillout);
      }
    }, 100);

    return () => {
      clearInterval(checkFillout);
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      ref={formRef}
      className="w-full"
      style={{ minHeight: "500px" }}
      title="Early access registration form"
      data-fillout-id="n25Ld8GAvPus"
      data-fillout-embed-type="standard"
      data-fillout-inherit-parameters
      data-fillout-dynamic-resize
    />
  );
}

// ============================================
// Main App - SIMPLE 2-SECTION PAGE
// ============================================
export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const h = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  useEffect(() => {
    const h = () => { const st = window.scrollY; const dh = document.documentElement.scrollHeight - window.innerHeight; setScrollProgress(st / dh); };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  // CSS-based word reveal
  useEffect(() => {
    if (reducedMotion) return;
    document.querySelectorAll(".word-reveal").forEach((w, i) => {
      setTimeout(() => w.classList.add("is-visible"), 300 + i * 150);
    });
  }, [reducedMotion]);

  // Smooth scroll for all anchor links
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest('a[href^="#"]');
      if (!target) return;
      const href = target.getAttribute('href');
      if (!href || href === '#') return;
      const element = document.querySelector(href);
      if (element) {
        e.preventDefault();
        element.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    };
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [reducedMotion]);

  const scrollToForm = () => { const el = document.getElementById("form"); if (el) el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" }); trackEvent("cta_click", { location: "hero" }); };
  const handleNavCTA = (location: string) => { scrollToForm(); trackEvent("cta_click", { location }); };

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] font-ataero antialiased relative">
        <SkipLink />
      <div className="scroll-progress fixed top-0 left-0 h-[2px] z-[10000] pointer-events-none" style={{ transform: `scaleX(${scrollProgress})` }}><div className="w-full h-full bg-gradient-to-r from-[var(--color-ink)] to-[var(--color-yellow)]" /></div>

      <nav className="fixed top-0 left-0 right-0 z-50 px-[19px] py-[19px] pointer-events-none" aria-label="Main navigation">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between pointer-events-auto">
          <img src={logo} alt="Alchemetryx Logo" className="h-[100px] w-auto opacity-90 drop-shadow-[0_4px_24px_rgba(111,111,111,0.1)]" />
          <div className="flex items-center gap-4">
            <button type="button" className="type-label underline underline-offset-2 hover:text-[var(--color-yellow)] transition-colors bg-transparent p-0" onClick={() => { scrollToForm(); trackEvent("cta_click", { location: "nav_link" }); }}>Reserve Spot</button>
            <CapsuleButton variant="primary" size="small" onClick={() => { scrollToForm(); trackEvent("cta_click", { location: "nav" }); }}>Get Early Bird</CapsuleButton>
          </div>
        </div>
      </nav>

      {/* SECTION 1: HERO */}
      <section ref={heroRef} id="hero" className="relative min-h-screen flex items-center justify-center px-[19px] py-[152px] overflow-hidden" aria-labelledby="hero-title">
        {/* Hero Video Background */}
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            poster="/src/logo.webp"
            preload="metadata"
          >
            <source src="/hero-section.mp4" type="video/mp4" />
          </video>
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-ink)]/60 via-[var(--color-ink)]/30 to-[var(--color-ink)]/70" />
        </div>
        <div className="relative z-10 max-w-[900px] text-center">
          <div className="type-eyebrow text-[var(--color-yellow)] mb-4 animate-fade-up">Early Bird Offer</div>
                  <h1 id="hero-title" className="type-header-serif text-[var(--color-ink)] mb-6 leading-none">
            <span className="word-reveal block animate-fade-up" style={{ animationDelay: "300ms" }}>Sponsor Match</span>
            <span className="word-reveal block animate-fade-up" style={{ animationDelay: "450ms" }}>Portal</span>
            <span className="word-reveal block animate-fade-up" style={{ animationDelay: "600ms" }}>Early Bird</span>
          </h1>
          <p className="type-body-tracked text-[var(--color-text-normal)] mb-10 max-w-[600px] mx-auto animate-fade-up" style={{ animationDelay: "800ms" }}>
            Tell us your degree, strengths & target role. We query the gov.uk Register of Licensed Sponsors
            to show you which roles fit and which employers near you are worth approaching.
          </p>
          <CapsuleButton variant="primary" size="closing" className="animate-fade-up" style={{ animationDelay: "1000ms" }} onClick={scrollToForm}>Reserve My Spot <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg></CapsuleButton>
        </div>

        <div className="absolute bottom-[45.7px] left-1/2 -translate-x-1/2 animate-fade-up" style={{ animationDelay: "1200ms" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-ink)" strokeWidth="1.5" className=" animate-bounce" style={{ animationDuration: "2s" }}><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
        </div>
      </section>

      {/* SECTION 2: FORM */}
      <section ref={formRef} id="form" className="relative px-[19px] py-[152px] overflow-hidden" aria-labelledby="form-title">
        <div className="max-w-[1165px] mx-auto">
          <div className="type-eyebrow text-[var(--color-yellow)] mb-8 animate-fade-up">Early Bird Registration</div>
          <div className="panel-elevated p-[30.5px] md:p-[45.7px] animate-fade-up" style={{ animationDelay: "200ms" }}>
            <header className="mb-10"><h2 id="form-title" className="type-manifesto text-[var(--color-ink)] mb-4 leading-none">Lock In Early Bird Access</h2><p className="type-body text-[var(--color-text-normal)] max-w-[500px]">£9.99 one-off (regular £16.99). No subscription. Nothing to pay today. Limited spots for the first cohort.</p></header>
            <ProgressIndicator />
            <FilloutForm />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-[19px] mt-12  animate-fade-up" style={{ animationDelay: "500ms" }}>
            <span className="type-caption text-[var(--color-ink)]">£9.99 early bird</span><span className="type-caption text-[var(--color-ink)]">Regular £16.99</span><span className="type-caption text-[var(--color-ink)]">No subscription</span><span className="type-caption text-[var(--color-ink)]">gov.uk sponsor data</span>
          </div>
        </div>
      </section>

      <footer className="px-[19px] py-[45.7px] border-t border-[var(--color-rule)]" role="contentinfo">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="type-label text-[var(--color-text-muted)]">Alchemetryx Consulting</p>
                <nav aria-label="Footer links"><ul className="flex flex-wrap justify-center gap-6"><li><a href="/privacy" className="type-label underline underline-offset-2 hover:text-[var(--color-yellow)] transition-colors">Privacy</a></li><li><a href="/terms" className="type-label underline underline-offset-2 hover:text-[var(--color-yellow)] transition-colors">Terms</a></li><li><a href="/contact" className="type-label underline underline-offset-2 hover:text-[var(--color-yellow)] transition-colors">Contact</a></li></ul></nav>
        </div>
      </footer>
    </div>
  );
}