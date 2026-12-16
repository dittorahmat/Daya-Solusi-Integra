import React from "react";
import { Award, Users, Layers, Globe2, Code2, TrendingUp } from "lucide-react";
import { WHY_DSI_ITEMS } from "../data/siteData";

const ICON_MAP = {
  Award,
  Users,
  Layers,
  Globe2,
  Code2,
  TrendingUp
};

export default function WhyUsSection() {
  return (
    <section
      id="why-dsi"
      className="relative py-24 bg-[#082417] text-white overflow-hidden scroll-mt-20"
    >
      {/* Subtle Organic Wave Texture */}
      <svg
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-56 pointer-events-none opacity-35"
        aria-hidden="true"
      >
        <path
          d="M0,420 L0,220 C320,120 640,300 960,180 C1200,90 1340,160 1440,110 L1440,420 Z"
          fill="#0E4A2D"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill-Shaped Outline Heading */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center px-8 py-2.5 rounded-full border-2 border-[#3D9E6E] bg-[#0B2E1E]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Mengapa Daya Solusi Integra?
            </h2>
          </div>
        </div>

        {/* 3-Column x 2-Row Grid of 6 Center-Aligned Emerald Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_DSI_ITEMS.map((item, idx) => {
            const IconComponent = ICON_MAP[item.iconName];
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#16794A] p-7 text-center flex flex-col items-center space-y-4 shadow-xl border border-emerald-400/30"
              >
                {/* White Circular Icon Badge */}
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md text-[#082417]">
                  <IconComponent className="w-8 h-8 text-[#16794A]" strokeWidth={2} />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
                  {item.title}
                </h3>

                <p className="text-sm text-emerald-50/90 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
