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
