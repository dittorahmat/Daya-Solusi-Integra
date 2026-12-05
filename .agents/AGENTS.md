# Project Rules & Design Context

## Arsitektur Repositori & Navigasi Cepat (Navigation Pointers)
Repositori ini adalah Single Page Application (SPA) berbasis **Vite + React + Tailwind CSS** (bukan Next.js App Router).
- **Komponen Shell & Layout Global**: Header/Navbar di [`src/components/Header.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/Header.tsx) dan Footer di [`src/components/Footer.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/Footer.tsx).
- **Halaman & Rute Aplikasi**: [`src/components/pages/`](file:///C:/backup/Daya-Solusi-Integra/src/components/pages/) (semua halaman pilar, kalkulator, dan katalog dimuat di sini).
  - Hub Regulasi Resmi (`/regulasi`): [`src/components/pages/RegulatoryHubPage.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/pages/RegulatoryHubPage.tsx)
  - Toolkit & Kertas Kerja SK-5 (`/toolkit-regulasi`): [`src/components/pages/RegulatoryToolkitPage.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/pages/RegulatoryToolkitPage.tsx)
  - Kalkulator Sampel TOE (`/kalkulator-sampel-toe`): [`src/components/pages/ToeCalculatorPage.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/pages/ToeCalculatorPage.tsx)
  - Asesmen Maturitas ICOFR (`/asesmen-maturitas`): [`src/components/pages/AssessmentPage.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/pages/AssessmentPage.tsx)
  - Platform Produk GRC Integra (`/platform/grc-integra`): [`src/components/pages/PlatformPage.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/pages/PlatformPage.tsx)
  - Layanan Konsultansi ICOFR BUMN (`/layanan/icofr-bumn`): [`src/components/pages/ServicesPage.tsx`](file:///C:/backup/Daya-Solusi-Integra/src/components/pages/ServicesPage.tsx)
- **Glosarium & Defined Terms**: [`src/data/glossaryData.ts`](file:///C:/backup/Daya-Solusi-Integra/src/data/glossaryData.ts) (sumber data tunggal definisi, komparasi, FAQ, dan commercial bridges).
- **Profil & Identitas Kontak Resmi**: [`src/data/company.ts`](file:///C:/backup/Daya-Solusi-Integra/src/data/company.ts) (sumber kebenaran tunggal nama legal, alternateNames brand, alamat KBLI/BEI, kontak, dan domain).
- **Metadata & SEO Schema Engine**: [`src/utils/seoMeta.ts`](file:///C:/backup/Daya-Solusi-Integra/src/utils/seoMeta.ts) (title, description, dan canonical rute statis), [`scripts/seo/jsonld.ts`](file:///C:/backup/Daya-Solusi-Integra/scripts/seo/jsonld.ts), dan [`scripts/seo/semantic-body.ts`](file:///C:/backup/Daya-Solusi-Integra/scripts/seo/semantic-body.ts).
- **Generator SSG Prerender**: [`scripts/generate-static-routes.ts`](file:///C:/backup/Daya-Solusi-Integra/scripts/generate-static-routes.ts) (menggunakan `getAllBlogRouteEntries()` dari `scripts/seo/frontmatter.ts` dan `GLOSSARY_ITEMS` dari `src/data/glossaryData.ts`).
- **Guardrail Integritas Prerender & Gambar**: [`scripts/seo/linkguard.ts`](file:///C:/backup/Daya-Solusi-Integra/scripts/seo/linkguard.ts) (memverifikasi kelengkapan snapshot HTML artikel, keabsahan internal link, dan zero dead links).
- **Artikel Blog & Riset**: [`src/content/blog/*.md`](file:///C:/backup/Daya-Solusi-Integra/src/content/blog/) (koleksi file markdown frontmatter).
- **Sitemap Resmi**: [`public/sitemap.xml`](file:///C:/backup/Daya-Solusi-Integra/public/sitemap.xml).

## Design Context

This project has been set up with the Impeccable design system. Future development on this project must respect the following strategic and visual guidelines.

- **Register:** `brand` (marketing focus with interactive GRC tools)
- **Strategic Principles:**
  1. **Professional Authority:** Build trust with Indonesian State-Owned Enterprises (BUMN) and financial institutions using solid, authoritative structures that convey governance and risk mitigation expertise.
  2. **Interactive Engagement:** Leverage the interactive self-assessment and AI advisor to offer real value first, leading naturally to conversion at the contact intake form.
  3. **Restrained Modernity:** Embody a tech-forward high-contrast Light Corporate interface with clean, subtle borders and solid surfaces while avoiding standard SaaS "warm cream" templates or "hacker" neon tones.
- **Visual Palette:**
  - Primary Accent: BUMN Blue (`#0b4596`)
  - Secondary Accent: BUMN Gold / Deep Amber (`#9a7318` / `#b8860b` / `#cca43b`)
  - Canvas / Background: White (`#ffffff`) and Off-White Slate (`#f8fafc`)
  - Main Typography: Dark Slate (`#0f172a` / `#1e293b`), Muted Body (`#475569`)
- **Key Restrictions:**
  - High-contrast Light Corporate Theme: seluruh halaman publik menggunakan kanvas putih/terang dengan rasio kontras WCAG AA tajam (teks gelap di atas putih).
  - No sketchy, hand-drawn SVG illustrations or over-rounded card layouts.
  - Avoid cyberpunk/hacker themes with green or purple neon.
  - Follow **The 10% Accent Rule** (BUMN Gold/Amber must cover <= 10% of any viewport): Dilarang menghapus total aksen emas/amber menjadi monokrom biru dingin. Aksen emas/amber tetap wajib hadir secara selektif sebagai penanda sertifikasi, status kepatuhan (*Resmi Terverifikasi*), dan badge regulasi.
  - Tokenization Mandate: Selalu gunakan custom properties CSS (`var(--color-bumn-blue)`, `var(--color-bumn-gold)`, `var(--color-border-thin)`) atau utility Tailwind resmi; dilarang menggunakan hardcoded hex (`#0b4596`) secara inline di file CSS.
  - Banned dark hover remnants: Dilarang menggunakan status hover gelap (`hover:bg-slate-800`, `hover:bg-slate-900`, `hover:text-white` di atas card/container putih) yang menimbulkan efek kontras hitam mendadak.
  - Strict No Backdrop-Blur on Solid Components: Dilarang menggunakan `backdrop-blur` pada card, header bar, badge, atau overlay dialog; gunakan warna solid tegas (`bg-white`, `bg-slate-50`, `bg-slate-900/40`).

## Mandat Wajib Domain & Identitas Resmi (SEO & Brand)
- **Domain Resmi Perusahaan:** `https://dsintegra.co.id` (Bukan `dayasolusiintegra.com` atau domain dummy lainnya).
- **Semua URL SEO, Canonical, Sitemap, Robots.txt, dan Schema.org JSON-LD WAJIB menggunakan basis:** `https://dsintegra.co.id/`.
- **Surel Resmi Marketing / Lead:** `marketing@dsintegra.co.id` / `no-reply@dsintegra.co.id`.
- **Nama Produk Software:** `GRC Integra` (Platform Lifecycle ICOFR BUMN berbasis SK-5/DKU.MBU/11/2024).

## Mandat Wajib Frontend: Skill `design-taste-frontend` (Anti-AI Slop Keras & Layout Simpel)
Setiap agen, subagen, atau pengembang yang melakukan **penambahan, perbaikan, refaktor, atau modifikasi komponen frontend** di repositori ini **WAJIB** secara ketat memanggil dan mematuhi aturan skill [`design-taste-frontend`](file:///C:/backup/Daya-Solusi-Integra/.agents/skills/design-taste-frontend/SKILL.md). Pelanggaran terhadap poin-poin di bawah ini dianggap sebagai cacat kode (*code defect*):

1. **Brief Inference & Dials Lock (Section 0 & 1):**
   - Wajib mendeklarasikan *Design Read*: `B2B Regulated Corporate & GRC Platform` dengan audience Kementerian BUMN, Holding BUMN, dan Direksi Perbankan.
   - Kunci dial tetap: `DESIGN_VARIANCE: 4`, `MOTION_INTENSITY: 3`, `VISUAL_DENSITY: 4` (mengutamakan ketenangan, tata letak yang lapang, hierarki jelas, dan otoritas regulasi).

2. **Prinsip Desain Simpel, Lapang & Tidak Sesak (Breathing Room Mandate):**
   - **Banned Visual Clutter & Clogged Layouts:** Dilarang menumpuk banyak informasi, badge ganda, atau sub-elemen mikro di dalam satu kartu/viewport. Berikan ruang bernapas yang cukup antar section (`py-24` sampai `py-32`) dan ruang antar elemen (`gap-8` sampai `gap-16`).
   - **Banned Ambient Floating Glow / Blur Blobs:** Dilarang meletakkan lingkaran gradien kabur (`blur-[150px]`, `blur-[200px]`, dsb.) di latar belakang karena merupakan indikator template AI slop sintetis. Gunakan kanvas solid *Light Corporate Slate/White* (`#ffffff` / `#f8fafc`) yang bersih.
   - **Banned Fake Glassmorphism:** Dilarang menggunakan efek kaca buram `backdrop-blur` tebal pada card container. Gunakan permukaan arsitektural solid (`#ffffff` / `#f8fafc`) dengan border tegas dan tipis (`border-slate-200`).
   - **Banned Hidden-by-Default Interactivity (No Unnecessary Tab Toggles):** Jangan menyembunyikan poin-poin kapabilitas utama di balik tab switcher yang rumit. Gunakan *Editorial Capability Ledger* atau grid datar (*flat architecture*) yang langsung dapat dibaca sekilas (*glanceable*).
   - **Single Surface Grouping:** Hindari pengelompokan berlapis (hindari cards-inside-cards bertingkat). Gunakan garis pemisah tipis (`divide-y divide-slate-800/80` atau `border-t`) untuk mengelompokkan data.
   - **Pemisahan Tegas Aksi Interaktif vs Meta-Badge (No Action in Badge Rows):** Dilarang meletakkan tombol aksi interaktif (seperti tombol download file, tombol modal dialog, atau link CTA) di dalam baris kumpulan badge kategori pasif (`badge row` / `pill tags`). Kumpulan badge hanya boleh memuat label status atau kategori penanda non-interaktif. Tombol aksi dokumen resmi atau tautan unduhan wajib ditempatkan pada baris aksi terpisah di bawah deskripsi atau di action row khusus.
   - **Focused Action (1 Dominant CTA per Viewport):** Jangan membingungkan audiens eksekutif dengan terlalu banyak tombol aksi dengan niat sama (*no duplicate CTA intent*). Maksimal 1 aksi primer dan 1 aksi sekunder yang kontras dan jelas. Dilarang menempatkan tombol CTA baru di atas callout bar atau section banner yang sudah memuat aksi ke destinasi yang sama (hindari duplikasi tombol kembar dalam satu viewport).

3. **Daftar Larangan Mutlak AI Slop (Hard Bans & Section 9):**
   - **Zero Em-Dash & En-Dash (`—` / `–`):** Dilarang keras menggunakan tanda pisah em-dash atau en-dash di seluruh teks UI, judul, paragraf, pill, badge, tombol, maupun konten markdown. Gunakan titik dua (`:`), tanda kurung `()`, atau titik koma (`;`).
   - **Banned Sparkles & Chatbot Gimmicks:** Dilarang menggunakan ikon `Sparkles` atau visual "magic AI sparkles" generik di mana pun (header, platform, modal, badge). Gunakan visual otoritatif berbasis *governance/security* (`ShieldCheck`, `Award`, `FileCheck2`, `Layers`, `Lock`).
   - **Banned Decorative Unmotivated Pulse Dots:** Dilarang meletakkan dot berkedip (`animate-pulse`) sebagai hiasan kosmetik murni tanpa ada status proses sistem riil di backend.
   - **Banned Fake OS Window Chrome:** Dilarang membuat tiruan window controls/traffic lights macOS palsu (tiga titik merah-kuning-hijau) di dalam kartu preview atau bento grid.
   - **Banned Tri-color Rainbow Gradients:** Dilarang memakai gradien teks multi-warna generik (misal: ungu-pink-oranye atau ungu-biru-emas sekaligus). Gunakan warna solid BUMN Blue (`#0b4596`) atau aksen BUMN Gold (`#cca43b`).
   - **Banned Janky Scroll Listeners (Section 5.D):** Dilarang memakai `window.addEventListener("scroll", ...)` langsung. Wajib menggunakan `IntersectionObserver` atau Motion `useScroll()`.
   - **Banned Cards-Inside-Cards Nesting:** Dilarang membuat kartu di dalam kartu bertingkat tiga yang membingungkan hierarki visual.
   - **Banned Text Wrap on Primary CTA:** Teks tombol CTA tidak boleh terpotong atau wrap menjadi 2 baris pada tampilan desktop.
   - **Banned Clogged Typography & Text Stacking:** Paragraf wajib memiliki line-height yang lega (`leading-[1.8]` sampai `leading-[1.9]`) dengan margin pemisah yang cukup (`mb-6` sampai `mb-8`). Heading wajib memiliki `scroll-mt` agar tidak tertutup header saat navigasi anchor.

4. **Mandat Audit Pra-Penyelesaian (Pre-Flight Verification Checklist):**
   Sebelum menyatakan pekerjaan selesai dan sebelum melakukan commit:
   - **Inner Loop (Iterasi Tiket Cepat):** Jalankan `npm run lint` (`tsc --noEmit && tsx scripts/lint-taste.ts && tsx scripts/lint-sitemap.ts && tsx scripts/lint-schema.ts`) dan pastikan **lulus tanpa error (Exit Code 0)**. Skrip otomatis memblokir token terlarang, memvalidasi sitemap, serta mengunci integritas skema author E-E-A-T dan paritas FAQ glosarium.
   - **Outer Loop (Finalisasi & Integrasi):** Jalankan `npm run build` sekali di tahap integrasi akhir untuk memverifikasi kesuksesan bundler dan 78+ snapshot HTML prerender SSG.

5. **Mandat Structured Data & Paritas SSR/Client (Anti-Drift):**
   - **Paritas Skema Glosarium & FAQ**: Setiap penambahan structured data `FAQPage` atau `DefinedTerm` pada SSG prerender (`scripts/seo/jsonld.ts`) WAJIB memiliki implementasi yang ekuivalen pada runtime SPA client (`GlossaryDetailPage.tsx`), begitu pun sebaliknya, untuk mencegah inkonsistensi hidrasi.
   - **Google Site Name & WebSite Entity Canon**: Seluruh deklarasi skema `WebSite` (`@id: "https://dsintegra.co.id/#website"`) dan meta tag Open Graph (`og:site_name`) WAJIB menggunakan konstanta terpusat dari `src/data/company.ts` (`COMPANY_PROFILE.shortName` dan `COMPANY_PROFILE.alternateNames`). Node `publisher` pada skema `WebSite` WAJIB selalu merujuk node kanonikal `{"@id": "https://dsintegra.co.id/#organization"}` tanpa membuat deklarasi entitas inline ganda yang menyebabkan duplikasi node dalam `@graph`.
   - **Head Hygiene Helper Reuse**: Injeksi meta tag standar seperti `og:site_name`, `theme-color`, dan `canonical` pada seluruh script prerender (`scripts/generate-static-routes.ts`, `scripts/seo/notfound.ts`) WAJIB menggunakan fungsi utilitas terpusat (`applySiteNameHeadTag` / `upsertHeadTag` di `scripts/seo/xml.ts`), dilarang menulis ulang regex injeksi tag duplikat secara terisolasi.
   - **Integritas Penulis & E-E-A-T Artikel Blog**: Skema `Article` pada blog wajib menyertakan entity `author` bertipe `Person` dengan nama pakar resmi (`Humbul Kristiawan, SE, Ak., MBA, CA, CIA, CICA`), `jobTitle`, dan tautan profil `https://dsintegra.co.id/penulis/humbul-kristiawan`. Dilarang menurunkan derajat `author` artikel menjadi `Organization` generik tanpa profil penanggung jawab asersi.
   - **Scope Discipline & Git Hygiene**: Perubahan yang didelegasikan dari sebuah tiket atau spec wajib dibatasi secara ketat pada cakupan tugas. Dilarang menambah artikel blog baru atau mengubah skema lintas modul kecuali jika secara eksplisit diminta dalam spec tiket. Pembaruan berkas snapshot kompilasi SSG publik (`public/feed.xml`, `public/llms.txt`, `public/llms-full.txt`, dan `public/sitemap.xml`) yang dihasilkan oleh generator build (`npm run build`) adalah artefak turunan yang sah dan wajib sinkron dengan metadata konten terbaru. Dilarang meng-commit file lock eksternal agent (seperti `skills-lock.json`) atau folder workspace duplikat agent CLI (`.claude/`, `.hermes/`, `skills/`, dsb.); setelah menjalankan `npx skills add`, selalu kembalikan `skills-lock.json` dengan `git checkout -- skills-lock.json`.
   - **Integritas Format Line Endings (Anti-Whitespace Churn)**: Seluruh file dalam repositori dikunci dengan `.gitattributes` (`text eol=lf`). Saat menyunting atau menyisipkan elemen pada berkas markdown/kode eksisting, pertahankan karakter akhir baris LF murni. Dilarang melakukan reformat whitespace atau konversi newline global yang menciptakan noise ratusan baris diff semu. Sebelum meng-commit perubahan berkas markdown, selalu verifikasi diff dengan `git diff -w` dan pastikan diff hanya mencakup baris-baris yang sengaja diubah sesuai tiket.
   - **Pencegahan Duplikasi Kode & Feature Envy pada Generator SSG**: Setiap pembacaan atau ekstraksi metadata artikel blog pada script build/generator (`scripts/generate-static-routes.ts`, `scripts/seo/*.ts`) WAJIB menggunakan modul pembantu terpusat di `scripts/seo/frontmatter.ts` (`getBlogArticleMeta` atau `getAllBlogRouteEntries`). Dilarang menulis ulang parsing manual frontmatter atau merangkai fallback judul/deskripsi secara mandiri (inline ad-hoc) di dalam loop script generator.
   - **Type-Safe Data Lookup & Anti-Primitive Obsession**: Dilarang menggunakan string mentah literal yang rawan salah ketik (*silent typo*) untuk mengakses dictionary data SEO/konten (seperti `ROUTE_FAQS["/path"]`). Selalu gunakan helper berpengetikan ketat (`getFaqsByRoute(route)`) atau union konstanta bertipe (`FaqRoutePath`) yang diekspor dari modul data (`src/data/faqData.ts`).
   - **Kepatuhan Mata Uang & ICP Domestik**: Seluruh penetapan harga, simulasi HPS, dan tarif lisensi wajib menggunakan mata uang resmi Rupiah (IDR). Dilarang menambahkan konversi valuta asing spekulatif (seperti USD) pada dokumen manifes atau materi publik BUMN kecuali jika secara eksplisit diminta untuk tender internasional.
   - **Integritas Konten Eksisting**: Dilarang mengubah judul atau menimpa konten artikel blog yang sudah ada hanya untuk memenuhi target kueri tiket artikel baru; artikel baru wajib dibuat sebagai file markdown terpisah (`src/content/blog/<slug>.md`) dengan pendaftaran sitemap yang sah.
   - **Shell Execution & Tool Economy (Lingkungan Windows)**: Repositori dijalankan pada OS Windows PowerShell. Hindari utilitas CLI Linux Unix seperti `grep`, `sed`, `awk`, atau bash script inline yang rentan syntax error. Gunakan perintah PowerShell (`Select-String`), skrip TypeScript (`tsx scripts/...`), atau tool manipulasi berkas bawaan (`read_file`, `edit_file`, `write_file`). Untuk membaca atau mengekstrak isi PDF regulasi secara hemat token, selalu gunakan utilitas terpusat `tsx scripts/extract-pdf-toc.ts <file-pdf> [start] [end]`, dilarang menjalankan one-liner shell panjang yang rentan escaping error.

## Mandat Wajib Konten Artikel / Blog (Image Relevan, Anti-Slop & Skill Copywriting)
Setiap agen, subagen, atau pengembang yang melakukan **penambahan atau penyuntingan artikel/blog** di repositori ini (`src/content/blog/*.md`) **WAJIB** secara ketat memanggil dan menerapkan panduan skill [`copywriting`](file:///C:/backup/Daya-Solusi-Integra/.agents/skills/copywriting/SKILL.md) serta melewati dan lulus audit skill [`humanizer`](file:///C:/backup/Daya-Solusi-Integra/.agents/skills/humanizer/SKILL.md) guna menjamin seluruh tulisan bebas dari AI slop, memiliki *voice* korporat yang berwibawa, serta mematuhi ketentuan editorial, visual, dan teknis SEO berikut:
1. **Wajib Gambar Relevan & Berkualitas Tinggi (`coverImage`):**
   - Setiap artikel WAJIB memiliki properti `coverImage` pada frontmatter dengan gambar korporat beresolusi tinggi dan relevan langsung dengan tema artikel (misal: ruang dewan direksi, analitik data audit, pertemuan tata kelola B2B, atau ruang teknologi).
   - Format URL gambar Unsplash wajib menyertakan parameter kompresi web modern: `?auto=format&fit=crop&w=1200&q=80`.
   - Dilarang menggunakan gambar abstrak tanpa makna, meme, atau ilustrasi bergaya kartun/vektor kasual yang menurunkan wibawa BUMN.
2. **Optimasi SEO On-Page (Exact-Match & Semantic Sitelinks):**
   - **Target Keyword & Judul:** Judul artikel wajib memuat *target keyword* utama (misal: "Manfaat Aplikasi ICOFR", "Apa Itu ICOFR BUMN", "Tabel 22 Regulasi BUMN") di posisi awal secara alami.
   - **Struktur H2 Ber-Anchor & Daftar Isi:** Bagian awal artikel setelah pendahuluan wajib menyertakan blok *Daftar Isi* (`## Daftar Isi`) dengan tautan anchor markdown ke setiap judul `## H2` guna memicu fitur *Google sitelinks* di halaman hasil pencarian (SERP).
   - **Tabel Komparasi & Visual Data:** Setiap artikel pilar wajib menyertakan minimal 1 tabel perbandingan atau matriks terstruktur guna memperkuat *information gain* dan memicu Google Featured Snippet.
   - **Internal Linking Otomatis:** Di bagian penutup artikel wajib disematkan tautan internal (*anchor text* bermakna) menuju halaman silo layanan (`/layanan/icofr-bumn`), platform produk (`/platform/grc-integra`), atau aset interaktif (`/asesmen-maturitas`).
3. **Pendaftaran Wajib di Sitemap XML:**
   - Setiap artikel baru WAJIB langsung didaftarkan ke `public/sitemap.xml` dengan basis URL resmi `https://dsintegra.co.id/blog/<slug>`, `priority` minimal `0.9`, dan `changefreq` `weekly`.
   - Node `<image:image>` di sitemap wajib menyertakan tag `<image:loc>` dan tag `<image:title>` yang sesuai dengan judul artikel guna memaksimalkan indexing Google Images.
4. **Larangan Keras Gaya Bahasa Slop & Penerapan Wajib Skill Copywriting:**
   - **Wajib Skill `copywriting`**: Penulisan draf dan perbaikan teks wajib mengikuti protokol penulisan skill `copywriting` (Clear over Clever, Specific over Vague, Active over Passive, Direct Declarative tanpa formula sintetis).
   - **Patuhi Zero Em-Dash (`—` / `–`)**: Dilarang keras menggunakan tanda pisah em-dash atau en-dash di dalam berkas markdown artikel. Gunakan titik dua (`:`), tanda kurung, atau titik koma.
   - **Banned Contrast Reveals & Negation Lists**: Dilarang menggunakan pola pembuka klise AI seperti *"bukan sekadar X, melainkan Y"* (ganti dengan kalimat deklaratif lugas), daftar negasi berlebihan (*"tanpa X, tanpa Y, tanpa Z"*), atau stock openers (*"Di era digital yang pesat"*, *"Unlock the power"*, *"Game-changer"*).
   - Gunakan terminologi regulasi resmi Kementerian BUMN (`SK-5/DKU.MBU/11/2024`, `COSO Framework`, `Lini 1`, `Lini 2`, `Test of Design`, `Test of Operating Effectiveness`, `SPKN`).

- **Wajib `remark-gfm` pada Renderer Markdown:** Setiap penggunaan `react-markdown` (`BlogArticle.tsx`, `Assessment.tsx`, maupun komponen baru) wajib menyertakan `remarkPlugins={[remarkGfm]}` serta wrapper tabel `overflow-x-auto` agar tabel GFM ter-render menjadi `<table>` yang rapi dan bebas overflow di mobile.

For detailed visual rules, typography scales, and interactive component definitions, refer to [DESIGN.md](file:///C:/backup/Daya-Solusi-Integra/DESIGN.md) dan [PRODUCT.md](file:///C:/backup/Daya-Solusi-Integra/PRODUCT.md).
