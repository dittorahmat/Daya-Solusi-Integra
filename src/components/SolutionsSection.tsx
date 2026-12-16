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
      className="relative py-24 bg-[#FFFFFF] text-[#1D2939] overflow-hidden scroll-mt-20 border-b border-slate-200"
    >
      {/* Subtle Light Technical Dot Texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(#0972A4 1px, transparent 1px)",
          backgroundSize: "32px 32px"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill-Shaped Outline Heading */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center px-8 py-2.5 rounded-full border-2 border-[#0972A4] bg-[#F8FAFC] shadow-2xs">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1D2939] tracking-tight font-display">
              Solusi Kami
            </h2>
          </div>
        </div>

        {/* 2-Column x 3-Row Grid of 6 #7ebade Cards on White Canvas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SOLUTIONS_LIST.map((item, idx) => {
            const IconComponent = ICON_MAP[item.iconName];
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#7ebade] p-5 sm:p-6 flex flex-col justify-between shadow-sm border border-[#5aa3cf] hover:border-[#0972A4] hover:bg-[#6eb1d9] hover:shadow-md transition-all"
              >
                <div>
                  {/* Top Visual Header Frame */}
                  <div className="h-44 rounded-xl bg-white border border-[#5aa3cf]/50 mb-5 relative overflow-hidden flex items-center justify-center p-6">
                    <div
                      className="absolute inset-0 opacity-[0.07]"
                      style={{
                        backgroundImage:
                          "linear-gradient(135deg, #0972A4 0%, transparent 65%)"
                      }}
                    />
                    <div className="relative z-10 flex flex-col items-center gap-3 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#0972A4]/10 border border-[#0972A4]/25 flex items-center justify-center text-[#0972A4]">
                        <IconComponent className="w-7 h-7" />
                      </div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0972A4]">
                        Solusi 0{idx + 1}
                      </span>
                    </div>
                  </div>

                  {/* Card Title & Body Copy */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#082032] tracking-tight mb-2.5 font-display">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#0F2D46] leading-relaxed font-normal mb-6">
                    {item.shortDesc}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectSolution(item)}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#062840] hover:text-[#041B2D] transition-colors cursor-pointer group"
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
