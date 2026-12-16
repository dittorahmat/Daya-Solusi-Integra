import fs from "fs";
import path from "path";

const SITEMAP_PATH = path.resolve(process.cwd(), "public/sitemap.xml");

function lintSitemap() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error("❌ Error: public/sitemap.xml tidak ditemukan!");
    process.exit(1);
  }

  const sitemapContent = fs.readFileSync(SITEMAP_PATH, "utf-8");
  if (!sitemapContent.includes("https://dsintegra.co.id/")) {
    console.error("❌ Sitemap Lint Error: URL beranda resmi https://dsintegra.co.id/ tidak ditemukan.");
    process.exit(1);
  }

  console.log("✅ Sitemap Lint: public/sitemap.xml valid.");
}

lintSitemap();
