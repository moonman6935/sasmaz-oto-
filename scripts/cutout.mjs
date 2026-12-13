// Turns the white-background vehicle illustration into a right-facing transparent PNG.
import sharp from "sharp";

const [src, out, threshold = "246"] = process.argv.slice(2);
const T = Number(threshold);

const { data, info } = await sharp(src)
  .flop()
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;

const isBg = (i) =>
  Math.min(data[i * 4], data[i * 4 + 1], data[i * 4 + 2]) >= T;

const bg = new Uint8Array(w * h);
const stack = [];
const push = (x, y) => {
  if (x < 0 || y < 0 || x >= w || y >= h) return;
  const i = y * w + x;
  if (bg[i] || !isBg(i)) return;
  bg[i] = 1;
  stack.push(i);
};
for (let x = 0; x < w; x++) {
  push(x, 0);
  push(x, h - 1);
}
for (let y = 0; y < h; y++) {
  push(0, y);
  push(w - 1, y);
}
while (stack.length) {
  const i = stack.pop();
  const x = i % w;
  const y = (i - x) / w;
  push(x + 1, y);
  push(x - 1, y);
  push(x, y + 1);
  push(x, y - 1);
}

// Erode the subject by one pixel so no white fringe survives on dark backgrounds.
const alpha = Buffer.alloc(w * h);
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (bg[i]) continue;
    const touchesBg =
      (x > 0 && bg[i - 1]) ||
      (x < w - 1 && bg[i + 1]) ||
      (y > 0 && bg[i - w]) ||
      (y < h - 1 && bg[i + w]);
    alpha[i] = touchesBg ? 0 : 255;
  }
}

const softAlpha = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } })
  .blur(0.6)
  .extractChannel(0)
  .raw()
  .toBuffer();

for (let i = 0; i < w * h; i++) data[i * 4 + 3] = softAlpha[i];

await sharp(data, { raw: { width: w, height: h, channels: 4 } })
  .trim()
  .png({ compressionLevel: 9 })
  .toFile(out);

const meta = await sharp(out).metadata();
console.log(out, meta.width, meta.height);
