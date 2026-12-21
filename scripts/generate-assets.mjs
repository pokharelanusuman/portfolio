import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const publicDirectory = resolve(projectRoot, "public");

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="144" fill="#365da8"/>
  <path d="M92 356V156h49l116 132V156h52v200h-46L144 220v136z" fill="#fff" opacity=".92"/>
  <circle cx="384" cy="158" r="34" fill="#f9d8ff"/>
</svg>`;

const socialSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f9ff"/>
  <circle cx="1110" cy="64" r="210" fill="#d9e2ff"/>
  <circle cx="1080" cy="630" r="260" fill="#f9d8ff" opacity=".7"/>
  <rect x="88" y="92" width="92" height="92" rx="28" fill="#365da8"/>
  <text x="134" y="151" fill="#fff" font-family="Arial, sans-serif" font-size="32" font-weight="700" text-anchor="middle">AP</text>
  <text x="88" y="290" fill="#191c20" font-family="Arial, sans-serif" font-size="64" font-weight="700">Anusuman Pokharel</text>
  <text x="92" y="366" fill="#365da8" font-family="Arial, sans-serif" font-size="32" font-weight="600">Founder and Software Developer</text>
  <path d="M92 420h120" stroke="#705575" stroke-width="8" stroke-linecap="round"/>
  <text x="92" y="486" fill="#44474f" font-family="Arial, sans-serif" font-size="27">Kathmandu, Nepal</text>
  <text x="92" y="558" fill="#565e71" font-family="Arial, sans-serif" font-size="23">anusuman.com.np</text>
</svg>`;

await mkdir(publicDirectory, { recursive: true });

await Promise.all([
  sharp(Buffer.from(socialSvg))
    .png()
    .toFile(resolve(publicDirectory, "og-image.png")),
  ...[192, 512].map((size) =>
    sharp(Buffer.from(iconSvg))
      .resize(size, size)
      .png()
      .toFile(resolve(publicDirectory, `icon-${size}.png`)),
  ),
  sharp(Buffer.from(iconSvg))
    .resize(180, 180)
    .png()
    .toFile(resolve(publicDirectory, "apple-touch-icon.png")),
]);

console.log("Generated Open Graph image and app icons in public/.");
