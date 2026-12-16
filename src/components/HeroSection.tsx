import React from "react";
import { ArrowRight } from "lucide-react";
import { HERO_CONTENT } from "../data/siteData";

interface HeroSectionProps {
  onContactClick: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  const scrollToSolutions = () => {
    const el = document.getElementById("solutions");
    if (el) {
      const topPos = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: topPos, behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[88dvh] pt-32 pb-24 lg:pt-40 lg:pb-28 flex items-center overflow-hidden text-white"
      style={{
        background:
          "linear-gradient(125deg, #1B804E 0%, #135E3A 48%, #092B1B 100%)"
      }}
    >
      {/* Layered Abstract Organic Green Waves (Matching Reference Visual) */}
      <svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        <path
          d="M0,700 L0,560 C180,520 310,610 510,510 C710,410 820,440 1010,330 C1190,225 1300,260 1440,185 L1440,700 Z"
          fill="#187748"
          fillOpacity="0.45"
        />
        <path
          d="M0,700 L0,640 C260,590 420,660 660,530 C900,400 1080,450 1280,320 C1360,268 1410,275 1440,265 L1440,700 Z"
          fill="#13603B"
          fillOpacity="0.65"
        />
        <path
          d="M360,700 C540,620 690,655 910,545 C1130,435 1270,485 1440,380 L1440,700 Z"
          fill="#0E4A2D"
          fillOpacity="0.82"
        />
        <path
          d="M780,700 C950,625 1120,640 1440,515 L1440,700 Z"
          fill="#082819"
          fillOpacity="0.92"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl space-y-6 text-left">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-white tracking-tight leading-[1.12] font-display">
            {HERO_CONTENT.headline}
          </h1>

          <p className="text-base sm:text-lg text-emerald-50/90 font-normal leading-[1.75]">
            {HERO_CONTENT.subtitle}
          </p>

          {/* Dual Clean CTAs Matching Reference Style */}
          <div className="pt-3 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={scrollToSolutions}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border-2 border-white/85 bg-[#0C3522]/60 hover:bg-[#092819] text-white text-sm font-bold tracking-wide transition-colors cursor-pointer"
            >
              <span>Lihat Solusi</span>
            </button>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#5EA882] hover:bg-[#4b946e] text-white text-sm font-bold tracking-wide transition-colors cursor-pointer shadow-lg"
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
