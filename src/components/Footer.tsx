import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import logoImg from "../../assets/dsi-logo-removebg-preview.png";
import { COMPANY_PROFILE } from "../data/company";
import { BdoLogo, ParkerRussellLogo, GrcIntegraLogo } from "./PartnerLogos";

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onNavigate?: (path: string) => void;
}

const CONTENT_LINKS = [
  { label: "Blog & Riset ICOFR", href: "/blog" },
  { label: "Glosarium BUMN", href: "/glosarium" },
  { label: "Pusat Regulasi SK-5", href: "/regulasi" },
  { label: "Toolkit Regulasi", href: "/toolkit-regulasi" },
  { label: "Kalkulator Sampel TOE", href: "/kalkulator-sampel-toe" },
  { label: "Asesmen Maturitas", href: "/asesmen-maturitas" },
  { label: "Layanan ICOFR BUMN", href: "/layanan/icofr-bumn" },
  { label: "Platform GRC Integra", href: "/platform/grc-integra" },
  { label: "Studi Kasus", href: "/studi-kasus" },
];

export default function Footer({ onScrollToSection, onNavigate }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#1D6FC2] to-[#15589E] text-sky-50 pt-16 pb-10 overflow-hidden border-t border-white/25">
      {/* Subtle Bottom Network Globe Accent */}
      <svg
        viewBox="0 0 1200 140"
        className="absolute bottom-0 left-0 right-0 w-full h-28 opacity-20 pointer-events-none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,120 Q300,20 600,90 T1200,70"
          fill="none"
          stroke="#BAE6FD"
          strokeWidth="1.5"
        />
        <path
          d="M0,100 Q400,140 800,50 T1200,110"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/20">
          
          {/* Column 1: Company & Address */}
          <div className="md:col-span-5 space-y-4 text-left">
            <button
              type="button"
              onClick={() => onScrollToSection("hero")}
              className="inline-block bg-white rounded-xl px-3 py-1.5 cursor-pointer shadow-xs"
              aria-label="PT Daya Solusi Integra"
            >
              <img
                src={logoImg}
                alt="PT Daya Solusi Integra"
                className="h-12 w-auto object-contain"
              />
            </button>

            <div>
              <h3 className="text-base font-bold text-white font-display">
                {COMPANY_PROFILE.legalName}
              </h3>
              <p className="text-xs italic text-sky-200 mt-0.5">
                Strategic Partner of BDO &amp; Parker Russell
              </p>
            </div>

            <div className="text-xs text-sky-100 leading-relaxed space-y-1">
              <div className="font-semibold text-white">Head Office</div>
              {COMPANY_PROFILE.addressLines.map((line, i) => (
                <div key={i}>{line}</div>
              ))}
            </div>
          </div>

          {/* Column 2: Links & Principal Badges */}
          <div className="md:col-span-3 space-y-6 text-left">
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Navigasi
              </div>
              <ul className="space-y-2 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection("hero")}
                    className="text-sky-100 hover:text-sky-200 hover:underline transition-colors cursor-pointer"
                  >
                    Beranda
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection("about")}
                    className="text-sky-100 hover:text-sky-200 hover:underline transition-colors cursor-pointer"
                  >
                    Tentang Kami
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection("solutions")}
                    className="text-sky-100 hover:text-sky-200 hover:underline transition-colors cursor-pointer"
                  >
                    Solusi
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection("why-dsi")}
                    className="text-sky-100 hover:text-sky-200 hover:underline transition-colors cursor-pointer"
                  >
                    Keunggulan
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onScrollToSection("contact-us")}
                    className="text-sky-100 hover:text-sky-200 hover:underline transition-colors cursor-pointer"
                  >
                    Hubungi Kami
                  </button>
                </li>
              </ul>
            </div>

            {/* Pusat Pengetahuan & Layanan */}
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-bold uppercase tracking-wider text-white">
                Pusat Pengetahuan &amp; Layanan
              </div>
              <ul className="space-y-1.5 text-xs">
                {CONTENT_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        if (onNavigate) {
                          e.preventDefault();
                          onNavigate(item.href);
                        }
                      }}
                      className="text-sky-100 hover:text-sky-200 hover:underline transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Partner Badges */}
            <div className="space-y-2 pt-2">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-200">
                Prinsipal &amp; Produk
              </div>
              <div className="flex flex-col gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 w-fit">
                  <BdoLogo variant="light" compact />
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 w-fit">
                  <ParkerRussellLogo variant="light" compact />
                </div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 w-fit">
                  <GrcIntegraLogo variant="light" compact />
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Newsletter & Info */}
          <div className="md:col-span-4 space-y-5 text-left">
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-white font-display">
                Berlangganan Informasi DSI
              </h4>
              <p className="text-xs text-sky-100">
                Dapatkan update seputar konsultasi IT, GRC Integra, dan ICOFR.
              </p>
            </div>

            {subscribed ? (
              <div className="flex items-center gap-2 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 px-4 py-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Terima kasih telah berlangganan pembaruan kami.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="masukkan email Anda"
                  aria-label="Email untuk berlangganan"
                  className="flex-1 bg-white text-slate-900 placeholder-slate-400 text-xs px-4 py-3 rounded-full focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Kirim langganan"
                  className="p-3 rounded-full bg-[#0B172A] hover:bg-[#0284C7] text-white transition-colors cursor-pointer shrink-0"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-sky-100">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-200" />
                GRC Integra
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-sky-200" />
                Est. 2026
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 text-center text-xs text-sky-100">
          Copyright 2026 by {COMPANY_PROFILE.legalName}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
