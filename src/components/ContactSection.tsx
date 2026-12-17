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

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!form.agreed) {
      setErrorMsg("Harap centang persetujuan kebijakan privasi sebelum mengirim pesan.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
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
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || "Gagal mengirim pesan. Silakan periksa isian Anda.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Koneksi ke server sedang sibuk. Silakan coba beberapa saat lagi atau hubungi via email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact-us"
      className="relative py-24 bg-[#050C1B] text-white overflow-hidden scroll-mt-20"
    >
      {/* Subtle Wireframe Mesh Glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, #0085f2 0%, transparent 45%), radial-gradient(circle at 80% 75%, #0972A4 0%, transparent 45%)"
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-display">
            Mari Wujudkan Transformasi IT Anda
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Konsultasikan kebutuhan konsultasi IT, implementasi sistem aplikasi, serta solusi ERM &amp; ICOFR bersama tim praktisi senior PT Daya Solusi Integra.
          </p>
        </div>

        {/* 2-Column Layout Matching jedi.id/en/ */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Blue-Bordered Visual & Office Card */}
          <div className="lg:col-span-5 rounded-2xl border-2 border-[#0972A4] bg-[#071124] p-7 flex flex-col justify-between space-y-8 shadow-2xl">
            <div className="space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0972A4]/20 border border-[#0972A4]/50 text-sky-300 text-xs font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Konsultasi Resmi DSI</span>
              </div>

              <h3 className="text-2xl font-bold text-white font-display leading-snug">
                {COMPANY_PROFILE.legalName}
              </h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Percayakan transformasi digital, manajemen risiko (ERM), dan implementasi ICOFR perusahaan Anda kepada mitra tepercaya dengan standar global.
              </p>

              {/* Futuristic Mini Dashboard Illustration Box */}
              <div className="rounded-xl bg-[#050C1B] border border-[#0972A4]/40 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-sky-300">
                  <span>DSI ADVISORY DESK</span>
                  <span>ONLINE</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2.5 rounded-lg bg-[#0972A4]/20 border border-[#0972A4]/30">
                    <div className="text-sm font-bold text-white font-display">IT</div>
                    <div className="text-[10px] text-slate-300">Consulting</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0972A4]/20 border border-[#0972A4]/30">
                    <div className="text-sm font-bold text-white font-display">ERM</div>
                    <div className="text-[10px] text-slate-300">GRC Integra</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#0972A4]/20 border border-[#0972A4]/30">
                    <div className="text-sm font-bold text-white font-display">ICOFR</div>
                    <div className="text-[10px] text-slate-300">Assurance</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3.5 pt-5 border-t border-white/10 text-left text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#0085f2] shrink-0 mt-0.5" />
                <span>{COMPANY_PROFILE.streetAddress}, {COMPANY_PROFILE.addressLocality} {COMPANY_PROFILE.postalCode}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#0085f2] shrink-0" />
                <span>{COMPANY_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#0085f2] shrink-0" />
                <span>{COMPANY_PROFILE.phoneCanonical} ({COMPANY_PROFILE.phoneNote})</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form Card */}
          <div className="lg:col-span-7 rounded-2xl bg-white text-[#1D2939] p-6 sm:p-8 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-[#1D2939] font-display">
                  Pesan Berhasil Dikirim
                </h3>
                <p className="text-sm text-[#475467] max-w-md leading-relaxed">
                  Terima kasih, {form.name}. Tim konsultan PT Daya Solusi Integra akan segera menghubungi Anda untuk menindaklanjuti kebutuhan layanan {form.service}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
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
                  <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-700 space-y-2.5">
                    <p>{errorMsg}</p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={`mailto:hendrawahyudi@outlook.com?subject=${encodeURIComponent(
                          `Inquiry Website DSI: ${form.name || "Klien"} (${form.company || "Individu"})`
                        )}&body=${encodeURIComponent(
                          `Nama Lengkap: ${form.name}\nEmail: ${form.email}\nNo. HP/WhatsApp: ${form.phone}\nJabatan: ${form.jobTitle || "-"}\nPerusahaan: ${form.company}\nLayanan: ${form.service}\n\nPesan:\n${form.message}`
                        )}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-rose-300 text-rose-800 font-semibold hover:bg-rose-100 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Kirim ke hendrawahyudi@outlook.com</span>
                      </a>
                      <a
                        href={`https://wa.me/6281385808284?text=${encodeURIComponent(
                          `Halo PT Daya Solusi Integra,\nNama: ${form.name}\nPerusahaan: ${form.company}\nEmail: ${form.email}\nJabatan: ${form.jobTitle || "-"}\nLayanan: ${form.service}\n\nPesan:\n${form.message}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Kirim via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[#0972A4] hover:bg-[#075982] text-white text-sm font-bold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <span>{isSubmitting ? "Mengirim..." : "Kirim Pesan"}</span>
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
