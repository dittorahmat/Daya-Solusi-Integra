import React, { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Search,
  Menu,
  X,
  Settings,
  ShieldCheck,
  Layers,
  Workflow,
  Cpu,
  FileCheck2,
  BarChart3
} from "lucide-react";
import logoImg from "../../assets/dsi-logo-removebg-preview.png";
import { SOLUTIONS_LIST, SolutionItem } from "../data/siteData";

interface HeaderProps {
  activeSection: string;
  onScrollToSection: (sectionId: string) => void;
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

export default function Header({
  activeSection,
  onScrollToSection,
  onSelectSolution
}: HeaderProps) {
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const dropdownTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredSolutions = searchQuery.trim()
    ? SOLUTIONS_LIST.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const handleNav = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    setIsSolutionsOpen(false);
    onScrollToSection(sectionId);
  };

  return (
    <header
      id="main-header"
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-24 flex items-center justify-between gap-4">
          {/* Left: Official DSI Logo */}
          <button
            type="button"
            onClick={() => handleNav("hero")}
            className="flex items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16794A] rounded-lg py-1 shrink-0"
            aria-label="Daya Solusi Integra - Beranda"
          >
            <img
              src={logoImg}
              alt="PT Daya Solusi Integra"
              className="h-20 w-auto object-contain"
            />
          </button>

          {/* Center: Uppercase Navigation Links (Jedi.id Structure) */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Navigasi Utama"
          >
            <button
              type="button"
              onClick={() => handleNav("hero")}
              className={`text-sm font-bold tracking-wide uppercase transition-colors cursor-pointer ${
                activeSection === "hero"
                  ? "text-[#16794A]"
                  : "text-[#1D2939] hover:text-[#16794A]"
              }`}
            >
              BERANDA
            </button>

            <button
              type="button"
              onClick={() => handleNav("about")}
              className={`text-sm font-bold tracking-wide uppercase transition-colors cursor-pointer ${
                activeSection === "about"
                  ? "text-[#16794A]"
                  : "text-[#1D2939] hover:text-[#16794A]"
              }`}
            >
              TENTANG
            </button>

            {/* Solutions Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
                setIsSolutionsOpen(true);
              }}
              onMouseLeave={() => {
                dropdownTimerRef.current = setTimeout(() => {
                  setIsSolutionsOpen(false);
                }, 180);
              }}
            >
              <button
                type="button"
                onClick={() => handleNav("solutions")}
                className={`inline-flex items-center gap-1 text-sm font-bold tracking-wide uppercase transition-colors cursor-pointer py-2 ${
                  activeSection === "solutions" || isSolutionsOpen
                    ? "text-[#16794A]"
                    : "text-[#1D2939] hover:text-[#16794A]"
                }`}
              >
                <span>SOLUSI</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isSolutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isSolutionsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-[560px] bg-white rounded-2xl border border-slate-200 shadow-2xl p-5 z-50">
                  <div className="grid grid-cols-2 gap-3">
                    {SOLUTIONS_LIST.map((item) => {
                      const IconComponent = ICON_MAP[item.iconName];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setIsSolutionsOpen(false);
                            onSelectSolution(item);
                          }}
                          className="flex items-start gap-3 p-3 rounded-xl text-left hover:bg-slate-50 border border-transparent hover:border-slate-200 transition-all cursor-pointer group"
                        >
                          <div className="p-2 rounded-lg bg-slate-100 text-[#1D2939] group-hover:text-[#16794A] group-hover:bg-emerald-50 shrink-0 transition-colors">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#1D2939] group-hover:text-[#16794A] leading-snug">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                              {item.shortDesc}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => handleNav("why-dsi")}
              className={`text-sm font-bold tracking-wide uppercase transition-colors cursor-pointer ${
                activeSection === "why-dsi"
                  ? "text-[#16794A]"
                  : "text-[#1D2939] hover:text-[#16794A]"
              }`}
            >
              KEUNGGULAN
            </button>
          </nav>

          {/* Right Utility Controls (Search, Contact CTA, ID & DSI Care) */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Search Input */}
            <div className="relative" ref={searchRef}>
              <div className="flex items-center bg-slate-100 border border-slate-200 rounded-full px-3.5 py-2 w-44 focus-within:w-56 focus-within:border-[#16794A] focus-within:bg-white transition-all">
                <Search className="w-4 h-4 text-slate-500 shrink-0 mr-2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchOpen(true);
                  }}
                  onFocus={() => setIsSearchOpen(true)}
                  placeholder="Cari solusi..."
                  aria-label="Cari solusi layanan"
                  className="bg-transparent text-xs text-slate-800 placeholder-slate-500 focus:outline-none w-full"
                />
              </div>

              {isSearchOpen && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-2 z-50">
                  {filteredSolutions.length > 0 ? (
                    filteredSolutions.map((sol) => (
                      <button
                        key={sol.id}
                        type="button"
                        onClick={() => {
                          setSearchQuery("");
                          setIsSearchOpen(false);
                          onSelectSolution(sol);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 text-xs font-semibold text-slate-800 hover:text-[#16794A] cursor-pointer block"
                      >
                        {sol.title}
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-2 text-xs text-slate-500">
                      Solusi tidak ditemukan.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Solid Emerald Green Contact Us CTA */}
            <button
              type="button"
              onClick={() => handleNav("contact-us")}
              className="px-5 py-2.5 rounded-lg bg-[#16794A] hover:bg-[#0F5C38] text-white text-xs font-bold tracking-wide transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              Hubungi Kami
            </button>

            {/* ID Language Badge */}
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 shrink-0">
              <span className="w-3.5 h-3.5 rounded-full overflow-hidden border border-slate-300 flex flex-col shrink-0">
                <span className="h-1/2 w-full bg-[#CE1126]" />
                <span className="h-1/2 w-full bg-white" />
              </span>
              <span>ID</span>
            </div>

            {/* DSI Care Badge */}
            <button
              type="button"
              onClick={() => handleNav("contact-us")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#16794A]/30 bg-emerald-50 text-[#16794A] text-[11px] font-bold tracking-wider uppercase hover:bg-emerald-100 transition-colors cursor-pointer shrink-0"
              title="Dukungan Klien DSI Care"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>DSI CARE</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
              className="p-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-700 hover:text-[#16794A] cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 shadow-lg px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNav("hero")}
            className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold text-[#1D2939] hover:bg-slate-50 hover:text-[#16794A]"
          >
            BERANDA
          </button>
          <button
            type="button"
            onClick={() => handleNav("about")}
            className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold text-[#1D2939] hover:bg-slate-50 hover:text-[#16794A]"
          >
            TENTANG
          </button>
          <button
            type="button"
            onClick={() => handleNav("solutions")}
            className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold text-[#1D2939] hover:bg-slate-50 hover:text-[#16794A]"
          >
            SOLUSI
          </button>
          <button
            type="button"
            onClick={() => handleNav("why-dsi")}
            className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold text-[#1D2939] hover:bg-slate-50 hover:text-[#16794A]"
          >
            KEUNGGULAN
          </button>
          <div className="pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => handleNav("contact-us")}
              className="w-full py-3 rounded-lg bg-[#16794A] hover:bg-[#0F5C38] text-white text-sm font-bold text-center cursor-pointer"
            >
              Hubungi Kami
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
