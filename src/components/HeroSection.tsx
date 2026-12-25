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
      className="relative min-h-[88dvh] pt-28 pb-20 lg:pt-36 lg:pb-24 flex items-center overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(180deg, #569EE8 0%, #6FB6F5 45%, #9FD2FB 80%, #DCEFFE 100%)"
      }}
    >
      {/* Subtle Sky Atmospheric Horizon & Soft Cloud Highlights */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 80% 40%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0) 55%)"
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.22) 1px, transparent 1px)",
          backgroundSize: "56px 56px"
        }}
      />

      {/* Right-Side Sky Tech Globe & Analytics HUD Graphic */}
      <div className="hidden lg:block absolute right-[-4%] top-1/2 -translate-y-1/2 w-[560px] h-[560px] pointer-events-none opacity-80">
        <svg viewBox="0 0 500 500" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id="jediRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <circle cx="250" cy="250" r="210" fill="none" stroke="url(#jediRing)" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle cx="250" cy="250" r="165" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
          <circle cx="250" cy="250" r="115" fill="none" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" />
          <ellipse cx="250" cy="250" rx="210" ry="75" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
          <ellipse cx="250" cy="250" rx="75" ry="210" fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="365" cy="175" r="5" fill="#FFFFFF" />
          <circle cx="155" cy="295" r="5" fill="#E0F2FE" />
          <circle cx="295" cy="360" r="4" fill="#cca43b" />
          <line x1="155" y1="295" x2="365" y2="175" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="250" y1="250" x2="295" y2="360" stroke="#cca43b" strokeOpacity="0.6" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-6 text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.12] font-display drop-shadow-[0_1px_2px_rgba(12,74,110,0.22)]">
            {HERO_CONTENT.headline}
          </h1>

          <p className="text-base sm:text-lg text-white/95 font-normal leading-[1.75] drop-shadow-[0_1px_1px_rgba(12,74,110,0.16)]">
            {HERO_CONTENT.subtitle}
          </p>

          {/* Primary Dark-Navy Pill CTA matching Sky Blue Reference */}
          <div className="pt-3">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0B172A] hover:bg-[#0284C7] text-white text-sm font-bold tracking-wide transition-colors cursor-pointer shadow-lg"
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
