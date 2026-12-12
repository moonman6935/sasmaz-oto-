// Clears the enclosed white gap under the carried car, then cuts wheel sprites
// so the page can spin them on top of the static truck image.
import sharp from "sharp";

const file = "public/img/tow-truck.png";
const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h } = info;
const px = (x, y) => (y * w + x) * 4;

// Seed rows run under the carried car, skipping the spans of its own wheels.
const seeds = [];
for (const y of [208, 212, 216, 220]) {
  for (let x = 120; x <= 640; x += 3) {
    if ((x > 147 && x < 225) || (x > 508 && x < 586)) continue;
    seeds.push([x, y]);
  }
}
for (const [sx, sy] of seeds) {
  const seen = new Uint8Array(w * h);
  const stack = [[sx, sy]];
  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h || seen[y * w + x]) continue;
    seen[y * w + x] = 1;
    const i = px(x, y);
    if (Math.min(data[i], data[i + 1], data[i + 2]) < 225) continue;
    data[i + 3] = 0;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
}

const guesses = [
  ["rear-a", 276, 325],
  ["rear-b", 415, 325],
  ["front", 1024, 325],
];
const wheels = [];
for (const [name, gx, gy] of guesses) {
  let sx = 0;
  let sy = 0;
  let n = 0;
  for (let y = gy - 40; y <= gy + 40; y++) {
    for (let x = gx - 40; x <= gx + 40; x++) {
      if (x < 0 || y < 0 || x >= w || y >= h) continue;
      const i = px(x, y);
      const lo = Math.min(data[i], data[i + 1], data[i + 2]);
      const hi = Math.max(data[i], data[i + 1], data[i + 2]);
      if (lo > 140 && hi - lo < 25 && data[i + 3] > 200) {
        sx += x;
        sy += y;
        n++;
      }
    }
  }
  const cx = Math.round(sx / n);
  const cy = Math.round(sy / n);
  const r = Math.min(h - 1 - cy, 60);
  wheels.push({ name, cx, cy, r });
}

await sharp(data, { raw: { width: w, height: h, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile("public/img/tow-truck-clean.png");

for (const { name, cx, cy, r } of wheels) {
  const size = r * 2;
  const mask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${r}" cy="${r}" r="${r - 1}" fill="#fff"/></svg>`,
  );
  await sharp(data, { raw: { width: w, height: h, channels: 4 } })
    .extract({ left: cx - r, top: cy - r, width: size, height: size })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toFile(`public/img/wheel-${name}.png`);
}

console.log(JSON.stringify({ w, h, wheels }));
