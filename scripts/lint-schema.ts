import fs from "fs";
import path from "path";
import { GLOSSARY_ITEMS } from "../src/data/glossaryData";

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

// Validasi keunikan metaTitle dan metaDescription pada glosarium
const seenTitles = new Map<string, string>();
const seenDescs = new Map<string, string>();
for (const item of GLOSSARY_ITEMS) {
  if (item.metaTitle) {
    if (seenTitles.has(item.metaTitle)) {
      console.error(`❌ Glossary Meta Lint Error: duplikat metaTitle pada "${item.id}" dan "${seenTitles.get(item.metaTitle)}".`);
      process.exit(1);
    }
    seenTitles.set(item.metaTitle, item.id);
  }
  if (item.metaDescription) {
    if (seenDescs.has(item.metaDescription)) {
      console.error(`❌ Glossary Meta Lint Error: duplikat metaDescription pada "${item.id}" dan "${seenDescs.get(item.metaDescription)}".`);
      process.exit(1);
    }
    seenDescs.set(item.metaDescription, item.id);
  }
}

console.log("✅ Schema & Domain Lint lulus.");
