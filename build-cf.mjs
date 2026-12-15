import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "dist");

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

// 1. Copy public/ into dist/
fs.cpSync(path.join(root, "public"), outDir, { recursive: true });

// 2. Copy all 4 package dist folders matching src/index.js
const dirMappings = [
  ["node_modules/@mercuryworkshop/scramjet/dist", "dist/core"],
  ["node_modules/@mercuryworkshop/scramjet-controller/dist", "dist/ctl"],
  ["node_modules/@mercuryworkshop/scramjet-utils/dist", "dist/util"],
  ["node_modules/@mercuryworkshop/libcurl-transport/dist", "dist/net"],
];

for (const [srcRel, destRel] of dirMappings) {
  const src = path.join(root, srcRel);
  const dest = path.join(root, destRel);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing required package directory: ${srcRel}`);
  }
  fs.cpSync(src, dest, { recursive: true });
}

// 3. Create the exact aliased filenames from src/index.js
const fileAliases = [
  ["dist/core/scramjet.js", "dist/core/runtime.js"],
  ["dist/core/scramjet.wasm", "dist/core/runtime.wasm"],
  ["dist/util/scramjet-utils.js", "dist/util/helpers.js"],
];

for (const [srcRel, destRel] of fileAliases) {
  const src = path.join(root, srcRel);
  const dest = path.join(root, destRel);
  if (!fs.existsSync(src)) {
    throw new Error(`Missing expected file to alias: ${srcRel}`);
  }
  fs.copyFileSync(src, dest);
}

console.log("Cloudflare Pages static build complete in /dist");