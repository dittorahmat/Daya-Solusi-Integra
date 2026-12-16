import React from "react";
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  Workflow,
  Cpu,
  FileCheck2,
  BarChart3
} from "lucide-react";
import { SOLUTIONS_LIST, SolutionItem } from "../data/siteData";

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

const ICON_MAP = {
  ShieldCheck,
  Layers,
  Workflow,
  Cpu,
  FileCheck2,
  BarChart3
};

export default function SolutionsSection({ onSelectSolution }: SolutionsSectionProps) {
  return (
    <section
      id="solutions"
      className="relative py-24 bg-[#0B2E1E] text-white overflow-hidden scroll-mt-20"
    >
      {/* Subtle Organic Green Wave Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, #1E8A55 0%, transparent 45%), radial-gradient(circle at 85% 80%, #16794A 0%, transparent 50%)"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill-Shaped Outline Heading */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center px-8 py-2.5 rounded-full border-2 border-[#3D9E6E] bg-[#082417]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Solusi Kami
            </h2>
          </div>
        </div>

        {/* 2-Column x 3-Row Grid of 6 Rounded Emerald Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SOLUTIONS_LIST.map((item, idx) => {
            const IconComponent = ICON_MAP[item.iconName];
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#16794A] p-5 sm:p-6 flex flex-col justify-between shadow-xl border border-emerald-400/30 hover:border-emerald-200/70 transition-all"
              >
                <div>
                  {/* Top Visual Header Frame */}
                  <div className="h-44 rounded-xl bg-[#082417] border border-white/10 mb-5 relative overflow-hidden flex items-center justify-center p-6">
                    <div
                      className="absolute inset-0 opacity-30"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #279B61 0%, transparent 65%)"
                      }}
                    />
                    <div className="relative z-10 flex flex-col items-center gap-3 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#16794A]/40 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                        <IconComponent className="w-7 h-7" />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-200">
                        Solusi 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Card Title & Body Copy */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mb-2.5 font-display">
                    {item.title}
                  </h3>
                  <p className="text-sm text-emerald-50/90 leading-relaxed font-normal mb-6">
                    {item.shortDesc}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectSolution(item)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-amber-300 transition-colors cursor-pointer group"
                  >
                    <span>Pelajari Lebih Lanjut</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
