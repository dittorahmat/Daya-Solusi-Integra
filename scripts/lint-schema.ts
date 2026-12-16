import fs from "fs";
import path from "path";

const indexPath = path.resolve(process.cwd(), "index.html");
if (!fs.existsSync(indexPath)) {
  console.error("❌ index.html tidak ditemukan.");
  process.exit(1);
}

const html = fs.readFileSync(indexPath, "utf-8");
if (!html.includes("https://dsintegra.co.id/") || !html.includes("application/ld+json")) {
  console.error("❌ Schema Lint Error: Metadata domain atau JSON-LD organisasi tidak valid di index.html.");
  process.exit(1);
}

console.log("✅ Schema & Domain Lint lulus.");
