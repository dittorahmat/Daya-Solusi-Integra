export interface SolutionItem {
  id: string;
  title: string;
  shortDesc: string;
  detailDesc: string;
  highlights: string[];
  iconName: "ShieldCheck" | "Layers" | "Cpu" | "FileCheck2" | "Workflow" | "BarChart3";
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface WhyUsItem {
  title: string;
  description: string;
  iconName: "Award" | "Users" | "Layers" | "Globe2" | "Code2" | "TrendingUp";
}

export interface TestimonyItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
}

export const HERO_CONTENT = {
  headline: "Sederhanakan Tata Kelola IT, Risiko & AI. Akselerasi Pertumbuhan.",
  subtitle:
    "Daya Solusi Integra (DSI) menghadirkan konsultasi IT menyeluruh, implementasi sistem dan AI aplikasi, serta produk digital unggulan AI GRC (GRC Integra) untuk ERM dan ICOFR yang andal serta berkelanjutan.",
  partnerLabel: "Strategic Partner of",
  ctaLabel: "Hubungi Kami"
};

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: "grc-integra",
    title: "GRC Integra (ERM & ICOFR)",
    shortDesc:
      "Produk digital terpadu untuk pengelolaan Enterprise Risk Management (ERM) dan Internal Control over Financial Reporting (ICOFR) secara efisien dan berkelanjutan.",
    detailDesc:
      "Platform andalan DSI yang mengintegrasikan pemetaan risiko, katalog pengendalian, evaluasi kepatuhan regulasi, hingga pelaporan manajemen dalam satu ekosistem terpadu.",
    highlights: [
      "Modul ERM & Risk Register Terpusat",
      "Siklus Pengujian ICOFR (TOD & TOE)",
      "Monitoring Remediasi & Action Plan"
    ],
    iconName: "ShieldCheck"
  },
  {
    id: "it-consulting",
    title: "IT Consulting & Governance",
    shortDesc:
      "Jasa konsultasi teknologi informasi strategis untuk menyelaraskan arsitektur sistem dengan tata kelola perusahaan modern dan standar industri.",
    detailDesc:
      "Pendampingan penyusunan IT Master Plan, tata kelola TI (COBIT/ITGC), serta penguatan kontrol keamanan informasi agar transformasi digital berjalan terukur.",
    highlights: [
      "IT Strategy & Architecture Roadmap",
      "IT General Controls (ITGC) Review",
      "Tata Kelola Keamanan Informasi"
    ],
    iconName: "Layers"
  },
  {
    id: "app-implementation",
    title: "Implementasi Sistem Aplikasi",
    shortDesc:
      "Penerapan, integrasi, dan optimalisasi sistem aplikasi korporasi agar operasional lintas divisi berjalan lebih cepat, akurat, dan terdokumentasi.",
    detailDesc:
      "End-to-end deployment mulai dari analisis kebutuhan bisnis, konfigurasi alur kerja, migrasi data, hingga pelatihan pengguna dan pendampingan go-live.",
    highlights: [
      "Integrasi Sistem Enterprise & ERP",
      "Konfigurasi Workflow & Otomasi",
      "Uji Kesiapan & User Enablement"
    ],
    iconName: "Workflow"
  },
  {
    id: "digital-product",
    title: "Pengembangan Produk Digital & AI Aplikasi",
    shortDesc:
      "Perancangan dan pembangunan aplikasi web, perangkat lunak modern, serta AI aplikasi cerdas yang disesuaikan dengan kebutuhan bisnis dan regulasi perusahaan.",
    detailDesc:
      "Tim engineering berpengalaman membangun produk digital serta aplikasi berbasis kecerdasan buatan (AI Aplikasi) yang skalabel, aman, terintegrasi dengan alur kerja korporasi, dan mendukung efisiensi operasional internal.",
    highlights: [
      "Custom Enterprise Web & AI Aplikasi",
      "Asisten Cerdas & Otomasi Dokumen Korporasi",
      "Arsitektur Modern, Keamanan Data & Audit Trail"
    ],
    iconName: "Cpu"
  },
  {
    id: "icofr-readiness",
    title: "ICOFR & Audit Readiness",
    shortDesc:
      "Pendampingan implementasi pengendalian internal pelaporan keuangan oleh Subject Matter Expert (SME) guna memastikan kepatuhan dan kesiapan audit.",
    detailDesc:
      "Penyusunan Risk and Control Matrix (RCM), pelaksanaan walkthrough, pengujian desain serta efektivitas kontrol (TOD/TOE), dan validasi asersi manajemen.",
    highlights: [
      "Scoping Akun Signifikan & RCM",
      "Walkthrough Lini 1 & Lini 2",
      "Pendampingan Remediasi Audit"
    ],
    iconName: "FileCheck2"
  },
  {
    id: "ai-grc",
    title: "AI GRC",
    shortDesc:
      "Penerapan kecerdasan buatan untuk otomasi tata kelola, pemantauan risiko real-time, dan analisis kepatuhan regulasi secara presisi serta terukur.",
    detailDesc:
      "Menghadirkan kapabilitas AI yang membantu tim manajemen dalam memetakan kepatuhan regulasi, mendeteksi anomali pengendalian internal sejak dini, serta mempercepat penyusunan dokumentasi audit dan pelaporan eksekutif.",
    highlights: [
      "Deteksi Anomali Risiko & Kontrol Berbasis AI",
      "Pemetaan Otomatis Regulasi & Kebijakan",
      "Asisten Analisis Kepatuhan & Audit"
    ],
    iconName: "BarChart3"
  }
];

export const KEY_METRICS: MetricItem[] = [
  { value: "2026", label: "Resmi Didirikan" },
  { value: "20+ Tahun", label: "Rekam Jejak Pendiri" },
  { value: "3 Disiplin", label: "SME GRC, IT & Finance" }
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Daya Solusi Integra (DSI) merupakan perusahaan konsultan teknologi informasi yang hadir untuk menjawab tantangan transformasi digital dan tata kelola perusahaan modern. Kami menyediakan layanan menyeluruh yang mencakup jasa konsultasi IT, implementasi sistem aplikasi, serta pengembangan produk digital unggulan. Melalui produk andalan kami bernama GRC Integra, DSI menghadirkan solusi terpadu untuk pengelolaan Enterprise Risk Management (ERM) dan Internal Control over Financial Reporting (ICOFR) yang dirancang guna membantu perusahaan menjaga kepatuhan regulasi sekaligus meningkatkan efisiensi operasional secara berkelanjutan.",
  "Meskipun resmi didirikan pada tahun 2026, fondasi DSI dibangun di atas rekam jejak profesional yang matang dan kredibilitas tingkat global. Perusahaan ini didirikan oleh tiga praktisi senior yang masing-masing memiliki pengalaman lebih dari 20 tahun di industri risiko, teknologi informasi, dan keuangan. Keunggulan kompetitif kami diperkuat oleh kehadiran Subject Matter Expert (SME) atau pakar spesialis di bidang Governance, Risk, and Compliance (GRC) dan ICOFR di jajaran pendiri, yang bersinergi langsung dengan dua pendiri lainnya yang aktif sebagai praktisi profesional di bidang IT serta Finance. Kombinasi keahlian lintas disiplin ini memastikan setiap solusi yang kami rancang tidak hanya andal secara teknis, tetapi juga relevan dengan standar bisnis dan tata kelola keuangan terkini.",
  "Komitmen kami terhadap kualitas dan standar internasional juga diwujudkan melalui kemitraan strategis bersama prinsipal ternama dunia seperti BDO dan Parker Russell. Kolaborasi ini memungkinkan DSI untuk menghadirkan metodologi terbaik dan solusi teknologi yang teruji bagi setiap klien. Dengan perpaduan antara pengalaman mendalam, produk digital yang inovatif, serta jaringan kemitraan yang solid, percayakan kebutuhan transformasi IT dan tata kelola risiko perusahaan Anda kepada Daya Solusi Integra sebagai mitra pertumbuhan bisnis Anda."
];

export const WHY_DSI_ITEMS: WhyUsItem[] = [
  {
    title: "Subject Matter Expert (SME)",
    description:
      "Diperkuat oleh pakar spesialis di bidang Governance, Risk, and Compliance (GRC) dan ICOFR langsung di jajaran pendiri.",
    iconName: "Award"
  },
  {
    title: "3 Praktisi Senior 20+ Tahun",
    description:
      "Sinergi keahlian lintas disiplin di industri risiko, teknologi informasi (IT), dan keuangan (Finance).",
    iconName: "Users"
  },
  {
    title: "Produk Andalan GRC Integra",
    description:
      "Solusi digital terpadu pengelolaan ERM dan ICOFR untuk menjaga kepatuhan sekaligus efisiensi operasional berkelanjutan.",
    iconName: "Layers"
  },
  {
    title: "Kemitraan Prinsipal Global",
    description:
      "Kolaborasi strategis bersama prinsipal ternama dunia BDO dan Parker Russell untuk metodologi berstandar internasional.",
    iconName: "Globe2"
  },
  {
    title: "Layanan IT Menyeluruh",
    description:
      "Mencakup konsultasi IT, implementasi sistem aplikasi korporasi, hingga pengembangan produk digital unggulan.",
    iconName: "Code2"
  },
  {
    title: "Relevan Standar Keuangan Terkini",
    description:
      "Setiap solusi dirancang andal secara teknis sekaligus selaras dengan standar bisnis dan tata kelola keuangan modern.",
    iconName: "TrendingUp"
  }
];

export const TESTIMONIES_LIST: TestimonyItem[] = [
  {
    quote:
      "Template testimoni klien siap diisi dengan ulasan nyata mengenai implementasi GRC Integra, konsultasi IT, maupun pendampingan ICOFR bersama tim Daya Solusi Integra.",
    name: "Nama Klien / Pimpinan",
    role: "Head of Risk & Compliance",
    company: "Perusahaan Mitra DSI",
    initials: "NK"
  },
  {
    quote:
      "Kombinasi keahlian praktisi IT, Finance, dan SME GRC membantu kami menyelaraskan kontrol sistem aplikasi dengan standar tata kelola keuangan perusahaan.",
    name: "Nama Eksekutif IT",
    role: "Chief Information Officer",
    company: "Institusi Sektor Keuangan",
    initials: "NE"
  },
  {
    quote:
      "Implementasi GRC Integra mempermudah tim kami mengelola matriks risiko ERM dan dokumentasi pengendalian internal tanpa spreadsheet yang terpecah.",
    name: "Nama Kepala Audit Internal",
    role: "Internal Audit Head",
    company: "Korporasi Enterprise",
    initials: "KA"
  },
  {
    quote:
      "Didukung metodologi teruji dan kolaborasi prinsipal global, solusi teknologi yang dihadirkan DSI sangat relevan dengan kebutuhan transformasi digital kami.",
    name: "Nama Direktur Keuangan",
    role: "Finance Director",
    company: "Mitra Strategis DSI",
    initials: "DK"
  }
];
