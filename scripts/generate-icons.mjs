import sharp from "sharp";

function icon(size, { maskable = false } = {}) {
  const ring = maskable ? Math.round(size * 0.11) : Math.round(size * 0.16);
  const left = maskable ? size * 0.42 : size * 0.38;
  const right = maskable ? size * 0.58 : size * 0.62;
  const cy = maskable ? size * 0.42 : size * 0.4;
  const textSize = maskable ? Math.round(size * 0.12) : Math.round(size * 0.16);
  const textY = maskable ? size * 0.7 : size * 0.74;

  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="#075B45"/>
  <circle cx="${left}" cy="${cy}" r="${ring}" fill="none" stroke="#C6A15B" stroke-width="${Math.max(4, size * 0.025)}"/>
  <circle cx="${right}" cy="${cy}" r="${ring}" fill="none" stroke="#F4E7C4" stroke-width="${Math.max(4, size * 0.025)}"/>
  <text x="50%" y="${textY}" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${textSize}" fill="#F8F7F1" letter-spacing="${Math.round(size * 0.02)}">MC</text>
</svg>`);
}

const outputs = [
  ["public/icon-192.png", 192, false],
  ["public/icon-512.png", 512, false],
  ["public/icon-maskable-512.png", 512, true],
  ["public/apple-touch-icon.png", 180, true],
];

for (const [file, size, maskable] of outputs) {
  await sharp(icon(size, { maskable })).png().toFile(file);
}
