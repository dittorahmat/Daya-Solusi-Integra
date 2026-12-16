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
      className="relative py-24 bg-[#050C1B] text-white overflow-hidden scroll-mt-20"
    >
      {/* Subtle Server-Rack Vertical Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0, 133, 242, 0.3) 1px, transparent 1px)",
          backgroundSize: "72px 72px"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill-Shaped Outline Heading */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center px-8 py-2.5 rounded-full border-2 border-[#0972A4] bg-[#071124]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Mengapa Daya Solusi Integra?
            </h2>
          </div>
        </div>

        {/* 3-Column x 2-Row Grid of 6 Center-Aligned Teal-Blue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WHY_DSI_ITEMS.map((item, idx) => {
            const IconComponent = ICON_MAP[item.iconName];
            return (
              <div
                key={idx}
                className="rounded-2xl bg-[#0972A4] p-7 text-center flex flex-col items-center space-y-4 shadow-xl border border-[#0085f2]/30"
              >
                {/* White Circular Icon Badge */}
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md text-[#050C1B]">
                  <IconComponent className="w-8 h-8 text-[#0972A4]" strokeWidth={2} />
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
                  {item.title}
                </h3>

                <p className="text-sm text-sky-50/90 leading-relaxed font-normal">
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
