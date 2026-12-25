import React from "react";
import { ABOUT_PARAGRAPHS } from "../data/siteData";
import { BdoLogo, ParkerRussellLogo, GrcIntegraLogo } from "./PartnerLogos";

export default function PartnersSection() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-[#FFFFFF] to-[#F0F8FF] text-[#1D2939] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Part 1: Tentang Daya Solusi Integra (3-Paragraph DSI Profile) */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1D2939] tracking-tight font-display">
              Tentang Daya Solusi Integra
            </h2>
            <div className="w-20 h-1 bg-[#3898E8] mx-auto rounded-full" />
          </div>

          <div className="space-y-5 text-left sm:text-center text-sm sm:text-base text-[#475467] leading-[1.85] font-normal">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Part 2: Principal & Technology Partners */}
        <div id="partners" className="pt-12 border-t border-sky-200 space-y-10">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1D2939] tracking-tight font-display">
              Prinsipal &amp; Mitra Strategis
            </h3>
            <p className="text-sm text-[#475467]">
              Didukung kemitraan prinsipal ternama dunia serta produk digital unggulan DSI
            </p>
          </div>

          {/* Featured Global Principal Logos (BDO, Parker Russell & GRC Integra) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-sky-200 flex items-center justify-center hover:border-[#3898E8] transition-colors shadow-xs">
              <BdoLogo variant="light" />
            </div>

            <div className="p-6 rounded-2xl bg-white border border-sky-200 flex items-center justify-center hover:border-[#3898E8] transition-colors shadow-xs">
              <ParkerRussellLogo variant="light" />
            </div>

            <div className="p-6 rounded-2xl bg-white border border-sky-200 flex items-center justify-center hover:border-[#3898E8] transition-colors sm:col-span-2 lg:col-span-1 shadow-xs">
              <GrcIntegraLogo variant="light" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
