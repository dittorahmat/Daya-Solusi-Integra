import React from "react";
import { ThumbsUp } from "lucide-react";
import { TESTIMONIES_LIST } from "../data/siteData";

export default function TestimonySection() {
  return (
    <section
      id="testimony"
      className="relative py-24 bg-[#0B2E1E] text-white overflow-hidden scroll-mt-20"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill-Shaped Outline Heading */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center px-8 py-2.5 rounded-full border-2 border-[#3D9E6E] bg-[#082417]">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
              Testimoni
            </h2>
          </div>
        </div>

        {/* 2-Column x 2-Row Grid of 4 Light Off-White Rounded Cards (#F9FAFB) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {TESTIMONIES_LIST.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl bg-[#F9FAFB] text-[#1D2939] p-7 sm:p-8 shadow-xl flex flex-col justify-between overflow-hidden"
            >
              {/* Faint Top-Right Watermark Icon */}
              <div className="absolute top-5 right-6 text-[#16794A]/10 pointer-events-none">
                <ThumbsUp className="w-16 h-16" strokeWidth={1.5} />
              </div>

              <p className="relative z-10 text-sm sm:text-base italic text-[#334155] leading-[1.8] mb-6">
                "{item.quote}"
              </p>

              <div>
                <div className="border-t border-[#16794A]/30 pt-5 flex items-center gap-4">
                  {/* Circular Emerald-Bordered Avatar Badge */}
                  <div className="w-12 h-12 rounded-full border-2 border-[#16794A] bg-emerald-50 text-[#16794A] font-bold text-sm flex items-center justify-center shrink-0 font-display">
                    {item.initials}
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-bold text-[#1D2939]">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#475467]">
                      {item.role} : {item.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
