// Art for "The THC ban is in 3 days" (Infused cans, 21+), Dec 8 2026.
//   hero.jpg     Bernat's Citrus Mango mocktail shot (public/product/mocktail-citrus-mango-10mg.jpg, 472x660), 460x644
//                (230x322 in the email), beside the big "3 days"
//   pack-*.png   stacks of the REAL 10mg can packshots, growing with the pack: 2 cans (12), 3 (24), 4 (48); only the
//                flavours in stock on Dec 8 (Citrus Mango, Peach Ginger; Açaí Mint and all Light 5mg sold out).
//                480x400 transparent (240x200 in the email)
// Usage: node scripts/make-thc-3days-assets.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const OUT = 'exports/klaviyo/thc-3days/img';
fs.mkdirSync(OUT, { recursive: true });

await sharp('public/product/mocktail-citrus-mango-10mg.jpg').resize(460, 644, { fit: 'cover' }).jpeg({ quality: 86, mozjpeg: true }).toFile(`${OUT}/hero.jpg`);
console.log('hero.jpg 460x644');

const CH = 360;
const can = async (f) => sharp(await sharp(`public/product/${f}`).trim({ threshold: 2 }).toBuffer()).resize({ height: CH }).png().toBuffer();
const cm = await can('can-citrus-mango-10mg-packshot.png'), pg = await can('can-peach-ginger-10mg-packshot.png');
const cw = (await sharp(cm).metadata()).width;
const shadow = async (buf) => {
  const m = await sharp(buf).metadata();
  // a soft black copy of the can's outline: black at 35%, masked by the can
  const flat = await sharp({ create: { width: m.width, height: m.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0.35 } } })
    .composite([{ input: buf, blend: 'dest-in' }]).png().toBuffer();
  return sharp(flat).extend({ top: 20, bottom: 20, left: 20, right: 20, background: { r: 0, g: 0, b: 0, alpha: 0 } }).blur(10).png().toBuffer();
};
const sh = await shadow(cm);
for (const [n, order, step] of [[12, [cm, pg], 120], [24, [pg, cm, pg], 108], [48, [cm, pg, cm, pg], 100]]) {
  const W = 480, H = 400, total = cw + step * (order.length - 1), x0 = Math.round((W - total) / 2), y0 = H - CH - 14;
  // draw outer cans first, the middle ones last, so the stack reads from the centre
  const idx = order.map((_, i) => i).sort((a, b) => Math.abs(b - (order.length - 1) / 2) - Math.abs(a - (order.length - 1) / 2));
  const layers = [];
  for (const i of idx) { const x = x0 + i * step; layers.push({ input: sh, left: x - 20 + 6, top: y0 - 20 + 8 }, { input: order[i], left: x, top: y0 }); }
  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(layers).png({ compressionLevel: 9 }).toFile(`${OUT}/pack-${n}.png`);
  console.log(`pack-${n}.png 480x400 (${order.length} cans)`);
}

// ── v2 (Bernat, 2026-12-08): the picnic photo is the background of the first section; the can cards of hemp-ban come
// back (10mg, 5mg) plus a variety pack card.
//   hero-bg.jpg   Bernat's picnic shot (src-picnic.webp, 1333x2000: two friends toasting with Infused cans, two cans
//                 on the blanket), top 200 rows of sky trimmed, 1200x1620, set between a solid forest band above
//                 (the headline sits on it) and one below (the text and button), each fading into the photo.
//                 1200x2520 (600x1260).
//   variety.png   two REAL 10mg cans for the variety pack card, Peach Ginger behind and Citrus Mango in front, 2x
{
  const FOREST = [0x00, 0x4D, 0x27], W = 1200, T = 600, P = 1620, B = 300, H = T + P + B;
  const photo = await sharp('exports/klaviyo/thc-3days/src-picnic.webp').extract({ left: 0, top: 200, width: 1333, height: 1800 }).resize({ width: W, height: P }).removeAlpha().raw().toBuffer();
  const out = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const o = (y * W + x) * 3;
    if (y < T || y >= T + P) { out[o] = FOREST[0]; out[o + 1] = FOREST[1]; out[o + 2] = FOREST[2]; continue; }
    const py = y - T, i = (py * W + x) * 3;
    const tt = py / P; // fade the photo's first 22% and last 26% into the forest bands
    const k = tt < 0.22 ? Math.pow(1 - tt / 0.22, 1.2) : tt > 0.74 ? Math.pow((tt - 0.74) / 0.26, 1.2) : 0;
    for (let c = 0; c < 3; c++) out[o + c] = Math.round(photo[i + c] * (1 - k) + FOREST[c] * k);
  }
  await sharp(out, { raw: { width: W, height: H, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(`${OUT}/hero-bg.jpg`);
  console.log(`hero-bg.jpg ${W}x${H} (600x${H / 2})`);
}
{
  const h = 500;
  const front = await sharp(await sharp('public/product/can-citrus-mango-10mg-packshot.png').trim({ threshold: 2 }).toBuffer()).resize({ height: h }).png().toBuffer();
  const back = await sharp(await sharp('public/product/can-peach-ginger-10mg-packshot.png').trim({ threshold: 2 }).toBuffer()).resize({ height: h - 40 }).png().toBuffer();
  const fw = (await sharp(front).metadata()).width, bw = (await sharp(back).metadata()).width;
  const W = fw + 70, H = h + 20;
  await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: back, left: W - bw, top: 0 }, { input: front, left: 0, top: H - h }]).png({ compressionLevel: 9 }).toFile(`${OUT}/variety.png`);
  console.log(`variety.png ${W}x${H}`);
}
