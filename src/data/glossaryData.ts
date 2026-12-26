export interface GlossaryFaq {
  question: string;
  answer: string;
}

export interface GlossaryComparisonRow {
  aspect: string;
  primaryValue: string;
  secondaryValue: string;
  tertiaryValue?: string;
}

export interface GlossaryComparisonTable {
  title: string;
  headers: string[];
  rows: GlossaryComparisonRow[];
}

export interface GlossaryItem {
  id: string;
  term: string;
  acronym?: string;
  category: "Regulasi & Kerangka Kerja" | "Metodologi Pengujian" | "Klasifikasi Kontrol" | "Evaluasi Defisiensi" | "Pengadaan & Kualifikasi";
  regulationRef: string;
  definition: string;
  keyTakeaway: string;
  directAnswer?: string;
  metaTitle?: string;
  metaDescription?: string;
  comparisonTable?: GlossaryComparisonTable;
  faqList?: GlossaryFaq[];
  practicalExample?: string;
  relatedTermIds?: string[];
  relatedServiceUrl?: string;
  relatedServiceLabel?: string;
  commercialBridge?: {
    title: string;
    description: string;
    primaryUrl: string;
    primaryLabel: string;
    secondaryUrl?: string;
    secondaryLabel?: string;
  };
}

export const GLOSSARY_CATEGORIES = [
  "Semua",
  "Regulasi & Kerangka Kerja",
  "Metodologi Pengujian",
  "Klasifikasi Kontrol",
  "Evaluasi Defisiensi",
  "Pengadaan & Kualifikasi"
] as const;

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    id: "icofr",
    term: "Internal Control over Financial Reporting",
    acronym: "ICOFR",
    category: "Regulasi & Kerangka Kerja",
    regulationRef: "SK-5/DKU.MBU/11/2024 & COSO Framework",
    definition: "Suatu proses yang dirancang dan dijalankan oleh Dewan Direksi, manajemen, dan personel entitas lainnya untuk memberikan keyakinan memadai mengenai keandalan pelaporan keuangan dan penyusunan laporan keuangan untuk pihak eksternal sesuai dengan prinsip akuntansi yang berlaku umum.",
    keyTakeaway: "Wajib diterapkan oleh seluruh BUMN dan anak perusahaannya di Indonesia dengan penandatanganan asersi manajemen tahunan oleh Direktur Utama dan Direktur Keuangan.",
    practicalExample: "Penerapan matriks pemisahan tugas (Segregation of Duties) pada ERP SAP BUMN antara pembuat pesanan pembelian (purchase order) dan pihak yang menyetujui pembayaran (payment release).",
    relatedTermIds: ["asersi-manajemen", "tod", "toe", "elc"],
    relatedServiceUrl: "/layanan/icofr-bumn",
    relatedServiceLabel: "Konsultasi Implementasi ICOFR"
  },
  {
    id: "tod",
    term: "Test of Design",
    acronym: "TOD",
    category: "Metodologi Pengujian",
    regulationRef: "SK-5/DKU.MBU/11/2024 Bab IV Tahap Pengujian",
    definition: "Pengujian evaluasi untuk memastikan bahwa aktivitas pengendalian yang dirancang, jika dioperasikan sebagaimana mestinya oleh personel yang berwenang, mampu mencegah atau mendeteksi dan mengoreksi salah saji material pada pelaporan keuangan secara tepat waktu.",
    keyTakeaway: "Dilakukan sebelum pengujian efektivitas operasi (TOE). Jika rancangan kontrol dinyatakan tidak efektif (defisiensi desain), kontrol tersebut tidak dapat diuji efektivitas operasinya.",
    practicalExample: "Evaluasi formulir Standard Operating Procedure (SOP) rekonsiliasi bank apakah telah mensyaratkan tanda tangan verifikasi dari Pejabat Lini 2 sebelum jurnal dicatat.",
    relatedTermIds: ["toe", "walkthrough-lini-2", "defisiensi-kontrol"],
    relatedServiceUrl: "/platform/grc-integra",
    relatedServiceLabel: "Otomasi Pengujian TOD di GRC Integra"
  },
  {
    id: "toe",
    term: "Test of Operating Effectiveness",
    acronym: "TOE",
    category: "Metodologi Pengujian",
    regulationRef: "SK-5/DKU.MBU/11/2024 Tabel 22",
    metaTitle: "TOE Adalah: Pengujian Efektivitas Operasi & Sampel Tabel 22 SK-5",
    metaDescription: "Test of Operating Effectiveness (TOE) dalam audit ICOFR BUMN sesuai SK-5/DKU.MBU/11/2024: perbedaan dengan TOD, penentuan sampel Tabel 22, dan contoh bukti uji.",
    definition: "Pengujian untuk mengumpulkan bukti audit yang cukup memadai mengenai apakah aktivitas pengendalian beroperasi secara efektif dan konsisten sepanjang periode yang dicakup dalam asersi manajemen, termasuk siapa yang menjalankannya dan bagaimana konsistensinya.",
    keyTakeaway: "Ukuran sampel pengujian TOE wajib mengacu secara normatif pada frekuensi pelaksanaan kontrol (Tabel 22 regulasi BUMN).",
    practicalExample: "Menguji 25 dokumen tiket perubahan sistem ITGC secara acak sepanjang tahun buku untuk memastikan seluruhnya memiliki bukti otorisasi tertulis Kepala Divisi TI.",
    relatedTermIds: ["tod", "tabel-22", "defisiensi-material"],
    relatedServiceUrl: "/blog/panduan-sampel-toe-tabel-22-icofr-bumn",
    relatedServiceLabel: "Panduan Sampel Tabel 22"
  },
  {
    id: "tabel-22",
    term: "Tabel 22 Ukuran Sampel Pengujian Kontrol Manual",
    category: "Metodologi Pengujian",
    regulationRef: "SK-5/DKU.MBU/11/2024 Lampiran Pengujian Kontrol",
    definition: "Matriks panduan resmi Kementerian BUMN yang menetapkan rentang jumlah sampel minimum yang wajib diuji untuk kontrol manual dengan tingkat deviasi nol (zero tolerable deviation) berdasarkan frekuensi keterjadian kontrol.",
    keyTakeaway: "Tahunan: 1 sampel; Triwulanan: 2 sampel; Bulanan: 2 sampai 5 sampel; Mingguan: 5 sampai 15 sampel; Harian: 25 sampai 40 sampel; Berulang kali sehari: 25 sampai 60 sampel.",
    practicalExample: "Kontrol rekonsiliasi kas bulanan wajib diuji dengan mengambil 2 hingga 5 bulan sampel acak tanpa boleh ditemukan satu pun deviasi.",
    relatedTermIds: ["toe", "tod", "tlc"],
    relatedServiceUrl: "/platform/grc-integra",
    relatedServiceLabel: "Kalkulator Tabel 22 GRC Integra"
  },
  {
    id: "walkthrough-lini-2",
    term: "Walkthrough Pengendalian Internal",
    category: "Metodologi Pengujian",
    regulationRef: "SK-5/DKU.MBU/11/2024 Pedoman Tata Kerja Tiga Lini",
    definition: "Prosedur penelusuran transaksi dari awal terjadinya proses bisnis, pencatatan dalam sistem akuntansi, pemrosesan transaksi, hingga pelaporan dalam laporan keuangan untuk mengonfirmasi pemahaman alur kerja dan mengevaluasi rancangan kontrol.",
    keyTakeaway: "Regulasi Kementerian BUMN mewajibkan pelaksanaan walkthrough oleh pihak penjamin independen (Lini 2) untuk memastikan pemisahan tugas obyektif dari Lini 1.",
    practicalExample: "Penelusuran satu transaksi klaim garansi dari penerimaan berkas di loket cabang hingga pencatatan liabilitas di neraca keuangan kantor pusat BUMN.",
    relatedTermIds: ["tod", "tlc", "icofr"],
    relatedServiceUrl: "/blog/prosedur-walkthrough-audit-icofr-bumn-lini-2",
    relatedServiceLabel: "Panduan Walkthrough Lini 2",
    commercialBridge: {
      title: "Pedoman Teknis Walkthrough & Validasi Test of One",
      description: "Pelajari checklist penelusuran transaksi nyata, standar dokumentasi SPKN BPK, dan format kertas kerja walkthrough Lini 2.",
      primaryUrl: "/blog/prosedur-walkthrough-audit-icofr-bumn-lini-2",
      primaryLabel: "Baca Prosedur Walkthrough",
      secondaryUrl: "/layanan/icofr-bumn",
      secondaryLabel: "Pendampingan Lini 2"
    }
  },
  {
    id: "elc",
    term: "Entity-Level Controls",
    acronym: "ELC",
    category: "Klasifikasi Kontrol",
    regulationRef: "COSO 17 Principles & SK-5 BUMN",
    metaTitle: "ELC Adalah: Definisi Entity-Level Controls & 17 Prinsip COSO SK-5",
    metaDescription: "ELC (Entity-Level Controls) adalah pengendalian tingkat entitas di BUMN. Pahami 17 prinsip COSO, evaluasi tone at the top, dan contoh audit SK-5.",
    definition: "Aktivitas pengendalian internal yang memiliki pengaruh pervasif atau melingkupi organisasi secara keseluruhan, mencakup lingkungan pengendalian, proses penilaian risiko korporat, kode etik, dan aktivitas pengawasan oleh Dewan Komisaris dan Komite Audit.",
    keyTakeaway: "ELC membentuk fondasi utama. Kelemahan pada tingkat ELC berpotensi menggagalkan efektivitas kontrol transaksional di tingkat operasional.",
    directAnswer: "Entity-Level Controls (ELC) adalah pengendalian tingkat entitas yang bersifat pervasif berbasis 17 Prinsip COSO dan mandat SK-5 BUMN, mencakup tone at the top, kode etik, penilaian risiko korporat, dan pengawasan Komite Audit guna memastikan integritas tata kelola.",
    comparisonTable: {
      title: "Diferensiasi Entity-Level Controls (ELC) vs Transaction-Level Controls (TLC)",
      headers: ["Aspek Pembanding", "Entity-Level Controls (ELC)", "Transaction-Level Controls (TLC)"],
      rows: [
        {
          aspect: "Cakupan Pengaruh",
          primaryValue: "Pervasif, memayungi seluruh unit bisnis, direktorat, dan anak perusahaan BUMN.",
          secondaryValue: "Spesifik pada siklus transaksi tertentu (seperti siklus pendapatan, kas, pengadaan aset)."
        },
        {
          aspect: "Elemen Kerangka Kerja COSO",
          primaryValue: "Dominan pada Control Environment, Risk Assessment, Information, dan Monitoring.",
          secondaryValue: "Berfokus pada Control Activities (pemisahan tugas, otorisasi berjenjang, verifikasi faktur)."
        },
        {
          aspect: "Dampak Kelemahan",
          primaryValue: "Dapat merusak keandalan seluruh kontrol operasional di bawahnya secara sistemik.",
          secondaryValue: "Berpotensi menimbulkan salah saji terlokalisir pada akun laporan keuangan tertentu."
        }
      ]
    },
    faqList: [
      {
        question: "Mengapa ELC wajib dievaluasi terlebih dahulu sebelum pengujian transaksi?",
        answer: "Karena ELC mencerminkan komitmen tata kelola pimpinan (tone at the top). Jika lingkungan pengendalian di tingkat entitas rapuh, pengujian kontrol pada tingkat transaksi tidak akan memberikan keyakinan memadai."
      },
      {
        question: "Siapa pihak yang bertanggung jawab atas efektivitas ELC di BUMN?",
        answer: "Direksi BUMN bertanggung jawab langsung atas rancangan dan operasional ELC, dengan fungsi pengawasan independen dijalankan oleh Dewan Komisaris dan Komite Audit."
      }
    ],
    practicalExample: "Penandatanganan pakta integritas dan komitmen anti benturan kepentingan oleh seluruh jajaran Direksi dan Dewan Komisaris BUMN.",
    relatedTermIds: ["icofr", "tlc", "defisiensi-material"],
    relatedServiceUrl: "/layanan/enterprise-grc",
    relatedServiceLabel: "Evaluasi Maturitas ELC",
    commercialBridge: {
      title: "Evaluasi Komprehensif ELC: Penguatan Tone at the Top & Kesiapan Audit SK-5",
      description: "Identifikasi celah pengendalian tingkat entitas, evaluasi 17 prinsip COSO, dan perkuat tone at the top untuk mencegah temuan kelemahan material asersi Direksi BUMN.",
      primaryUrl: "/layanan/icofr-bumn",
      primaryLabel: "Konsultasi Kesiapan ELC BUMN",
      secondaryUrl: "/platform/grc-integra",
      secondaryLabel: "Jelajahi Platform GRC Integra"
    }
  },
  {
    id: "tlc",
    term: "Transaction-Level Controls",
    acronym: "TLC",
    category: "Klasifikasi Kontrol",
    regulationRef: "COSO Control Activities & SK-5 BUMN",
    definition: "Aktivitas pengendalian yang diterapkan pada proses bisnis spesifik (seperti siklus pendapatan, pengadaan barang dan jasa, penggajian, dan aset tetap) untuk memitigasi risiko salah saji pada asersi akun keuangan tertentu.",
    keyTakeaway: "TLC mencakup kontrol preventif (seperti otorisasi dual approval) dan kontrol detektif (seperti rekonsiliasi bulanan).",
    practicalExample: "Pemeriksaan otomatis three-way matching pada sistem procurement antara Purchase Order, Goods Receipt, dan Vendor Invoice.",
    relatedTermIds: ["elc", "itgc", "tod"],
    relatedServiceUrl: "/layanan/icofr-bumn",
    relatedServiceLabel: "Penyusunan RCM TLC"
  },
  {
    id: "itgc",
    term: "Information Technology General Controls",
    acronym: "ITGC",
    category: "Klasifikasi Kontrol",
    regulationRef: "SK-5/DKU.MBU/11/2024, POJK No. 11/POJK.03/2022 & COBIT",
    metaTitle: "ITGC Adalah: Pengertian, 3 Domain & Contoh Audit TI (SK-5 BUMN)",
    metaDescription: "Apa itu ITGC? IT General Controls adalah pengendalian umum TI (Akses Logis, Change Management, Operasi TI). Lihat tabel 3 domain, contoh uji TOE, & checklist SK-5.",
    definition: "Kebijakan, prosedur, dan kontrol teknis yang diterapkan pada infrastruktur teknologi informasi, sistem operasi, basis data, dan aplikasi keuangan untuk menjamin integritas data, kelangsungan operasional, dan keamanan pemrosesan laporan keuangan.",
    directAnswer: "ITGC adalah pengendalian umum teknologi informasi yang mengamankan fondasi infrastruktur, sistem operasi, basis data, dan jaringan pendukung aplikasi finansial di lingkungan BUMN sesuai mandat SK-5/DKU.MBU/11/2024, POJK 11/POJK.03/2022, dan COBIT guna memastikan data laporan keuangan tidak dimanipulasi tanpa otorisasi.",
    keyTakeaway: "ITGC menopang seluruh keandalan kontrol aplikasi (ITAC). Tiga domain inti ITGC wajib diuji efektivitasnya: Manajemen Akses Logis (IAM/SoD), Manajemen Perubahan Program (Change Management), dan Operasi TI (Backup & Job Scheduling). Jika ITGC gagal, pengujian ITAC tidak dapat mengandalkan metode Test of One.",
    comparisonTable: {
      title: "3 Domain Inti Pengendalian Umum TI (ITGC) Sesuai Standar SK-5 & COBIT",
      headers: ["Domain ITGC", "Fokus Pengendalian & Mitigasi Risiko", "Contoh Prosedur Pengujian Audit (TOE)"],
      rows: [
        {
          aspect: "Manajemen Akses Logis (IAM & SoD)",
          primaryValue: "Pencegahan akses tanpa otorisasi pada server, basis data, dan modul finansial ERP; penegakan matriks Segregation of Duties serta pengelolaan privileged account (administrator).",
          secondaryValue: "Uji pencabutan akun pengguna non-aktif dalam waktu maksimal 1x24 jam, reviu berkala hak akses superuser, dan analisis ketiadaan konflik peran sensitif pada ERP."
        },
        {
          aspect: "Manajemen Perubahan (Change Management)",
          primaryValue: "Pengendalian siklus modifikasi perangkat lunak, patch sistem, dan konfigurasi database mulai dari pengajuan tiket perbaikan, pengujian di staging/UAT, hingga rilis ke sistem produksi.",
          secondaryValue: "Uji dokumentasi persetujuan perubahan program (RFC), pemisahan hak akses developer agar tidak memiliki izin rilis langsung ke production, dan audit trail deployment."
        },
        {
          aspect: "Operasi TI & Backup (IT Operations)",
          primaryValue: "Penjaminan kelangsungan layanan sistem pelaporan keuangan, keandalan eksekusi batch job terjadwal, dan ketersediaan cadangan data finansial yang dapat dipulihkan sewaktu-waktu.",
          secondaryValue: "Uji log pemantauan kegagalan batch job akhir hari (EOD), reviu bukti uji coba restorasi data backup secara berkala, dan verifikasi prosedur penanganan insiden sistem."
        }
      ]
    },
    faqList: [
      {
        question: "Apa itu ITGC dan mengapa wajib diterapkan di BUMN?",
        answer: "ITGC (Information Technology General Controls) adalah kerangka kontrol umum TI yang wajib diimplementasikan BUMN berdasarkan SK-5/DKU.MBU/11/2024 dan regulasi POJK 11/2022 guna memastikan infrastruktur, database, dan aplikasi akuntansi terlindungi dari celah manipulasi data sebelum asersi Direksi diterbitkan."
      },
      {
        question: "Apa saja 3 domain utama dalam pengujian ITGC audit BUMN?",
        answer: "Tiga domain utama ITGC meliputi: (1) Manajemen Akses Logis (IAM dan pemisahan tugas SoD), (2) Manajemen Perubahan Sistem dan Program (Change Management), serta (3) Operasi TI (pemantauan batch job, prosedur backup, dan Disaster Recovery)."
      },
      {
        question: "Bagaimana hubungan antara efektivitas ITGC dengan pengujian ITAC?",
        answer: "ITGC bertindak sebagai fondasi payung bagi ITAC. Apabila pengujian ITGC terbukti efektif, auditor eksternal dan Lini 2 diperbolehkan menguji kontrol otomatis aplikasi (ITAC) menggunakan metode Test of One (cukup 1 sampel transaksi). Sebaliknya, jika ITGC dinilai defisien, efektivitas seluruh kontrol otomatis gugur dan pengujian substantif manual wajib diperluas."
      }
    ],
    practicalExample: "Pencabutan hak akses login ke basis data akuntansi maksimal 1x24 jam setelah status karyawan dinyatakan berhenti atau mutasi.",
    relatedTermIds: ["itac", "sod", "tlc", "tod", "toe"],
    relatedServiceUrl: "/layanan/itgc-audit-readiness",
    relatedServiceLabel: "Audit Kesiapan ITGC",
    commercialBridge: {
      title: "Otomasi Pengujian ITGC & Mitigasi Defisiensi Kontrol Sistem Finansial",
      description: "Otomatiskan pengumpulan bukti audit kontrol IT, evaluasi hak akses logis, deteksi konflik matriks SoD ERP, dan lacak tindak lanjut defisiensi sistemik di platform GRC Integra.",
      primaryUrl: "/platform/grc-integra",
      primaryLabel: "Pelajari Platform GRC Integra",
      secondaryUrl: "/layanan/icofr-bumn",
      secondaryLabel: "Konsultasi Implementasi ICOFR & ITGC"
    }
  },
  {
    id: "defisiensi-kontrol",
    term: "Defisiensi Kontrol",
    acronym: "Control Deficiency",
    category: "Evaluasi Defisiensi",
    regulationRef: "SK-5/DKU.MBU/11/2024 Bab V Evaluasi Defisiensi",
    metaTitle: "Control Deficiency Adalah: Definisi, Jenis & Evaluasi SK-5 BUMN",
    metaDescription: "Pengertian control deficiency (defisiensi kontrol) dalam audit ICOFR BUMN sesuai Bab V SK-5: perbedaan defisiensi desain vs operasi dan tabel perbandingan SD vs MW.",
    definition: "Kondisi di mana rancangan atau pelaksanaan pengendalian tidak memungkinkan manajemen atau karyawan, dalam pelaksanaan fungsi normalnya, untuk mencegah atau mendeteksi salah saji pada laporan keuangan secara tepat waktu.",
    keyTakeaway: "Tingkat defisiensi paling ringan yang dapat diatasi melalui perbaikan operasional internal tanpa kewajiban modifikasi asersi publik.",
    directAnswer: "Control deficiency adalah kelemahan pada rancangan atau operasi pengendalian yang gagal mencegah atau mendeteksi salah saji keuangan secara tepat waktu, tetapi tingkat keparahannya belum mencapai defisiensi signifikan maupun kelemahan material.",
    comparisonTable: {
      title: "Matriks Tingkatan Defisiensi Pengendalian Internal ICOFR BUMN",
      headers: ["Parameter Klasifikasi", "Defisiensi Kontrol (Control Deficiency)", "Defisiensi Signifikan (Significant Deficiency)", "Kelemahan Material (Material Weakness)"],
      rows: [
        {
          aspect: "Tingkat Keparahan",
          primaryValue: "Rendah: tidak berpotensi menimbulkan salah saji material laporan keuangan.",
          secondaryValue: "Menengah: patut mendapat perhatian pihak yang bertanggung jawab atas tata kelola.",
          tertiaryValue: "Kritis: terdapat kemungkinan beralasan salah saji material tidak dicegah/dideteksi."
        },
        {
          aspect: "Pihak yang Dilaporkan",
          primaryValue: "Cukup dilaporkan kepada Manajemen Operasional dan Tim Lini 2 ICOFR.",
          secondaryValue: "Wajib dilaporkan kepada Direksi, Komite Audit, dan Dewan Komisaris BUMN.",
          tertiaryValue: "Wajib dilaporkan dalam Asersi Manajemen Tahunan dan diungkapkan ke Kementerian BUMN."
        },
        {
          aspect: "Dampak Opini Auditor",
          primaryValue: "Tidak memengaruhi opini wajar tanpa pengecualian (WTP).",
          secondaryValue: "Menjadi perhatian dalam Management Letter auditor eksternal (KAP/BPK).",
          tertiaryValue: "Berisiko memodifikasi opini audit efektivitas pengendalian internal pelaporan keuangan."
        }
      ]
    },
    faqList: [
      {
        question: "Apa perbedaan antara defisiensi desain dan defisiensi operasi?",
        answer: "Defisiensi desain terjadi jika kontrol yang diperlukan tidak dirancang dengan benar untuk memenuhi tujuan pengendalian, sedangkan defisiensi operasi terjadi jika kontrol yang dirancang dengan baik tidak dijalankan sebagaimana mestinya atau oleh personel yang tidak memiliki otorisasi."
      },
      {
        question: "Bagaimana mekanisme perbaikan defisiensi kontrol di BUMN?",
        answer: "Perbaikan dilakukan melalui Corrective Action Plan (CAP) yang divalidasi Lini 2 dan SPI, mencakup pembaruan SOP, penataan hak akses ERP, atau pelatihan ulang personel pelaksana kontrol."
      }
    ],
    practicalExample: "Keterlambatan verifikasi rekonsiliasi aset tetap selama 2 hari dari tanggal cutoff yang tidak berdampak pada saldo material neraca.",
    relatedTermIds: ["defisiensi-signifikan", "defisiensi-material", "tod"],
    relatedServiceUrl: "/layanan/icofr-bumn",
    relatedServiceLabel: "Konsultasi Remediasi Defisiensi",
    commercialBridge: {
      title: "Klasifikasi dan Mitigasi Defisiensi Kontrol BUMN",
      description: "DSI mendampingi BUMN dalam memetakan temuan audit, mengevaluasi signifikansi defisiensi, dan memformulasikan rencana perbaikan sebelum asersi Direksi.",
      primaryUrl: "/temuan-audit-icofr",
      primaryLabel: "Katalog Temuan Audit & CAP",
      secondaryUrl: "/layanan/icofr-bumn",
      secondaryLabel: "Konsultansi Remediasi ICOFR"
    }
  },
  {
    id: "defisiensi-signifikan",
    term: "Defisiensi Signifikan",
    acronym: "Significant Deficiency",
    category: "Evaluasi Defisiensi",
    regulationRef: "SK-5/DKU.MBU/11/2024 Bab V Evaluasi Defisiensi",
    metaTitle: "Defisiensi Signifikan (SD) vs Material Weakness: Panduan SK-5 BUMN",
    metaDescription: "Pahami kriteria defisiensi signifikan dalam audit ICOFR BUMN sesuai Bab V SK-5: contoh temuan TI, batas pelaporan ke Komite Audit, dan format Corrective Action Plan.",
    definition: "Suatu defisiensi, atau kombinasi dari beberapa defisiensi dalam pengendalian internal atas pelaporan keuangan, yang tingkat keparahannya lebih rendah daripada kelemahan material, namun cukup penting untuk diperhatikan oleh pihak yang bertanggung jawab atas tata kelola (Komite Audit).",
    keyTakeaway: "Wajib dilaporkan kepada Direksi dan Komite Audit untuk segera diformulasikan Corrective Action Plan (CAP).",
    practicalExample: "Tidak dilakukannya review berkala terhadap akun pengguna istimewa (privileged user) pada server database pelaporan keuangan.",
    relatedTermIds: ["defisiensi-kontrol", "defisiensi-material", "asersi-manajemen"],
    relatedServiceUrl: "/platform/grc-integra",
    relatedServiceLabel: "Pelacakan Temuan di GRC Integra"
  },
  {
    id: "defisiensi-material",
    term: "Kelemahan Material",
    acronym: "Material Weakness",
    category: "Evaluasi Defisiensi",
    regulationRef: "SK-5/DKU.MBU/11/2024 Bab V Evaluasi Defisiensi",
    metaTitle: "Kelemahan Material (Material Weakness): Dampak Asersi SK-5 BUMN",
    metaDescription: "Pengertian material weakness (kelemahan material) dalam audit ICOFR BUMN sesuai Bab V SK-5: contoh salah saji material, dampak opini Direksi, dan langkah remediasi.",
    definition: "Suatu defisiensi, atau kombinasi defisiensi pengendalian internal, sedemikian rupa sehingga terdapat kemungkinan yang wajar bahwa salah saji material pada laporan keuangan tahunan atau interim entitas tidak akan dapat dicegah atau dideteksi secara tepat waktu.",
    keyTakeaway: "Jika terdapat satu saja kelemahan material yang belum diremediasi pada tanggal pelaporan, Direksi tidak dapat menyatakan bahwa pengendalian internal efektif.",
    practicalExample: "Ketiadaan prosedur verifikasi pencadangan kerugian penurunan nilai piutang yang menyebabkan salah saji di atas batas materialitas perencanaan audit.",
    relatedTermIds: ["defisiensi-signifikan", "asersi-manajemen", "icofr"],
    relatedServiceUrl: "/layanan/icofr-bumn",
    relatedServiceLabel: "Pendampingan Asersi Manajemen"
  },
  {
    id: "asersi-manajemen",
    term: "Asersi Manajemen Pelaporan Keuangan",
    category: "Regulasi & Kerangka Kerja",
    regulationRef: "SK-5/DKU.MBU/11/2024 Lampiran Pernyataan Direksi",
    definition: "Pernyataan formal tertulis yang ditandatangani oleh Direktur Utama dan Direktur Keuangan yang menyatakan tanggung jawab manajemen atas perancangan, penerapan, dan penilaian efektivitas sistem pengendalian internal atas pelaporan keuangan.",
    keyTakeaway: "Surat pernyataan asersi dilampirkan dalam Laporan Tahunan BUMN dan menjadi obyek verifikasi audit oleh Kantor Akuntan Publik (KAP) serta BPK.",
    practicalExample: "Pernyataan eksplisit Direksi dalam Laporan Tahunan bahwa pengendalian internal entitas efektif berdasarkan evaluasi per 31 Desember tahun buku bersangkutan.",
    relatedTermIds: ["icofr", "defisiensi-material", "elc"],
    relatedServiceUrl: "/platform/grc-integra",
    relatedServiceLabel: "Penerbitan Asersi Ber-QR Code"
  },
  {
    id: "rcm",
    term: "Risk and Control Matrix",
    acronym: "RCM",
    category: "Metodologi Pengujian",
    regulationRef: "SK-5/DKU.MBU/11/2024 Tahap Dokumentasi Pengendalian",
    metaTitle: "RCM Adalah: Contoh & Template Risk Control Matrix SK-5 BUMN",
    metaDescription: "Risk and Control Matrix (RCM) untuk ICOFR BUMN: contoh baris siklus pengadaan, cara identifikasi kontrol Lini 1, pemetaan TOD/TOE, dan template siap pakai.",
    definition: "Matriks kerja yang memetakan setiap risiko signifikan atas asersi laporan keuangan dengan aktivitas pengendalian yang dirancang untuk memitigasinya, mencakup pemilik kontrol, frekuensi pelaksanaan, tipe kontrol (manual, otomatis, atau campuran), serta prosedur pengujian yang akan diterapkan.",
    keyTakeaway: "RCM adalah tulang punggung kertas kerja ICOFR: tanpa RCM yang lengkap dan disetujui Lini 2, pengujian TOD dan TOE tidak memiliki acuan yang dapat diaudit.",
    practicalExample: "Baris RCM untuk siklus pengadaan: risiko mark-up harga vendor dimitigasi kontrol verifikasi tiga penawaran dan persetujuan berjenjang sesuai batas kewenangan.",
    relatedTermIds: ["tod", "toe", "walkthrough-lini-2"],
    relatedServiceUrl: "/toolkit-regulasi",
    relatedServiceLabel: "Template RCM di Toolkit Regulasi",
    commercialBridge: {
      title: "Digitalisasi RCM BUMN Bebas Risiko Spreadsheet",
      description: "Tinggalkan pengelolaan RCM manual di Excel yang rentan korupsi formula. Kelola siklus RCM terintegrasi, TOD, dan TOE dalam satu platform terpusat.",
      primaryUrl: "/platform/grc-integra",
      primaryLabel: "Jelajahi Platform GRC Integra",
      secondaryUrl: "/toolkit-regulasi",
      secondaryLabel: "Unduh Template RCM Excel"
    }
  },
  {
    id: "scoping-materialitas",
    term: "Scoping dan Materialitas",
    category: "Metodologi Pengujian",
    regulationRef: "SK-5/DKU.MBU/11/2024 Tahap Perencanaan & Standar Audit Keuangan",
    definition: "Tahap awal siklus ICOFR untuk menentukan entitas, akun laporan keuangan, dan proses bisnis signifikan yang masuk dalam cakupan pengujian, berdasarkan ambang materialitas kuantitatif dan pertimbangan kualitatif seperti kompleksitas transaksi dan riwayat temuan audit.",
    keyTakeaway: "Scoping yang terlalu sempit meninggalkan risiko tidak teruji, sedangkan scoping yang terlalu luas memboroskan sumber daya pengujian.",
    practicalExample: "Akun kas dan piutang usaha holding ditetapkan signifikan karena nilainya melebihi 5 persen total aset dan memiliki riwayat selisih rekonsiliasi.",
    relatedTermIds: ["rcm", "elc", "icofr"],
    relatedServiceUrl: "/layanan/icofr-bumn",
    relatedServiceLabel: "Pendampingan Scoping ICOFR"
  },
  {
    id: "three-lines-model",
    term: "Three Lines Model",
    category: "Regulasi & Kerangka Kerja",
    regulationRef: "Model Tiga Lini IIA 2020 & SK-5/DKU.MBU/11/2024",
    metaTitle: "Three Lines Model: Peran Lini 1, 2, 3 BUMN (IIA 2020 & PMK 83)",
    metaDescription: "Tabel perbandingan lengkap peran Lini 1 (risk owner), Lini 2 (manajemen risiko), dan Lini 3 (SPI) sesuai Three Lines Model IIA 2020, SK-5 BUMN, dan PMK 83/2024.",
    definition: "Model tata kelola yang membagi peran menjadi Lini 1 (manajemen operasional pemilik risiko dan kontrol), Lini 2 (fungsi kepatuhan, manajemen risiko, dan pengendalian yang memvalidasi), serta Lini 3 (audit internal independen yang memberikan asurans).",
    keyTakeaway: "SK-5 menuntut pemisahan tegas peran Lini 1 dan Lini 2, termasuk walkthrough independen oleh Lini 2 sebelum pengujian efektivitas.",
    directAnswer: "Three Lines Model adalah kerangka tata kelola BUMN berbasis SK-5 dan COSO yang memisahkan akuntabilitas operasional (Lini 1), fungsi kepatuhan dan manajemen risiko (Lini 2), serta asurans audit internal independen (Lini 3) guna menjamin keandalan pelaporan keuangan.",
    comparisonTable: {
      title: "Matriks Akuntabilitas Three Lines Model di Lingkungan BUMN (SK-5)",
      headers: ["Aspek", "Lini 1: Operasional & Bisnis", "Lini 2: Manajemen Risiko & Kepatuhan", "Lini 3: Internal Audit (SPI)"],
      rows: [
        {
          aspect: "Peran Utama",
          primaryValue: "Eksekusi proses bisnis harian dan kepemilikan risiko/kontrol (control owner).",
          secondaryValue: "Fasilitasi, pengawasan, monitoring, dan pengujian independen (walkthrough/TOD/TOE).",
          tertiaryValue: "Asurans independen dan objektif kepada Direksi dan Dewan Komisaris/Komite Audit."
        },
        {
          aspect: "Tanggung Jawab ICOFR",
          primaryValue: "Menjalankan kontrol berkala dan menyusun dokumentasi bukti audit.",
          secondaryValue: "Menyusun RCM, metodologi pengujian, dan menguji efektivitas desain serta operasi kontrol.",
          tertiaryValue: "Mengevaluasi kecukupan seluruh kerangka ICOFR dan validitas asersi manajemen."
        },
        {
          aspect: "Garis Pelaporan",
          primaryValue: "Manajemen operasional dan Kepala Divisi / Unit Kerja.",
          secondaryValue: "Direktur Keuangan / Direktur Manajemen Risiko.",
          tertiaryValue: "Direktur Utama dan Komite Audit Dewan Komisaris."
        }
      ]
    },
    faqList: [
      {
        question: "Apa perbedaan mendasar peran Lini 1 dan Lini 2 dalam kepatuhan ICOFR BUMN?",
        answer: "Lini 1 adalah pemilik kontrol yang menjalankan mitigasi risiko dalam aktivitas harian, sedangkan Lini 2 bertindak sebagai pengawas independen yang merancang RCM, memfasilitasi penilaian risiko, dan menguji efektivitas kontrol sebelum audit."
      },
      {
        question: "Mengapa SPI di Lini 3 tidak boleh menyusun matriks RCM manajemen?",
        answer: "Untuk menjaga independensi dan objektivitas audit. Jika SPI merancang atau mengoperasikan kontrol, objektivitas SPI saat mengaudit efektivitas pengendalian tersebut akan terganggu (self-review threat)."
      },
      {
        question: "Bagaimana regulasi SK-5 BUMN mengatur kolaborasi ketiga lini?",
        answer: "SK-5 mewajibkan pembagian peran tanpa tumpang tindih: Lini 1 mendokumentasikan proses, Lini 2 memvalidasi lewat walkthrough dan pengujian efektivitas, serta Lini 3 memberikan asurans berkala atas integritas sistem pengendalian."
      }
    ],
    practicalExample: "Staf akuntansi (Lini 1) menjalankan rekonsiliasi, Manajer Kepatuhan (Lini 2) memvalidasi kertas kerja, dan SPI (Lini 3) mengaudit keduanya.",
    relatedTermIds: ["walkthrough-lini-2", "elc", "icofr"],
    relatedServiceUrl: "/blog/model-tiga-lini-terintegrasi-pmk-83-2024-bumn",
    relatedServiceLabel: "Model Tiga Lini PMK 83 Tahun 2024",
    commercialBridge: {
      title: "Harmonisasi Peran Tiga Lini: PMK 83/2024 & Kesiapan Audit SK-5",
      description: "Tegaskan batas akuntabilitas antara Lini 1 operasional, Lini 2 kepatuhan dan risiko, serta Lini 3 SPI agar kertas kerja walkthrough dan pengujian efektivitas terverifikasi tanpa friksi.",
      primaryUrl: "/blog/model-tiga-lini-terintegrasi-pmk-83-2024-bumn",
      primaryLabel: "Baca Panduan PMK 83 Tahun 2024",
      secondaryUrl: "/layanan/enterprise-grc",
      secondaryLabel: "Layanan Enterprise GRC BUMN"
    }
  },
  {
    id: "coso-framework",
    term: "COSO Internal Control Framework",
    acronym: "COSO",
    category: "Regulasi & Kerangka Kerja",
    regulationRef: "COSO 2013 & SK-5/DKU.MBU/11/2024",
    definition: "Kerangka kerja pengendalian internal yang diterbitkan Committee of Sponsoring Organizations of the Treadway Commission, terdiri dari 5 komponen (lingkungan pengendalian, penilaian risiko, aktivitas pengendalian, informasi dan komunikasi, pemantauan) dan 17 prinsip yang menjadi acuan SK-5 bagi BUMN.",
    keyTakeaway: "Seluruh evaluasi maturitas dan asersi ICOFR BUMN dirumuskan dalam bahasa 5 komponen dan 17 prinsip COSO.",
    practicalExample: "Checklist ELC menilai 17 prinsip COSO untuk menyimpulkan apakah fondasi pengendalian tingkat entitas memadai.",
    relatedTermIds: ["elc", "tlc", "icofr"],
    relatedServiceUrl: "/asesmen-maturitas",
    relatedServiceLabel: "Asesmen Maturitas COSO"
  },
  {
    id: "sod",
    term: "Segregation of Duties",
    acronym: "SoD",
    category: "Klasifikasi Kontrol",
    regulationRef: "SK-5/DKU.MBU/11/2024 Lampiran ITGC & POJK 11/2022",
    metaTitle: "Segregation of Duties (SoD) BUMN: Pengertian, Matriks Konflik ERP & Audit",
    metaDescription: "Apa itu Segregation of Duties (SoD)? Pelajari matriks pemisahan tugas, pencegahan konflik kewenangan pada ERP SAP/Oracle, dan pemenuhan audit ITGC BUMN.",
    definition: "Prinsip pemisahan tugas yang memastikan tidak ada satu individu pun yang mengendalikan seluruh tahapan transaksi kritis (otorisasi, pencatatan, dan kustodi aset), sehingga kecurangan memerlukan kolusi dan lebih mudah terdeteksi.",
    directAnswer: "Segregation of Duties (SoD) adalah prinsip pengendalian internal yang memisahkan wewenang otorisasi, pencatatan, dan penyimpanan aset keuangan agar tidak terkonsentrasi pada satu personil atau role ERP.",
    keyTakeaway: "Konflik SoD pada ERP dan core banking adalah temuan ITGC paling umum dan hampir selalu diklasifikasikan sebagai defisiensi signifikan.",
    practicalExample: "Pengguna yang dapat membuat purchase order tidak boleh sekaligus menyetujui pembayaran atas order tersebut di sistem ERP.",
    relatedTermIds: ["itgc", "tlc", "defisiensi-signifikan"],
    relatedServiceUrl: "/layanan/itgc-audit-readiness",
    relatedServiceLabel: "Audit SoD & ITGC",
    commercialBridge: {
      title: "Solusi Otomasi Matriks SoD & Audit Readiness",
      description: "Pencegahan konflik kewenangan pada ERP SAP/Oracle BUMN dengan analisis otomatis aturan pemisahan tugas dan audit readiness Lini 2.",
      primaryUrl: "/blog/panduan-segregation-of-duties-sod-bumn-matriks-konflik-erp",
      primaryLabel: "Baca Panduan Matriks SoD",
      secondaryUrl: "/platform/grc-integra",
      secondaryLabel: "Fitur SoD GRC Integra"
    }
  },
  {
    id: "compensating-control",
    term: "Compensating Control",
    acronym: "Kontrol Kompensasi",
    category: "Klasifikasi Kontrol",
    regulationRef: "SK-5/DKU.MBU/11/2024 Bab Evaluasi Defisiensi & COSO Framework",
    metaTitle: "Compensating Control Adalah: Pengertian, Syarat & Contoh SK-5",
    metaDescription: "Compensating control (kontrol kompensasi) adalah pengendalian pengganti saat kontrol utama absen. Cek tabel perbandingan, syarat uji TOE, & contoh audit BUMN.",
    definition: "Aktivitas pengendalian pengganti yang dirancang untuk memitigasi risiko ketika kontrol utama tidak dapat diterapkan secara ideal, misalnya karena keterbatasan sistem atau struktur organisasi yang kecil, sepanjang efektivitasnya dapat dibuktikan melalui pengujian.",
    keyTakeaway: "Kontrol kompensasi harus didokumentasikan dan diuji seperti kontrol utama; ia bukan alasan untuk membiarkan defisiensi desain.",
    directAnswer: "Compensating control adalah kontrol pengganti yang dirancang untuk memitigasi risiko keuangan saat kontrol utama tidak dapat dijalankan optimal, dengan syarat wajib teruji efektif sesuai standar SK-5/DKU.MBU/11/2024 dan kerangka COSO.",
    comparisonTable: {
      title: "Komparasi Kontrol Utama vs Kontrol Kompensasi (SK-5 BUMN)",
      headers: ["Dimensi Evaluasi", "Kontrol Utama (Key Control)", "Kontrol Kompensasi (Compensating Control)"],
      rows: [
        {
          aspect: "Tujuan Pengendalian",
          primaryValue: "Mencegah atau mendeteksi risiko secara langsung pada lini transaksi utama.",
          secondaryValue: "Memitigasi celah risiko akibat kontrol utama absen atau tidak dapat diterapkan."
        },
        {
          aspect: "Pemicu Penerapan",
          primaryValue: "Rancangan proses bisnis ideal sesuai RACI dan SOD standar.",
          secondaryValue: "Keterbatasan ukuran tim (SDM terbatas) atau limitasi arsitektur sistem ERP."
        },
        {
          aspect: "Kewajiban Pengujian (TOE)",
          primaryValue: "Wajib diuji efektivitas operasinya dengan ukuran sampel normatif Tabel 22.",
          secondaryValue: "Wajib diuji dengan kedalaman setara guna membuktikan mitigasi risiko berjalan."
        },
        {
          aspect: "Dampak terhadap Asersi",
          primaryValue: "Jika gagal, memicu evaluasi defisiensi kontrol secara berjenjang.",
          secondaryValue: "Jika efektif, mencegah peningkatan defisiensi menjadi Defisiensi Signifikan."
        }
      ]
    },
    faqList: [
      {
        question: "Kapan BUMN diperbolehkan menggunakan compensating control?",
        answer: "BUMN diperkenankan memakai compensating control ketika kontrol utama terhalang kendala struktural (seperti keterbatasan pemisahan tugas di unit kerja perintis) asalkan kontrol kompensasi tersebut memiliki presisi memadai dan terbukti efektif saat diuji Lini 2 atau KAP."
      },
      {
        question: "Apakah compensating control menghapus status temuan audit?",
        answer: "Tidak secara otomatis menghapus catatan observasi, tetapi keberadaan kontrol kompensasi yang efektif dapat menurunkan derajat keparahan temuan dari Material Weakness atau Significant Deficiency menjadi sebatas Control Deficiency operasional."
      }
    ],
    practicalExample: "Review bulanan independen atas seluruh jurnal manual oleh Kepala Akuntansi sebagai kompensasi atas ketiadaan pemisahan tugas pada staf yang sedikit.",
    relatedTermIds: ["key-control", "defisiensi-kontrol", "remediasi-kontrol"],
    relatedServiceUrl: "/temuan-audit-icofr",
    relatedServiceLabel: "Katalog Temuan & CAP",
    commercialBridge: {
      title: "Otomasi Kontrol Kompensasi & Mitigasi Konflik Matriks SoD",
      description: "Petakan kontrol kompensasi terverifikasi, mitigasi risiko ketiadaan pemisahan tugas pada ERP, dan kelola dokumen pembuktian audit TOE secara terpusat di platform GRC Integra.",
      primaryUrl: "/platform/grc-integra",
      primaryLabel: "Kelola Kontrol di GRC Integra",
      secondaryUrl: "/layanan/icofr-bumn",
      secondaryLabel: "Konsultasi Pendampingan Kontrol"
    }
  },
  {
    id: "key-control",
    term: "Key Control",
    acronym: "Kontrol Kunci",
    category: "Klasifikasi Kontrol",
    regulationRef: "SK-5/DKU.MBU/11/2024 Tahap Identifikasi Kontrol",
    definition: "Aktivitas pengendalian yang secara utama diandalkan untuk mencegah atau mendeteksi salah saji material pada suatu asersi, sehingga menjadi fokus wajib pengujian TOD dan TOE serta penentu kesimpulan efektivitas pengendalian.",
    keyTakeaway: "Salah mengidentifikasi key control berarti menguji kontrol yang salah: hasil TOE menjadi tidak relevan bagi asersi manajemen.",
    practicalExample: "Rekonsiliasi bank bulanan yang ditandatangani Lini 2 ditetapkan sebagai key control atas asersi keberadaan dan kelengkapan akun kas.",
    relatedTermIds: ["rcm", "tod", "toe"],
    relatedServiceUrl: "/toolkit-regulasi",
    relatedServiceLabel: "Identifikasi Key Control di RCM",
    commercialBridge: {
      title: "Rasionalisasi dan Otomasi Kontrol Kunci BUMN",
      description: "Kurangi beban audit berlebih dengan merasionalisasi daftar kontrol menjadi key controls yang berfokus langsung pada asersi laporan keuangan signifikan.",
      primaryUrl: "/platform/grc-integra",
      primaryLabel: "Otomasi Kontrol di GRC Integra",
      secondaryUrl: "/layanan/icofr-bumn",
      secondaryLabel: "Konsultansi RCM & Scoping"
    }
  },
  {
    id: "remediasi-kontrol",
    term: "Remediasi Pengendalian",
    acronym: "Remediation",
    category: "Evaluasi Defisiensi",
    regulationRef: "SK-5/DKU.MBU/11/2024 Bab Tindak Lanjut & CAP",
    metaTitle: "Remediation Artinya: Pengertian, Langkah Remediasi & CAP SK-5",
    metaDescription: "Remediation (remediasi) dalam audit adalah proses perbaikan defisiensi kontrol. Pahami langkah Corrective Action Plan (CAP), contoh kasus, & syarat uji ulang SK-5.",
    definition: "Rangkaian tindakan perbaikan terstruktur (Corrective Action Plan) untuk menutup defisiensi pengendalian yang ditemukan, mencakup analisis akar masalah, perbaikan desain kontrol, pengujian ulang efektivitas, dan pemantauan keberlanjutan hingga defisiensi dinyatakan tuntas.",
    keyTakeaway: "Defisiensi dinyatakan tuntas hanya setelah kontrol perbaikan diuji efektif selama periode yang memadai, bukan hanya setelah dokumen diperbaiki.",
    practicalExample: "CAP atas temuan SoD: pencabutan akses ganda, redesain matriks peran ERP, lalu pengujian ulang sampel transaksi selama satu kuartal.",
    relatedTermIds: ["defisiensi-signifikan", "defisiensi-material", "compensating-control"],
    relatedServiceUrl: "/temuan-audit-icofr",
    relatedServiceLabel: "Panduan CAP per Tipologi Temuan",
    commercialBridge: {
      title: "Monitoring Real-Time Tindak Lanjut CAP",
      description: "Pantau status penyelesaian temuan audit dan remedi kontrol secara akuntabel dengan dashboard analitik sebelum tenggat asersi tahunan BUMN.",
      primaryUrl: "/temuan-audit-icofr",
      primaryLabel: "Lihat Katalog Temuan & CAP",
      secondaryUrl: "/platform/grc-integra",
      secondaryLabel: "Demo Pelacakan Temuan GRC"
    }
  },
  {
    id: "kak",
    term: "Kerangka Acuan Kerja",
    acronym: "KAK",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "Perpres 16/2018 jo. 12/2021 & Pedoman Pengadaan BUMN",
    definition: "Dokumen perencanaan pengadaan yang memuat latar belakang kebutuhan, maksud dan tujuan pekerjaan, ruang lingkup kegiatan, keluaran (deliverables) yang diharapkan, jangka waktu pelaksanaan, pagu anggaran berbasis HPS, kualifikasi penyedia dan tenaga ahli, serta kriteria evaluasi penawaran. Dalam pengadaan pendampingan ICOFR dan software GRC BUMN, KAK menjadi instrumen utama Panitia Pengadaan dan Pejabat Pembuat Komitmen untuk memastikan penawaran yang masuk sebanding dan dapat dievaluasi secara objektif. KAK yang baik merumuskan ruang lingkup berbasis tahapan SK-5 (scoping, RCM, walkthrough Lini 2, pengujian TOD/TOE Tabel 22, asersi Direksi), mensyaratkan sertifikasi tenaga ahli yang relevan (seperti CA, CIA, CISA, CRMA), menetapkan arsitektur data (on-premise atau private cloud sesuai UU PDP), serta mencantumkan SLA, ketentuan alih pengetahuan, dan denda keterlambatan secara eksplisit.",
    keyTakeaway: "KAK yang longgar menghasilkan penawaran yang tidak sebanding dan sengketa interpretasi saat eksekusi; KAK yang presisi adalah separuh keberhasilan pengadaan.",
    practicalExample: "KAK pengadaan konsultan ICOFR yang mencantumkan jumlah entitas anak dalam scoping, volume sampel TOE acuan Tabel 22, dan format keluaran RCM digital yang wajib diserahkan.",
    relatedTermIds: ["hps", "tor", "rcm"],
    relatedServiceUrl: "/blog/panduan-penyusunan-kak-tor-icofr-bumn-2025",
    relatedServiceLabel: "Template KAK dan TOR Konsultan ICOFR BUMN",
    commercialBridge: {
      title: "Template KAK & TOR Pengadaan Konsultan ICOFR BUMN 2026",
      description: "Gunakan struktur KAK dan TOR siap salin sesuai SK-5 beserta tabel bobot teknis 70/30 dan kriteria knockout.",
      primaryUrl: "/blog/panduan-penyusunan-kak-tor-icofr-bumn-2025",
      primaryLabel: "Baca Template KAK & TOR 2026",
      secondaryUrl: "/panduan-kak-tor-icofr",
      secondaryLabel: "Lihat Ringkasan Draf KAK"
    }
  },
  {
    id: "hps",
    term: "Harga Perkiraan Sendiri",
    acronym: "HPS",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "Perpres 16/2018 jo. 12/2021 Pasal Estimasi Biaya",
    definition: "Perkiraan biaya pekerjaan yang disusun oleh Panitia Pengadaan atau PPK berdasarkan survei harga pasar, kontrak sejenis sebelumnya, dan analisis komponen biaya (tenaga ahli per orang-bulan, lisensi perangkat lunak, perjalanan dinas, serta overhead dan margin wajar). HPS berfungsi sebagai pagu: penawaran yang melampaui HPS dinyatakan gugur, sedangkan HPS yang ditetapkan terlalu rendah berisiko gagal lelang karena tidak ada penyedia yang mampu memenuhi spesifikasi. Untuk jasa konsultan ICOFR, komponen HPS lazimnya meliputi tim inti (team leader, auditor senior/junior), durasi penugasan per tahapan SK-5, biaya lisensi atau langganan platform GRC bila dibundel, serta biaya penjaminan mutu independen. Penyusunan HPS wajib didokumentasikan sebagai bukti akuntabilitas dan dapat diaudit oleh SPI maupun auditor eksternal.",
    keyTakeaway: "HPS adalah dokumen pertanggungjawaban metodologi estimasi yang harus bertahan saat diaudit, jauh melampaui angka pagu anggaran semata.",
    practicalExample: "HPS jasa pendampingan ICOFR satu tahun buku yang dihitung dari 3 orang-bulan team leader, 8 orang-bulan auditor, dan lisensi GRC untuk 50 pengguna.",
    relatedTermIds: ["kak", "tor", "kap"],
    relatedServiceUrl: "/blog/panduan-hps-pengadaan-icofr-bumn",
    relatedServiceLabel: "Panduan Menyusun HPS Pengadaan ICOFR",
    commercialBridge: {
      title: "Simulasi & Tabel Kerja HPS Pengadaan ICOFR BUMN 2026",
      description: "Susun estimasi HPS berbasis komponen orang-bulan tenaga ahli dan lisensi platform GRC dalam Rupiah (IDR) agar terhindar dari gagal lelang.",
      primaryUrl: "/blog/panduan-hps-pengadaan-icofr-bumn",
      primaryLabel: "Baca Panduan HPS 2026",
      secondaryUrl: "/asesmen-maturitas",
      secondaryLabel: "Ukur Kesiapan ICOFR"
    }
  },
  {
    id: "tor",
    term: "Terms of Reference",
    acronym: "TOR",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "Praktik Pengadaan Jasa Konsultan & Perpres 16/2018",
    definition: "Dokumen acuan penugasan jasa konsultan yang setara fungsi dengan KAK, lazim dipakai untuk pengadaan jasa konsultansi: memuat latar belakang, tujuan, ruang lingkup layanan, metodologi yang diharapkan, profil dan personil kunci beserta CV, jadwal pelaporan (inception, interim, final report), serta kriteria penilaian teknis dan biaya. Dalam konteks BUMN, TOR kerap dipakai bergantian dengan KAK untuk paket pendampingan implementasi ICOFR, maturity assessment COSO, maupun audit ITGC. TOR yang berkualitas menuntut penyedia menjelaskan pendekatan kerja per tahapan (misalnya pelaksanaan strategi sampling TOE Tabel 22 dan rencana walkthrough Lini 2), sehingga panitia dapat menilai kompetensi substantif di samping kelengkapan administratif. TOR juga menjadi lampiran kontrak yang mengikat sehingga deviasi pelaksanaan dapat diklaim sebagai wanprestasi.",
    keyTakeaway: "TOR adalah kontrak mini sebelum kontrak: semakin rinci metodologi yang dituntut, semakin kecil ruang sengketa saat pelaksanaan.",
    practicalExample: "TOR maturity assessment yang mewajibkan kuesioner berbasis 17 prinsip COSO, wawancara Lini 1 sampai Direksi, dan laporan benchmarking antar anak holding.",
    relatedTermIds: ["kak", "hps", "spi"],
    relatedServiceUrl: "/blog/panduan-penyusunan-kak-tor-icofr-bumn-2025",
    relatedServiceLabel: "Panduan Menyusun TOR Pengadaan ICOFR BUMN",
    commercialBridge: {
      title: "Klausul TOR & Evaluasi Teknis Pengadaan ICOFR BUMN",
      description: "Pelajari format Terms of Reference dua halaman siap salin beserta milestone pembayaran per tahapan SK-5.",
      primaryUrl: "/blog/panduan-penyusunan-kak-tor-icofr-bumn-2025",
      primaryLabel: "Baca Panduan KAK & TOR 2026",
      secondaryUrl: "/panduan-kak-tor-icofr",
      secondaryLabel: "Lihat Ringkasan Klausul TOR"
    }
  },
  {
    id: "spi",
    term: "Satuan Pengawasan Intern",
    acronym: "SPI",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "PER-2/MBU/03/2023 & Model Tiga Lini IIA",
    metaTitle: "SPI BUMN: Peran Lini 3, Independensi & Audit ICOFR (SK-5)",
    metaDescription: "Tugas dan batas independensi Satuan Pengawasan Intern (SPI) BUMN sesuai PER-2/MBU/03/2023 dan SK-5: peran uji TOE, reviu HPS tender, dan pelaporan Komite Audit.",
    definition: "Unit kerja independen di BUMN yang menjalankan fungsi audit internal (Lini 3): menyusun rencana audit tahunan berbasis risiko, menguji kecukupan dan efektivitas tata kelola, manajemen risiko, dan pengendalian internal, lalu melaporkan hasilnya langsung kepada Direktur Utama dengan tembusan kepada Dewan Komisaris dan Komite Audit. Dalam siklus ICOFR berbasis SK-5, SPI berperan ganda: sebagai pelaksana atau penguji independen atas efektivitas pengendalian sebelum asersi Direksi, sekaligus sebagai mitra Panitia Pengadaan dalam mereviu kewajaran HPS dan proses tender agar terhindar dari temuan BPK. Kualitas SPI diukur dari independensi organisasinya, kompetensi auditor (diutamakan bersertifikat CIA, CISA, atau CICA), serta tindak lanjut temuan yang terdokumentasi dalam sistem pemantauan. Penguatan kapabilitas SPI kerap menjadi rekomendasi utama Corrective Action Plan atas temuan defisiensi pemantauan.",
    keyTakeaway: "SPI yang kuat adalah benteng terakhir sebelum temuan menjadi opini audit atau sanksi regulator.",
    practicalExample: "SPI holding yang melakukan pengujian TOE independen atas 40 sampel kontrol harian sebelum KAP memulai audit akhir tahun.",
    relatedTermIds: ["three-lines-model", "toe", "kap"],
    relatedServiceUrl: "/layanan/enterprise-grc",
    relatedServiceLabel: "Penguatan Kapabilitas SPI",
    commercialBridge: {
      title: "Peran Strategis SPI & Toolkit Kepatuhan BUMN",
      description: "Pelajari batas peran independensi SPI dalam Model Tiga Lini dan akses toolkit panduan reviu HPS KAK audit pengadaan.",
      primaryUrl: "/blog/peran-spi-bumn-pengendalian-internal-icofr-tiga-lini",
      primaryLabel: "Baca Peran SPI BUMN",
      secondaryUrl: "/toolkit-regulasi",
      secondaryLabel: "Download Toolkit Regulasi"
    }
  },
  {
    id: "kap",
    term: "Kantor Akuntan Publik",
    acronym: "KAP",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "UU 5/2011 tentang Akuntan Publik & SPAP",
    definition: "Firma jasa profesional berizin yang memberikan jasa asurans (audit atas laporan keuangan), reviu, dan jasa terkait lainnya sesuai Standar Profesional Akuntan Publik. Bagi BUMN, KAP ditunjuk melalui mekanisme pengadaan untuk mengaudit laporan keuangan tahunan, menguji efektivitas pengendalian internal yang diasersikan Direksi, dan menerbitkan opini audit (WTP hingga disclaimer). Independensi KAP dijaga melalui rotasi wajib setelah masa penugasan tertentu, larangan pemberian jasa non-asurans yang menimbulkan benturan kepentingan, serta pengawasan mutu oleh Pusat Pembinaan Profesi Keuangan. Temuan KAP atas defisiensi signifikan dan kelemahan material menjadi dasar utama Corrective Action Plan dan sering dirujuk BPK dalam pemeriksaan lanjutan. Pemilihan KAP mensyaratkan pengalaman audit BUMN sejenis, kecukupan partner dan manajer, serta metodologi audit berbasis risiko yang terdokumentasi.",
    keyTakeaway: "KAP menentukan standar bukti audit yang harus disiapkan Lini 1 dan Lini 2 sepanjang tahun buku, di samping perannya sebagai penilai akhir tahun.",
    practicalExample: "KAP yang menerbitkan management letter berisi 12 defisiensi signifikan ITGC sehingga BUMN menyusun CAP sebelum audit tahun berikutnya.",
    relatedTermIds: ["wtp", "asersi-manajemen", "spi"],
    relatedServiceUrl: "/studi-kasus",
    relatedServiceLabel: "Studi Kasus Lolos Audit KAP"
  },
  {
    id: "wtp",
    term: "Wajar Tanpa Pengecualian",
    acronym: "WTP",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "SPAP SA 700 & Opini Pemeriksaan BPK",
    definition: "Opini audit tertinggi yang menyatakan bahwa laporan keuangan entitas menyajikan secara wajar dalam semua hal yang material sesuai kerangka pelaporan yang berlaku, tanpa pengecualian. Opini WTP atas laporan keuangan BUMN mensyaratkan tidak adanya salah saji material yang tidak dikoreksi dan tidak adanya kelemahan material pengendalian internal yang belum diremediasi pada tanggal pelaporan. Mempertahankan WTP dari tahun ke tahun menuntut disiplin siklus ICOFR penuh: scoping tepat, RCM mutakhir, pengujian TOD/TOE sesuai Tabel 22, remediasi tuntas, dan asersi Direksi yang didukung kertas kerja memadai. Kehilangan WTP berdampak reputasional serius: menurunkan kepercayaan Kementerian BUMN selaku pemegang saham, mempersulit pendanaan, dan memicu pemeriksaan khusus. Karena itu target WTP menjadi kompas seluruh program penguatan pengendalian internal BUMN.",
    keyTakeaway: "WTP adalah garis finis tahunan; ICOFR yang berjalan sepanjang tahun adalah lintasan larinya.",
    practicalExample: "Holding BUMN yang mempertahankan WTP lima tahun beruntun setelah mengeliminasi 42 defisiensi melalui siklus ICOFR terdisiplin.",
    relatedTermIds: ["kap", "defisiensi-material", "asersi-manajemen"],
    relatedServiceUrl: "/studi-kasus",
    relatedServiceLabel: "Benchmark BUMN Beropini WTP"
  },
  {
    id: "psak-71",
    term: "PSAK 71 Instrumen Keuangan",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "PSAK 71 (adopsi IFRS 9) & POJK Manajemen Risiko",
    definition: "Pernyataan Standar Akuntansi Keuangan tentang instrumen keuangan yang mengatur klasifikasi dan pengukuran aset/liabilitas keuangan, penurunan nilai berbasis expected credit loss (ECL), serta akuntansi lindung nilai. Bagi perbankan BUMN dan BPD, PSAK 71 berdampak langsung pada perhitungan CKPN (cadangan kerugian penurunan nilai) yang menjadi akun paling material dan paling disorot auditor. Implementasi PSAK 71 menuntut pengendalian kunci atas kualitas data portofolio kredit, validasi model ECL dan parameter (probability of default, loss given default), serta rekonsiliasi antara core banking dan general ledger. Kegagalan kontrol di area ini hampir pasti berujung pada salah saji material dan temuan KAP. Karena itu RCM sektor perbankan selalu menempatkan proses CKPN sebagai proses signifikan dengan key control berlapis dan pengujian TOE berfrekuensi tinggi.",
    keyTakeaway: "Di bank BUMN, ICOFR tanpa pengendalian PSAK 71 yang teruji sama dengan asersi tanpa bukti untuk akun terbesarnya.",
    practicalExample: "Key control validasi parameter ECL oleh Lini 2 sebelum batch CKPN bulanan dijalankan di core banking.",
    relatedTermIds: ["key-control", "rcm", "itgc"],
    relatedServiceUrl: "/sektor-bumn/perbankan",
    relatedServiceLabel: "ICOFR Perbankan & CKPN"
  },
  {
    id: "psak-72",
    term: "PSAK 72 Pendapatan dari Kontrak",
    category: "Pengadaan & Kualifikasi",
    regulationRef: "PSAK 72 (adopsi IFRS 15)",
    definition: "Pernyataan Standar Akuntansi Keuangan tentang pengakuan pendapatan dari kontrak dengan pelanggan melalui model lima langkah: identifikasi kontrak, identifikasi kewajiban pelaksanaan, penetapan harga transaksi, alokasi harga, dan pengakuan saat kewajiban dipenuhi. Bagi BUMN karya, konstruksi, dan infrastruktur, PSAK 72 mengatur pengakuan pendapatan berbasis persentase penyelesaian (progress toward completion) yang sangat sensitif terhadap estimasi total biaya penyelesaian (EAC) dan validasi progres fisik lapangan. Manipulasi atau kelalaian estimasi EAC adalah sumber klasik salah saji material dan temuan BPK di sektor ini. Pengendalian kuncinya meliputi verifikasi tiga pihak atas berita acara progres (Project Manager, Finance Lini 2, konsultan pengawas), reviu kuartalan atas EAC, dan cut-off pencatatan yang disiplin. RCM BUMN karya selalu menempatkan siklus pendapatan sebagai proses signifikan prioritas tertinggi.",
    keyTakeaway: "Pendapatan konstruksi diakui dari estimasi, dan estimasi tanpa kontrol adalah undangan bagi salah saji.",
    practicalExample: "Berita acara opname fisik yang ditandatangani pengawas independen sebelum progres 5 persen dicatat sebagai pendapatan proyek tol.",
    relatedTermIds: ["key-control", "rcm", "defisiensi-signifikan"],
    relatedServiceUrl: "/sektor-bumn/infrastruktur-karya",
    relatedServiceLabel: "ICOFR BUMN Karya & PSAK 72"
  },
  {
    id: "kertas-kerja-toe",
    term: "Kertas Kerja Pengujian TOE",
    category: "Metodologi Pengujian",
    regulationRef: "SK-5/DKU.MBU/11/2024 Tabel 22",
    metaTitle: "Kertas Kerja TOE: Format Sampel Tabel 22 & Contoh Siap Pakai",
    metaDescription: "Download & pelajari format kertas kerja pengujian TOE sesuai Tabel 22 SK-5/DKU.MBU/11/2024: kolom wajib, pencatatan populasi & deviasi, dan standar SPKN BPK.",
    definition: "Dokumentasi audit formal yang mencatat populasi transaksi, pemilihan sampel representatif sesuai formula Tabel 22 regulasi BUMN, atribut pengujian kontrol, tanggal pelaksanaan, bukti audit fisik/digital, serta kesimpulan ada atau tidaknya deviasi operasional.",
    keyTakeaway: "Kertas kerja pengujian harus mematuhi standar pemeriksaan SPKN BPK: dapat ditelusuri ulang (reperformable) oleh auditor eksternal independen.",
    practicalExample: "Lembar kerja spreadsheet atau modul digital yang mendokumentasikan 25 sampel nomor invoice beserta lampiran persetujuan berjenjang.",
    relatedTermIds: ["toe", "tabel-22", "tod"],
    relatedServiceUrl: "/toolkit-regulasi",
    relatedServiceLabel: "Akses Format Kertas Kerja TOE"
  },
  {
    id: "coso-17-prinsip",
    term: "17 Prinsip Pengendalian Internal COSO",
    category: "Regulasi & Kerangka Kerja",
    regulationRef: "COSO Integrated Framework 2013 & SK-5 BUMN",
    metaTitle: "17 Prinsip COSO Pengendalian Internal & 5 Komponen (SK-5 BUMN)",
    metaDescription: "Daftar lengkap 17 prinsip COSO dan 5 komponen pengendalian internal BUMN sesuai SK-5/DKU.MBU/11/2024. Cek syarat evaluasi present & functioning.",
    definition: "Tujuh belas prinsip normatif yang dijabarkan dari 5 komponen COSO (Control Environment, Risk Assessment, Control Activities, Information & Communication, Monitoring Activities) yang wajib dipenuhi agar sistem pengendalian internal dinyatakan efektif secara keseluruhan.",
    keyTakeaway: "Jika salah satu dari 17 prinsip dinilai tidak hadir dan tidak berfungsi (not present and functioning), sistem pengendalian entitas memiliki defisiensi mayor.",
    practicalExample: "Prinsip 1: Organisasi menunjukkan komitmen terhadap integritas dan nilai-nilai etika melalui penegakan whistleblower system (WBS).",
    relatedTermIds: ["elc", "icofr", "defisiensi-material"],
    relatedServiceUrl: "/asesmen-maturitas",
    relatedServiceLabel: "Asesmen Mandiri 17 Prinsip COSO",
    commercialBridge: {
      title: "Ukur Kesiapan 17 Prinsip COSO Perusahaan Anda",
      description: "Evaluasi kepatuhan 17 prinsip pengendalian internal dengan diagnostic tool interaktif DSI dan konsultansi ahli guna mengamankan kepatuhan menyeluruh sebelum evaluasi auditor eksternal.",
      primaryUrl: "/layanan/icofr-bumn",
      primaryLabel: "Konsultansi Penerapan ICOFR & COSO",
      secondaryUrl: "/platform/grc-integra",
      secondaryLabel: "Otomasi Matriks COSO di GRC Integra"
    }
  },
  {
    id: "substantive-testing",
    term: "Pengujian Substantif",
    category: "Metodologi Pengujian",
    regulationRef: "SPKN BPK RI & Standar Audit SA 330",
    definition: "Prosedur audit yang dirancang untuk mendeteksi salah saji material pada tingkat asersi akun laporan keuangan, mencakup pengujian rinci transaksi dan saldo akun serta prosedur analitis substantif.",
    keyTakeaway: "Jika pengujian kontrol (TOE) menghasilkan kesimpulan bahwa kontrol internal tidak efektif, auditor wajib memperluas pengujian substantif secara signifikan.",
    practicalExample: "Pengiriman surat konfirmasi saldo piutang langsung kepada 100% debitur terbesar BUMN untuk memverifikasi keakuratan saldo neraca.",
    relatedTermIds: ["toe", "tod", "defisiensi-signifikan"],
    relatedServiceUrl: "/layanan/icofr-bumn",
    relatedServiceLabel: "Konsultasi Mitigasi Audit"
  },
  {
    id: "itac",
    term: "Information Technology Application Controls",
    acronym: "ITAC",
    category: "Klasifikasi Kontrol",
    regulationRef: "POJK No. 11/POJK.03/2022 & Lampiran 6 SK-5/DKU.MBU/11/2024",
    metaTitle: "ITAC Adalah: Pengendalian Aplikasi ERP, Audit & Metode Test of One",
    metaDescription: "Apa itu ITAC dalam audit sistem keuangan? Pelajari definisi IT Application Controls, validasi input ERP SAP/Oracle, automated 3-way matching, dan Test of One.",
    definition: "Aktivitas pengendalian terprogram dan otomatis yang terkonfigurasi langsung di dalam sistem perangkat lunak akuntansi dan aplikasi transaksi keuangan (seperti pengecekan batas input numerik, validasi format field, pemeriksaan duplikasi data, dan posting jurnal otomatis) guna memastikan integritas pemrosesan transaksi.",
    directAnswer: "ITAC adalah pengendalian aplikasi teknologi informasi otomatis yang tertanam di dalam sistem ERP seperti SAP atau Oracle (misalnya three-way matching otomatis, validasi batas toleransi input, dan otorisasi limit) yang dirancang untuk mencegah dan mendeteksi kesalahan transaksi secara real-time.",
    keyTakeaway: "Pengujian efektivitas operasional ITAC dapat menggunakan metodologi Test of One (cukup menguji 1 sampel konfigurasi sistem) dengan syarat mutlak IT General Controls (ITGC) yang menaungi aplikasi terbukti efektif sepanjang periode pelaporan.",
    comparisonTable: {
      title: "Perbandingan Pengendalian Umum (ITGC) vs Pengendalian Aplikasi (ITAC)",
      headers: ["Dimensi Evaluasi", "ITGC (General Controls)", "ITAC (Application Controls)"],
      rows: [
        {
          aspect: "Cakupan Pengendalian",
          primaryValue: "Pervasif melingkupi infrastruktur sistemik: server, database, jaringan, dan prosedur rilis program.",
          secondaryValue: "Spesifik tertanam pada modul transaksi aplikasi bisnis (seperti SAP FI, MM, SD, atau Oracle Financials)."
        },
        {
          aspect: "Bentuk Pelaksanaan Kontrol",
          primaryValue: "Kombinasi prosedur manual dan konfigurasi keamanan administratif (kebijakan IAM, change approval, backup).",
          secondaryValue: "Sepenuhnya otomatis dijalankan oleh logika program (three-way matching, field validation, posting rules)."
        },
        {
          aspect: "Metodologi Pengujian Audit (TOE)",
          primaryValue: "Pengujian sampel berkala normatif (misal: 25-40 sampel penambahan user, seluruh rilis program RFC).",
          secondaryValue: "Metode Test of One (cukup 1 sampel transaksi/screenshot konfigurasi) jika ITGC terbukti efektif."
        },
        {
          aspect: "Dampak Kegagalan Kontrol",
          primaryValue: "Menggugurkan keandalan seluruh kontrol otomatis di atasnya sehingga metodologi Test of One tidak berlaku.",
          secondaryValue: "Menimbulkan defisiensi terlokalisir pada asersi akun transaksi tertentu dalam siklus laporan keuangan."
        }
      ]
    },
    faqList: [
      {
        question: "Apa itu ITAC dalam audit sistem informasi keuangan?",
        answer: "ITAC (Information Technology Application Controls) adalah kontrol internal otomatis yang terprogram langsung di dalam modul sistem akuntansi/ERP untuk memastikan keakuratan, kelengkapan, otorisasi, dan validitas setiap data transaksi yang diinput serta diproses."
      },
      {
        question: "Mengapa pengujian ITAC dapat menggunakan metode Test of One?",
        answer: "Karena logika pemrograman perangkat lunak bersifat deterministik; jika konfigurasi kode atau aturan sistem tidak diubah, program akan mengeksekusi kontrol secara seragam pada setiap transaksi. Syaratnya, kepastian bahwa program tidak diubah tanpa izin dijamin oleh efektivitas ITGC (khususnya Change Management dan Access Control)."
      },
      {
        question: "Apa contoh implementasi ITAC yang lazim pada ERP BUMN?",
        answer: "Contoh umum meliputi automated three-way matching antara Purchase Order (PO), Goods Receipt (GR), dan Vendor Invoice; pengecekan duplikasi nomor faktur pajak; serta pemblokiran otomatis atas pesanan penjualan yang melebihi batas kredit pelanggan (credit limit check)."
      }
    ],
    practicalExample: "Pemeriksaan otomatis three-way matching pada sistem ERP SAP antara Purchase Order, Goods Receipt, dan Vendor Invoice dengan penolakan sistemik jika selisih harga melebihi batas toleransi 0 persen.",
    relatedTermIds: ["itgc", "tlc", "tod", "toe"],
    relatedServiceUrl: "/layanan/itgc-audit-readiness",
    relatedServiceLabel: "Audit Konfigurasi ITAC ERP",
    commercialBridge: {
      title: "Audit Konfigurasi Kontrol Otomatis ERP (ITAC)",
      description: "Verifikasi efektivitas kontrol otomatis sistem ERP (three-way match, credit limit check, posting validation) dengan pendekatan Test of One didukung konsultansi pakar dan platform GRC.",
      primaryUrl: "/layanan/icofr-bumn",
      primaryLabel: "Konsultansi Audit ITAC & ICOFR",
      secondaryUrl: "/platform/grc-integra",
      secondaryLabel: "Otomasi Pengujian ITAC di GRC Integra"
    }
  }
];
