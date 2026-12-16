import React from "react";
import { ABOUT_PARAGRAPHS } from "../data/siteData";
import { BdoLogo, ParkerRussellLogo } from "./PartnerLogos";
import { ShieldCheck } from "lucide-react";

export default function PartnersSection() {
  return (
    <section
      id="about"
      className="py-24 bg-[#FFFFFF] text-[#1D2939] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Part 1: Tentang Daya Solusi Integra (3-Paragraph DSI Profile) */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1D2939] tracking-tight font-display">
              Tentang Daya Solusi Integra
            </h2>
            <div className="w-20 h-1 bg-[#0972A4] mx-auto rounded-full" />
          </div>

          <div className="space-y-5 text-left sm:text-center text-sm sm:text-base text-[#475467] leading-[1.85] font-normal">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        {/* Part 2: Principal & Technology Partners (High-Contrast White Grid like jedi.id/en/) */}
        <div id="partners" className="pt-12 border-t border-slate-200 space-y-10">
          <div className="text-center space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1D2939] tracking-tight font-display">
              Prinsipal &amp; Mitra Strategis
            </h3>
            <p className="text-sm text-[#475467]">
              Didukung kemitraan prinsipal ternama dunia serta produk digital unggulan DSI
            </p>
          </div>

          {/* Featured Global Principal Logos (BDO & Parker Russell) + Platform & Editable Slots */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-slate-200 flex items-center justify-center hover:border-[#0972A4] transition-colors">
              <BdoLogo variant="light" />
            </div>

            <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-slate-200 flex items-center justify-center hover:border-[#0972A4] transition-colors">
              <ParkerRussellLogo variant="light" />
            </div>

            <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-slate-200 flex items-center justify-center gap-3 hover:border-[#0972A4] transition-colors sm:col-span-2 lg:col-span-1">
              <div className="w-11 h-11 rounded-lg bg-[#0972A4] flex items-center justify-center text-white shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-left">
                <div className="text-lg font-extrabold text-[#1D2939] font-display leading-tight">
                  GRC Integra
                </div>
                <div className="text-[11px] font-medium text-[#475467]">
                  Produk Andalan ERM &amp; ICOFR
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
