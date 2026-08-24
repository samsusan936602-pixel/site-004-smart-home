import { readdir, readFile } from "node:fs/promises";
import { extname, join } from "node:path";

const roots = ["app", "components", "config", "lib/data"];
const extensions = new Set([".ts", ".tsx", ".js", ".jsx", ".md"]);
const prohibited = [
  "demo store",
  "payment not connected",
  "available at launch",
  "test payment",
  "mock payment",
  "30-day returns",
  "30-day hassle-free returns",
  "hassle-free returns",
  "manufacturer warranty on all devices",
  "we test every product",
  "every product we list is tested",
  "555-0188",
  "3400 mission st",
  "exclusively at jackery.com",
  "ships in 1-2 business days",
];

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      return entry.name === "__tests__" ? [] : collectFiles(path);
    }
    return extensions.has(extname(entry.name)) ? [path] : [];
  }));
  return nested.flat();
}

const files = (await Promise.all(roots.map(collectFiles))).flat();
const findings = [];

for (const file of files) {
  const source = (await readFile(file, "utf8")).toLowerCase();
  for (const phrase of prohibited) {
    if (source.includes(phrase)) findings.push(`${file}: ${phrase}`);
  }
}

if (findings.length > 0) {
  console.error(`Prohibited customer-facing copy found:\n${findings.join("\n")}`);
  process.exit(1);
}

console.log(`Copy check passed across ${files.length} customer-facing files.`);
