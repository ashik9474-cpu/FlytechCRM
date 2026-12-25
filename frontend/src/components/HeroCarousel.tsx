"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Plane,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Globe,
  FileCheck2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const SLIDES = [
  {
    id: "gulf-inventory",
    badge: "Exclusive B2B Series Fare Inventory",
    title: "Live Gulf & International Seat Availability",
    subtitle:
      "Browse 240+ pre-allocated series fares to Sharjah, Dubai, Dammam, Doha, Abu Dhabi & Muscat — built for 200–300 partner agents.",
    ctaLabel: "Explore Sharjah Fares",
    ctaHref: "/flights/international/SHJ",
    secondaryLabel: "5-Day Departures",
    secondaryHref: "/departures",
    bg: "from-[#071A30] via-[#0B2C52] to-[#0B66A8]",
    accent: "text-amber-300",
  },
  {
    id: "umrah-hajj",
    badge: "Pilgrimage & Group Allocations",
    title: "Direct Umrah Seats & Packages from Kerala",
    subtitle:
      "Compare 10-day and 15-day Makkah & Madinah packages, Group/Individual Umrah E-Visas, and direct Jeddah flights in one place.",
    ctaLabel: "View Umrah Packages",
    ctaHref: "/umrah/packages",
    secondaryLabel: "Umrah E-Visa",
    secondaryHref: "/umrah/visa",
    bg: "from-[#062C22] via-[#0B3B46] to-[#0B66A8]",
    accent: "text-emerald-300",
  },
  {
    id: "global-services",
    badge: "Global Visas & Document Desk",
    title: "53 Countries Visas, OTB, Attestation & Stamping",
    subtitle:
      "Instant access to agent-ready rates, processing timelines, and document checklists without waiting on WhatsApp replies.",
    ctaLabel: "Browse Visa Directory",
    ctaHref: "/visa",
    secondaryLabel: "OTB & Attestation",
    secondaryHref: "/services/otb",
    bg: "from-[#171A3D] via-[#0F315B] to-[#0284C7]",
    accent: "text-sky-300",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = SLIDES[index];
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br ${slide.bg} text-white transition-all duration-300`}
      aria-roledescription="carousel"
      aria-label="Flytech Featured Promotions"
    >
      {/* Subtle Aviation Vector Background (zero external image failures) */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.09]"
        viewBox="0 0 1200 360"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M-40 280 Q 340 60 680 180 T 1260 80"
          stroke="white"
          strokeWidth="2"
          strokeDasharray="6 8"
        />
        <path
          d="M-60 320 Q 420 140 820 210 T 1280 130"
          stroke="#38BDF8"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <circle cx="340" cy="148" r="4" fill="#FCD34D" />
        <circle cx="680" cy="180" r="5" fill="white" />
        <circle cx="960" cy="145" r="4" fill="#38BDF8" />
        <circle cx="1060" cy="110" r="110" stroke="white" strokeWidth="1" opacity="0.5" />
        <circle cx="1060" cy="110" r="165" stroke="white" strokeWidth="1" opacity="0.3" />
      </svg>

      {/* Compact height so the 8-tab panel stays immediately visible */}
      <div className="relative max-w-7xl mx-auto px-4 pt-9 pb-20 md:pt-11 md:pb-22">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div key={slide.id} className="max-w-2xl space-y-3 animate-fade-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold tracking-wide">
              <Sparkles className={`w-3.5 h-3.5 ${slide.accent}`} />
              <span className={slide.accent}>{slide.badge}</span>
            </div>

            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              {slide.title}
            </h1>

            <p className="text-slate-200 text-xs sm:text-sm max-w-xl leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold shadow-sm transition-colors"
              >
                {slide.ctaLabel}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href={slide.secondaryHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors"
              >
                {slide.secondaryLabel}
              </Link>
            </div>
          </div>

          {/* Right Quick Trust Pills (desktop only, compact) */}
          <div className="hidden lg:flex flex-col gap-2 shrink-0">
            {[
              { icon: Plane, label: "Instant Series Fare Discovery" },
              { icon: Globe, label: "24 Intl & 5 Domestic Hubs" },
              { icon: FileCheck2, label: "Visas · OTB · Attestation" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/15 text-xs font-medium text-slate-100 backdrop-blur-[2px]"
              >
                <item.icon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-14 right-4 flex items-center gap-1.5">
          <div className="flex items-center gap-1 mr-1.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === index ? "w-6 bg-amber-400" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume carousel" : "Pause carousel"}
            className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="p-1 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
