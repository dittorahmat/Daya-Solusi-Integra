import React from "react";
import { ThumbsUp } from "lucide-react";
import { TESTIMONIES_LIST } from "../data/siteData";

export default function TestimonySection() {
  return (
    <section
      id="testimony"
      className="relative py-24 bg-gradient-to-b from-[#EBF5FF] to-[#D6EBFE] text-[#1D2939] overflow-hidden scroll-mt-20"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill-Shaped Outline Heading */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center px-8 py-2.5 rounded-full border-2 border-[#3898E8] bg-white shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight font-display">
              Testimoni
            </h2>
          </div>
        </div>

        {/* 2-Column x 2-Row Grid of 4 Crisp White Rounded Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {TESTIMONIES_LIST.map((item, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl bg-white text-[#1D2939] border border-sky-200 p-7 sm:p-8 shadow-md flex flex-col justify-between overflow-hidden"
            >
              {/* Faint Top-Right Watermark Icon */}
              <div className="absolute top-5 right-6 text-[#3898E8]/12 pointer-events-none">
                <ThumbsUp className="w-16 h-16" strokeWidth={1.5} />
              </div>

              <p className="relative z-10 text-sm sm:text-base italic text-[#334155] leading-[1.8] mb-6">
                "{item.quote}"
              </p>

              <div>
                <div className="border-t border-sky-100 pt-5 flex items-center gap-4">
                  {/* Circular Sky-Blue Avatar Badge */}
                  <div className="w-12 h-12 rounded-full border-2 border-[#3898E8] bg-sky-50 text-[#0284C7] font-bold text-sm flex items-center justify-center shrink-0 font-display">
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
