import React from "react";
import { ArrowRight } from "lucide-react";
import { HERO_CONTENT } from "../data/siteData";

interface HeroSectionProps {
  onContactClick: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[88dvh] pt-28 pb-20 lg:pt-36 lg:pb-24 flex items-center overflow-hidden bg-[#050C1B] text-white"
    >
      {/* Subtle Dark Tech Network & Globe Illustration Background (Matching jedi.id/en/) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 78% 45%, rgba(9, 114, 164, 0.34) 0%, rgba(5, 12, 27, 0.94) 58%, #050C1B 100%)"
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0, 133, 242, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 133, 242, 0.25) 1px, transparent 1px)",
          backgroundSize: "56px 56px"
        }}
      />

      {/* Right-Side Tech Globe & Analytics HUD Graphic */}
      <div className="hidden lg:block absolute right-[-4%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] pointer-events-none opacity-65">
        <svg viewBox="0 0 500 500" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="jediRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0085f2" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#0972A4" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <circle cx="250" cy="250" r="210" fill="none" stroke="url(#jediRing)" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle cx="250" cy="250" r="165" fill="none" stroke="#0085f2" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle cx="250" cy="250" r="115" fill="none" stroke="#0972A4" strokeOpacity="0.45" strokeWidth="2" />
          <ellipse cx="250" cy="250" rx="210" ry="75" fill="none" stroke="#0085f2" strokeOpacity="0.28" strokeWidth="1.2" />
          <ellipse cx="250" cy="250" rx="75" ry="210" fill="none" stroke="#0085f2" strokeOpacity="0.28" strokeWidth="1.2" />
          <circle cx="365" cy="175" r="5" fill="#0085f2" />
          <circle cx="155" cy="295" r="5" fill="#38bdf8" />
          <circle cx="295" cy="360" r="4" fill="#cca43b" />
          <line x1="155" y1="295" x2="365" y2="175" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5" />
          <line x1="250" y1="250" x2="295" y2="360" stroke="#cca43b" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-6 text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.12] font-display">
            {HERO_CONTENT.headline}
          </h1>

          <p className="text-base sm:text-lg text-slate-200 font-normal leading-[1.75]">
            {HERO_CONTENT.subtitle}
          </p>

          {/* Primary Solid Ocean-Blue CTA */}
          <div className="pt-3">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#0972A4] hover:bg-[#075982] text-white text-sm font-bold tracking-wide transition-colors cursor-pointer shadow-lg"
            >
              <span>{HERO_CONTENT.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
