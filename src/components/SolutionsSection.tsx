import React from "react";
import { ArrowRight } from "lucide-react";
import { SOLUTIONS_LIST, SolutionItem } from "../data/siteData";
import grcIntegraImg from "../../assets/solutions/grc-integra.jpg";
import itConsultingImg from "../../assets/solutions/it-consulting.jpg";
import appImplementationImg from "../../assets/solutions/app-implementation.jpg";
import digitalProductImg from "../../assets/solutions/digital-product.jpg";
import icofrReadinessImg from "../../assets/solutions/icofr-readiness.jpg";
import aiGrcImg from "../../assets/solutions/ai-grc.jpg";
import solusiBgImg from "../../assets/solutions/solusi-bg-geometric.jpg";

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

const SOLUTION_IMAGES: Record<string, string> = {
  "grc-integra": grcIntegraImg,
  "it-consulting": itConsultingImg,
  "app-implementation": appImplementationImg,
  "digital-product": digitalProductImg,
  "icofr-readiness": icofrReadinessImg,
  "ai-grc": aiGrcImg
};

export default function SolutionsSection({ onSelectSolution }: SolutionsSectionProps) {
  return (
    <section
      id="solutions"
      className="relative py-24 text-[#0F172A] overflow-hidden scroll-mt-20 border-y border-sky-200"
      style={{
        background:
          "linear-gradient(180deg, #E8F4FF 0%, #CBE6FD 48%, #8AC6FA 100%)"
      }}
    >
      {/* Subtle Light Geometric Blueprint Overlay */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={solusiBgImg}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-[0.14]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(232, 244, 255, 0.72) 0%, rgba(203, 230, 253, 0.55) 50%, rgba(138, 198, 250, 0.65) 100%)"
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Pill-Shaped Outline Heading */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex items-center px-8 py-2.5 rounded-full border-2 border-[#3898E8] bg-white shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight font-display">
              Solusi Kami
            </h2>
          </div>
        </div>

        {/* 2-Column x 3-Row Grid of 6 Crisp White Cards Framed in Sky Blue */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {SOLUTIONS_LIST.map((item) => {
            const imageSrc = SOLUTION_IMAGES[item.id] || grcIntegraImg;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white p-5 sm:p-6 flex flex-col justify-between shadow-md border-2 border-[#8EC8FA] hover:border-[#2B8AE2] hover:shadow-xl transition-all group"
              >
                <div>
                  {/* Top Futuristic AI Visual Frame */}
                  <div className="h-48 sm:h-52 rounded-xl bg-[#050C1B] border border-sky-200 mb-5 relative overflow-hidden">
                    <img
                      src={imageSrc}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Card Title & Body Copy */}
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight mb-2.5 font-display">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#475467] leading-relaxed font-normal mb-6">
                    {item.shortDesc}
                  </p>
                </div>

                {/* Bottom Action Link */}
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectSolution(item)}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0284C7] hover:text-[#0369A1] transition-colors cursor-pointer"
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
