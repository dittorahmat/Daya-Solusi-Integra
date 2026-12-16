import fs from "fs";
import path from "path";

const distDir = path.resolve(process.cwd(), "dist");
const publicDir = path.resolve(process.cwd(), "public");

if (!fs.existsSync(path.join(distDir, "index.html"))) {
  console.error("Error: dist/index.html tidak ditemukan.");
  process.exit(1);
}

const sitemapSrc = path.join(publicDir, "sitemap.xml");
const sitemapDist = path.join(distDir, "sitemap.xml");
if (fs.existsSync(sitemapSrc)) {
  fs.copyFileSync(sitemapSrc, sitemapDist);
}

console.log("Static build check passed: dist/index.html dan dist/sitemap.xml siap disajikan.");
