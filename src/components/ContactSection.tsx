import React, { useState, useEffect } from "react";
import { Send, CheckCircle2, MapPin, Mail, Phone, ShieldCheck } from "lucide-react";
import { SOLUTIONS_LIST } from "../data/siteData";
import { COMPANY_PROFILE } from "../data/company";

interface ContactSectionProps {
  selectedService?: string;
}

export default function ContactSection({ selectedService }: ContactSectionProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    jobTitle: "",
    company: "",
    service: selectedService || SOLUTIONS_LIST[0].title,
    message: "",
    agreed: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const buildWhatsappUrl = () => {
    const text = [
      "Halo PT Daya Solusi Integra,",
      "",
      `Nama: ${form.name}`,
      `Email: ${form.email}`,
      `No. HP/WhatsApp: ${form.phone}`,
      `Jabatan: ${form.jobTitle || "-"}`,
      `Perusahaan: ${form.company}`,
      `Layanan: ${form.service}`,
      "",
      "Pesan / Kebutuhan:",
      form.message
    ].join("\n");

    return `https://wa.me/6281385808284?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.agreed) {
      setErrorMsg("Harap centang persetujuan kebijakan privasi sebelum mengirim pesan.");
      return;
    }

    const url = buildWhatsappUrl();
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);

    // Catat log inquiry di server secara non-blocking di latar belakang
    setIsSubmitting(true);
    fetch("/api/contact", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone,
        sector: form.jobTitle || "Enterprise",
        service: form.service,
        message: form.message
      })
    })
      .catch(() => {})
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <section
      id="contact-us"
      className="relative py-24 text-white overflow-hidden scroll-mt-20"
      style={{
        background:
          "linear-gradient(180deg, #5BA4EC 0%, #86C4FA 55%, #C6E5FE 100%)"
      }}
    >
      {/* Subtle Sky Horizon Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, #FFFFFF 0%, transparent 45%), radial-gradient(circle at 80% 75%, #FFFFFF 0%, transparent 45%)"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display drop-shadow-[0_1px_2px_rgba(12,74,110,0.25)]">
            Mari Wujudkan Transformasi IT Anda
          </h2>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed drop-shadow-[0_1px_1px_rgba(12,74,110,0.16)]">
            Konsultasikan kebutuhan konsultasi IT, implementasi sistem aplikasi, serta solusi ERM &amp; ICOFR bersama tim praktisi senior PT Daya Solusi Integra.
          </p>
        </div>

        {/* 2-Column Layout Matching Sky Blue Theme */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Vibrant Sky Azure Office Card */}
          <div className="lg:col-span-5 rounded-2xl border-2 border-white/45 bg-[#1E72C8] p-7 flex flex-col justify-between space-y-8 shadow-xl">
            <div className="space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/35 text-white text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Konsultasi Resmi DSI</span>
              </div>

              <h3 className="text-2xl font-bold text-white font-display leading-snug">
                {COMPANY_PROFILE.legalName}
              </h3>

              <p className="text-sm text-sky-50 leading-relaxed">
                Percayakan transformasi digital, manajemen risiko (ERM), dan implementasi ICOFR perusahaan Anda kepada mitra tepercaya dengan standar global.
              </p>

              {/* Mini Advisory Desk Box */}
              <div className="rounded-xl bg-[#1559A1] border border-white/25 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-sky-100">
                  <span>DSI ADVISORY DESK</span>
                  <span>ONLINE</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-lg bg-white/12 border border-white/20">
                    <div className="text-sm font-bold text-white font-display">IT</div>
                    <div className="text-[10px] text-sky-100">Consulting</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/12 border border-white/20">
                    <div className="text-sm font-bold text-white font-display">ERM</div>
                    <div className="text-[10px] text-sky-100">GRC Integra</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-white/12 border border-white/20">
                    <div className="text-sm font-bold text-white font-display">ICOFR</div>
                    <div className="text-[10px] text-sky-100">Assurance</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3.5 pt-5 border-t border-white/20 text-left text-xs text-sky-50">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-200 shrink-0 mt-0.5" />
                <span>{COMPANY_PROFILE.streetAddress}, {COMPANY_PROFILE.addressLocality} {COMPANY_PROFILE.postalCode}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-200 shrink-0" />
                <span>{COMPANY_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-sky-200 shrink-0" />
                <span>{COMPANY_PROFILE.phoneCanonical} ({COMPANY_PROFILE.phoneNote})</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white text-[#1D2939] border border-sky-200 p-6 sm:p-8 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#1D2939] font-display">
                  Membuka WhatsApp Resmi DSI
                </h3>
                <p className="text-sm text-[#475467] max-w-md leading-relaxed">
                  Terima kasih, {form.name}. Data konsultasi Anda untuk layanan {form.service} sudah disiapkan dan diarahkan ke WhatsApp resmi PT Daya Solusi Integra (+62 813 8580 8284).
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Buka WhatsApp Sekarang</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setWhatsappUrl("");
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        jobTitle: "",
                        company: "",
                        service: SOLUTIONS_LIST[0].title,
                        message: "",
                        agreed: false
                      });
                    }}
                    className="px-6 py-2.5 rounded-lg bg-[#0972A4] hover:bg-[#075982] text-white text-xs font-bold cursor-pointer"
                  >
                    Kirim Pesan Lainnya
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="dsi-name" className="text-xs font-semibold text-slate-700">
                      Nama Lengkap
                    </label>
                    <input
                      id="dsi-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Masukkan nama lengkap"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0972A4] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dsi-email" className="text-xs font-semibold text-slate-700">
                      Email Perusahaan
                    </label>
                    <input
                      id="dsi-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="nama@perusahaan.co.id"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0972A4] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dsi-phone" className="text-xs font-semibold text-slate-700">
                      No. Handphone / WhatsApp
                    </label>
                    <input
                      id="dsi-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="0812xxxxxxxx"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0972A4] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dsi-job" className="text-xs font-semibold text-slate-700">
                      Jabatan
                    </label>
                    <input
                      id="dsi-job"
                      type="text"
                      value={form.jobTitle}
                      onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
                      placeholder="Contoh: IT Manager / Head of Risk"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0972A4] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dsi-company" className="text-xs font-semibold text-slate-700">
                      Nama Perusahaan
                    </label>
                    <input
                      id="dsi-company"
                      type="text"
                      required
                      value={form.company}
                      onChange={(e) => setForm({ ...form, company: e.target.value })}
                      placeholder="Nama perusahaan / instansi"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0972A4] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dsi-service" className="text-xs font-semibold text-slate-700">
                      Pilih Layanan
                    </label>
                    <select
                      id="dsi-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:border-[#0972A4] focus:outline-none"
                    >
                      {SOLUTIONS_LIST.map((sol) => (
                        <option key={sol.id} value={sol.title}>
                          {sol.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="dsi-message" className="text-xs font-semibold text-slate-700">
                    Pesan / Kebutuhan
                  </label>
                  <textarea
                    id="dsi-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Jelaskan kebutuhan konsultasi IT, implementasi aplikasi, atau GRC Integra Anda..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:border-[#0972A4] focus:outline-none resize-none"
                  />
                </div>

                <div className="flex items-start gap-2.5 pt-1">
                  <input
                    id="dsi-agree"
                    type="checkbox"
                    checked={form.agreed}
                    onChange={(e) => setForm({ ...form, agreed: e.target.checked })}
                    className="mt-1 w-4 h-4 accent-[#0972A4] cursor-pointer"
                  />
                  <label htmlFor="dsi-agree" className="text-xs text-slate-600 leading-relaxed cursor-pointer">
                    Saya menyetujui pengiriman data ini untuk keperluan konsultasi resmi bersama PT Daya Solusi Integra sesuai kebijakan privasi yang berlaku.
                  </label>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700">
                    {errorMsg}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0B172A] hover:bg-[#0284C7] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? "Mengirim..." : "Kirim via WhatsApp"}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
