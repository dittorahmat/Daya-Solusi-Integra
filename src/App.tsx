import React, { useState, useEffect } from "react";
import { Mail, MessageCircle, X, CheckCircle2, ArrowRight } from "lucide-react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SolutionsSection from "./components/SolutionsSection";
import MetricsBanner from "./components/MetricsBanner";
import PartnersSection from "./components/PartnersSection";
import WhyUsSection from "./components/WhyUsSection";
import TestimonySection from "./components/TestimonySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import { SolutionItem } from "./data/siteData";
import { COMPANY_PROFILE } from "./data/company";
import { LOADED_BLOG_POSTS } from "./components/blog/blogLoader";
import { GLOSSARY_ITEMS } from "./data/glossaryData";
import { SECTOR_DATA_MAP } from "./data/sectorsData";
import { updateDocumentMeta } from "./utils/seoMeta";
import BlogList from "./components/blog/BlogList";
import BlogArticle from "./components/blog/BlogArticle";
import IcofrBumnPage from "./components/pages/IcofrBumnPage";
import ItgcAuditReadinessPage from "./components/pages/ItgcAuditReadinessPage";
import EnterpriseGrcPage from "./components/pages/EnterpriseGrcPage";
import PlatformProductPage from "./components/pages/PlatformProductPage";
import BpmWorkflowEditorPage from "./components/pages/BpmWorkflowEditorPage";
import AssessmentLandingPage from "./components/pages/AssessmentLandingPage";
import GlossaryPage from "./components/pages/GlossaryPage";
import GlossaryDetailPage from "./components/pages/GlossaryDetailPage";
import RegulatoryHubPage from "./components/pages/RegulatoryHubPage";
import ToeCalculatorPage from "./components/pages/ToeCalculatorPage";
import PrivacyPolicyPage from "./components/pages/PrivacyPolicyPage";
import IndependenceStatementPage from "./components/pages/IndependenceStatementPage";
import BumnProcurementPage from "./components/pages/BumnProcurementPage";
import AuthorProfilePage from "./components/pages/AuthorProfilePage";
import RegulatoryToolkitPage from "./components/pages/RegulatoryToolkitPage";
import KakTorProcurementPage from "./components/pages/KakTorProcurementPage";
import CaseStudiesPage from "./components/pages/CaseStudiesPage";
import AboutPage from "./components/pages/AboutPage";
import AuditFindingsPage from "./components/pages/AuditFindingsPage";
import MediaKitPage from "./components/pages/MediaKitPage";
import SectorDetailPage from "./components/pages/SectorDetailPage";
import NotFoundPage from "./components/pages/NotFoundPage";

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [selectedSolution, setSelectedSolution] = useState<SolutionItem | null>(null);
  const [contactService, setContactService] = useState<string | undefined>(undefined);

  const normalizedPath = currentPath.length > 1 ? currentPath.replace(/\/+$/, "") : currentPath;
  const isHomeRoute = normalizedPath === "/" || normalizedPath.startsWith("/#");
  const isBlogPage = normalizedPath === "/blog" || normalizedPath.startsWith("/blog/");
  const blogSlug = normalizedPath.startsWith("/blog/") ? normalizedPath.replace(/^\/blog\//, "") : "";
  const isIcofrPage = normalizedPath === "/layanan/icofr-bumn";
  const isItgcPage = normalizedPath === "/layanan/itgc-audit-readiness";
  const isGrcPage = normalizedPath === "/layanan/enterprise-grc";
  const isPlatformPage = normalizedPath === "/platform/grc-integra";
  const isBpmEditorPage = normalizedPath === "/platform/bpm-workflow-editor";
  const isAssessmentPage = normalizedPath === "/asesmen-maturitas";
  const isGlossaryPage = normalizedPath === "/glosarium";
  const isGlossaryDetailPage = normalizedPath.startsWith("/glosarium/") && normalizedPath.length > "/glosarium/".length;
  const glossarySlug = isGlossaryDetailPage ? normalizedPath.replace(/^\/glosarium\//, "").toLowerCase() : "";
  const isRegulatoryPage = normalizedPath === "/regulasi";
  const isToeCalculatorPage = normalizedPath === "/kalkulator-sampel-toe";
  const isPrivacyPage = normalizedPath === "/kebijakan-privasi";
  const isIndependencePage = normalizedPath === "/pernyataan-independensi";
  const isProcurementPage = normalizedPath === "/kualifikasi-vendor";
  const isAuthorPage = normalizedPath === "/penulis/humbul-kristiawan" || normalizedPath === "/blog/penulis/humbul-kristiawan";
  const isToolkitPage = normalizedPath === "/toolkit-regulasi";
  const isKakPage = normalizedPath === "/panduan-kak-tor-icofr";
  const isCaseStudiesPage = normalizedPath === "/studi-kasus";
  const isAboutPage = normalizedPath === "/tentang-kami";
  const isAuditFindingsPage = normalizedPath === "/temuan-audit-icofr";
  const isMediaKitPage = normalizedPath === "/media-kit";
  const isSectorPage = normalizedPath.startsWith("/sektor-bumn/") && normalizedPath.length > "/sektor-bumn/".length;
  const sectorSlug = isSectorPage ? normalizedPath.replace(/^\/sektor-bumn\//, "") : "";

  const navigateTo = (path: string) => {
    if (path.startsWith("/#")) {
      const hashId = path.replace("/#", "");
      if (!isHomeRoute) {
        window.history.pushState({}, "", "/");
        setCurrentPath("/");
        setTimeout(() => {
          document.getElementById(hashId)?.scrollIntoView({ behavior: "smooth" });
        }, 50);
      } else {
        handleScrollToSection(hashId);
      }
      return;
    }
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    updateDocumentMeta(normalizedPath);
  }, [normalizedPath]);

  const handleScrollToSection = (sectionId: string) => {
    if (!isHomeRoute) {
      navigateTo(`/#${sectionId}`);
      return;
    }
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const topPos = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({
        top: topPos,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    const sectionIds = ["hero", "solutions", "about", "why-dsi", "testimony", "contact-us"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const handleConsultSolution = (solution: SolutionItem) => {
    setContactService(solution.title);
    setSelectedSolution(null);
    handleScrollToSection("contact-us");
  };

  return (
    <div className="min-h-screen bg-white text-[#1D2939] flex flex-col justify-between">
      <Header
        activeSection={activeSection}
        onScrollToSection={handleScrollToSection}
        onSelectSolution={(sol) => setSelectedSolution(sol)}
      />

      <main className="flex-1">
        {isHomeRoute ? (
          <>
            <HeroSection onContactClick={() => handleScrollToSection("contact-us")} />
            <SolutionsSection onSelectSolution={(sol) => setSelectedSolution(sol)} />
            <MetricsBanner />
            <PartnersSection />
            <WhyUsSection />
            <TestimonySection />
            <ContactSection selectedService={contactService} />
          </>
        ) : isAuthorPage ? (
          <AuthorProfilePage onNavigate={navigateTo} />
        ) : isBlogPage ? (
          blogSlug ? (
            (() => {
              const matchedPost = LOADED_BLOG_POSTS.find((p) => p.slug === blogSlug);
              return matchedPost ? (
                <BlogArticle post={matchedPost} onNavigate={navigateTo} />
              ) : (
                <NotFoundPage onNavigate={navigateTo} />
              );
            })()
          ) : (
            <BlogList onNavigate={navigateTo} />
          )
        ) : isIcofrPage ? (
          <IcofrBumnPage onNavigate={navigateTo} onOpenAdvisor={() => navigateTo("/#contact-us")} />
        ) : isItgcPage ? (
          <ItgcAuditReadinessPage onNavigate={navigateTo} onOpenAdvisor={() => navigateTo("/#contact-us")} />
        ) : isGrcPage ? (
          <EnterpriseGrcPage onNavigate={navigateTo} onOpenAdvisor={() => navigateTo("/#contact-us")} />
        ) : isPlatformPage ? (
          <PlatformProductPage onNavigate={navigateTo} onRequestDemo={() => navigateTo("/#contact-us")} />
        ) : isBpmEditorPage ? (
          <BpmWorkflowEditorPage onNavigate={navigateTo} onRequestDemo={() => navigateTo("/#contact-us")} />
        ) : isAssessmentPage ? (
          <AssessmentLandingPage onNavigate={navigateTo} onComplete={() => navigateTo("/#contact-us")} />
        ) : isGlossaryPage ? (
          <GlossaryPage onNavigate={navigateTo} />
        ) : isGlossaryDetailPage ? (
          GLOSSARY_ITEMS.some((g) => g.id.toLowerCase() === glossarySlug) ? (
            <GlossaryDetailPage slug={glossarySlug} onNavigate={navigateTo} />
          ) : (
            <NotFoundPage onNavigate={navigateTo} />
          )
        ) : isRegulatoryPage ? (
          <RegulatoryHubPage onNavigate={navigateTo} />
        ) : isToeCalculatorPage ? (
          <ToeCalculatorPage onNavigate={navigateTo} />
        ) : isPrivacyPage ? (
          <PrivacyPolicyPage onNavigate={navigateTo} />
        ) : isIndependencePage ? (
          <IndependenceStatementPage onNavigate={navigateTo} />
        ) : isProcurementPage ? (
          <BumnProcurementPage onNavigate={navigateTo} />
        ) : isToolkitPage ? (
          <RegulatoryToolkitPage onNavigate={navigateTo} />
        ) : isKakPage ? (
          <KakTorProcurementPage onNavigate={navigateTo} />
        ) : isCaseStudiesPage ? (
          <CaseStudiesPage onNavigate={navigateTo} />
        ) : isAboutPage ? (
          <AboutPage onNavigate={navigateTo} />
        ) : isAuditFindingsPage ? (
          <AuditFindingsPage onNavigate={navigateTo} />
        ) : isMediaKitPage ? (
          <MediaKitPage onNavigate={navigateTo} />
        ) : isSectorPage ? (
          SECTOR_DATA_MAP[sectorSlug] ? (
            <SectorDetailPage slug={sectorSlug} onNavigate={navigateTo} onOpenAdvisor={() => navigateTo("/#contact-us")} />
          ) : (
            <NotFoundPage onNavigate={navigateTo} />
          )
        ) : (
          <NotFoundPage onNavigate={navigateTo} />
        )}
      </main>

      <Footer onScrollToSection={handleScrollToSection} onNavigate={navigateTo} />

      {/* Solution Detail Modal */}
      {selectedSolution && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="solution-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 text-left space-y-5 relative">
            <button
              type="button"
              onClick={() => setSelectedSolution(null)}
              aria-label="Tutup detail solusi"
              className="absolute top-5 right-5 p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2 pr-8">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0972A4]">
                Solusi PT Daya Solusi Integra
              </span>
              <h3 id="solution-modal-title" className="text-2xl font-extrabold text-[#1D2939] font-display">
                {selectedSolution.title}
              </h3>
            </div>

            <p className="text-sm text-[#475467] leading-relaxed">
              {selectedSolution.detailDesc}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              {selectedSolution.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-sm text-[#1D2939]">
                  <CheckCircle2 className="w-4 h-4 text-[#0972A4] shrink-0" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedSolution(null)}
                className="px-4 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => handleConsultSolution(selectedSolution)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0B172A] hover:bg-[#0284C7] text-white text-xs font-bold cursor-pointer"
              >
                <span>Konsultasikan Layanan Ini</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Floating Action Buttons (Bottom-Right Matching jedi.id/en/) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <a
          href={`mailto:${COMPANY_PROFILE.email}`}
          aria-label="Kirim Email ke Daya Solusi Integra"
          title={`Email: ${COMPANY_PROFILE.email}`}
          className="w-12 h-12 rounded-full bg-[#3898E8] hover:bg-[#1D6FC2] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
        >
          <Mail className="w-5 h-5" />
        </a>
        <a
          href="https://wa.me/6281385808284"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Daya Solusi Integra"
          title={`WhatsApp: ${COMPANY_PROFILE.phoneCanonical}`}
          className="w-12 h-12 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white flex items-center justify-center shadow-lg transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
