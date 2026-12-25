// Runs after `next build`: writes what the static export needs but Next does not generate.
import { mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { imageWidths } from "../image-sizes.mjs";

const source = "public/images";
const target = "out/_img";

// WebP variants for src/lib/image-loader.ts. Small originals are never enlarged.
const files = (await readdir(source, { recursive: true })).filter((f) => /\.(jpe?g|png)$/i.test(f));
const seen = new Set();
for (const file of files) {
  const base = path.join(target, file.replace(/\.\w+$/, ""));
  if (seen.has(base)) throw new Error(`Two images share the name ${base}; rename one of them.`);
  seen.add(base);
  await mkdir(path.dirname(base), { recursive: true });
  await Promise.all(
    imageWidths.map((width) =>
      sharp(path.join(source, file)).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(`${base}-${width}.webp`),
    ),
  );
}

// File names under _next/static contain a content hash, so browsers can keep them for a year.
await writeFile(
  "out/_next/static/.htaccess",
  '<IfModule mod_headers.c>\n  Header set Cache-Control "public, max-age=31536000, immutable"\n</IfModule>\n',
);

console.log(`postbuild: ${files.length} images x ${imageWidths.length} widths`);
