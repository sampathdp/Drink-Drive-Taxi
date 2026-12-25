// Widths shared by next.config.ts (srcset) and scripts/postbuild.mjs (files on disk).
export const imageSizes = [64, 128, 256, 384];
export const deviceSizes = [640, 828, 1200, 1920];
export const imageWidths = [...imageSizes, ...deviceSizes];
