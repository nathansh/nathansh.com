// Builds app/icon.png: the hero avatar as a favicon. The same halftone as UI/Avatar (violet dots
// on a 45 degree lattice, multiplied over the pink to indigo gradient), with coarser dots so
// the face still reads at tab size, a slight tilt, and the outline square set back behind it.
//
// Run with `node scripts/favicon.mjs` after changing public/photo.jpg. Uses sharp, which
// Next.js already installs.
import sharp from 'sharp';

const OUT = 192; // drawn large, then scaled down so the edges stay clean
const SIZE = 64; // the PNG written to app/icon.png
const S = 158; // the portrait square
const CELLS = 24; // dots across the square
const TILT = -3; // degrees
const DROP = 12; // how far the outline square sits behind, down and right

const STOPS = [
  [0, [0xff, 0x2d, 0x95]],
  [0.55, [0xb2, 0x3c, 0xf0]],
  [1, [0x4f, 0x5b, 0xff]],
];
const INK = [0x2a, 0x0b, 0x45];
const INK_ALPHA = 0.88;

// The gradient runs corner to corner (135deg), so its position is how far along x + y is
const gradientAt = (x, y) => {
  const t = Math.max(0, Math.min(1, (x + y) / (2 * S)));
  for (let i = 1; i < STOPS.length; i++) {
    const [t1, c1] = STOPS[i];
    const [t0, c0] = STOPS[i - 1];
    if (t <= t1) {
      const k = (t - t0) / (t1 - t0);
      return c0.map((v, j) => v + (c1[j] - v) * k);
    }
  }
  return STOPS.at(-1)[1];
};

// A dot's colour: the ink multiplied into the gradient under it, at the avatar's opacity
const dotColour = (x, y) => {
  const g = gradientAt(x, y);
  const rgb = g.map((v, j) =>
    Math.round(v * (1 - INK_ALPHA) + ((v * INK[j]) / 255) * INK_ALPHA),
  );
  return `rgb(${rgb.join(',')})`;
};

// Square crop around the face, the same framing as the avatar, as greyscale pixels
const photo = sharp('public/photo.jpg');
const { width, height } = await photo.metadata();
const crop = Math.round(Math.min(width, height) * 0.74);
const { data } = await photo
  .extract({
    left: Math.round((width - crop) / 2),
    top: Math.round((height - crop) * 0.22),
    width: crop,
    height: crop,
  })
  .resize(S, S)
  .greyscale()
  .raw()
  .toBuffer({ resolveWithObject: true });

// Auto levels: stretch the 5th to 95th percentile of brightness to the full range
const sorted = [...data].sort((a, b) => a - b);
const lo = sorted[Math.floor(sorted.length * 0.05)] / 255;
const hi = sorted[Math.floor(sorted.length * 0.95)] / 255;
const span = Math.max(0.05, hi - lo);
const luma = (x, y) => {
  const ix = Math.max(0, Math.min(S - 1, Math.round(x)));
  const iy = Math.max(0, Math.min(S - 1, Math.round(y)));
  return Math.max(0, Math.min(1, (data[iy * S + ix] / 255 - lo) / span));
};

const cell = S / CELLS;
const diag = Math.ceil(S * Math.SQRT2);
const k = Math.SQRT1_2;
const dots = [];
for (let gy = -diag / 2; gy < diag / 2; gy += cell) {
  for (let gx = -diag / 2; gx < diag / 2; gx += cell) {
    const x = S / 2 + gx * k - gy * k;
    const y = S / 2 + gx * k + gy * k;
    if (x < -cell || y < -cell || x > S + cell || y > S + cell) continue;
    const r = cell * 0.78 * Math.sqrt(Math.pow(1 - luma(x, y), 1.3));
    if (r < 0.25) continue;
    dots.push(
      `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${r.toFixed(2)}" fill="${dotColour(x, y)}"/>`,
    );
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OUT}" height="${OUT}" viewBox="0 0 ${OUT} ${OUT}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      ${STOPS.map(([t, c]) => `<stop offset="${t}" stop-color="rgb(${c.join(',')})"/>`).join('')}
    </linearGradient>
    <clipPath id="c"><rect width="${S}" height="${S}"/></clipPath>
  </defs>
  <g transform="translate(${OUT / 2 - DROP / 2} ${OUT / 2 - DROP / 2}) rotate(${TILT}) translate(${-S / 2} ${-S / 2})">
    <rect x="${DROP}" y="${DROP}" width="${S}" height="${S}" fill="none" stroke="rgb(160,160,170)" stroke-opacity="0.8" stroke-width="4"/>
    <g clip-path="url(#c)">
      <rect width="${S}" height="${S}" fill="url(#g)"/>
      ${dots.join('')}
    </g>
  </g>
</svg>`;

await sharp(Buffer.from(svg)).resize(SIZE, SIZE).png().toFile('app/icon.png');
console.log(`app/icon.png: ${SIZE}px, ${dots.length} dots, ${TILT}deg tilt`);
