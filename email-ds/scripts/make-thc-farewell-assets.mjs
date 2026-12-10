// Art for "Farewell to our THC drinks" (last day before the Dec 11 THC ban, 40% off), Dec 10 2026.
//   hero.jpg   a golden-hour 3D product stage (Higgsfield gpt_image_2_6, src-stage-hf.png 1792x2240: two travertine
//              pedestals, floating citrus / mango / peach / ginger / mint, deep green sky), generated WITHOUT any
//              product, with the REAL 10mg can packshots set on the pedestals (Citrus Mango on the tall one,
//              Peach Ginger on the short one): warmed a touch to the scene's light, a cast shadow to the left (the
//              light comes from the upper right) and a contact shadow. Top 400 source rows cropped (v2). 1200x1232 (600x616).
// Usage: node scripts/make-thc-farewell-assets.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const DIR = 'exports/klaviyo/thc-farewell', OUT = `${DIR}/img`;
fs.mkdirSync(OUT, { recursive: true });

const can = async (f, h) => {
  const trimmed = await sharp(`public/product/${f}`).trim({ threshold: 2 }).resize({ height: h }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { data, info } = trimmed;
  for (let i = 0; i < data.length; i += 4) { data[i] = Math.min(255, Math.round(data[i] * 1.04)); data[i + 1] = Math.round(data[i + 1] * 0.99); data[i + 2] = Math.round(data[i + 2] * 0.9); }
  return { buf: await sharp(data, { raw: info }).png().toBuffer(), w: info.width, h: info.height };
};
const ellipse = (w, h, a) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 4}" ry="${h / 2 - 4}" fill="black" fill-opacity="${a}"/></svg>`);

const layers = [];
// [file, can height, centre x, base y (the pedestal's top surface)]
for (const [f, h, cx, by] of [['can-citrus-mango-10mg-packshot.png', 900, 590, 1548], ['can-peach-ginger-10mg-packshot.png', 820, 1213, 1728]]) {
  const c = await can(f, h);
  const left = Math.round(cx - c.w / 2), top = by - c.h;
  // a long soft cast shadow to the left on the pedestal top, then a tight contact shadow under the can
  layers.push({ input: await sharp(ellipse(Math.round(c.w * 1.9), 120, 0.38)).blur(22).png().toBuffer(), left: left - Math.round(c.w * 0.95), top: by - 66 });
  layers.push({ input: await sharp(ellipse(Math.round(c.w * 1.15), 60, 0.55)).blur(10).png().toBuffer(), left: left - Math.round(c.w * 0.07), top: by - 34 });
  layers.push({ input: c.buf, left, top });
}
// composite at full size first (sharp resizes before it composites within one pipeline), then scale
const full = await sharp(`${DIR}/src-stage-hf.png`).removeAlpha().composite(layers).png().toBuffer();
// v2 (Bernat, 2026-12-10): less gap between the headline and the cans, so the empty green sky above them is cropped:
// the top 400 source rows go (the Citrus Mango can's top then sits about 83px into the 600-wide image)
const CROP = 400;
const cropped = await sharp(full).extract({ left: 0, top: CROP, width: 1792, height: 2240 - CROP }).png().toBuffer();
const H = Math.round(1200 * (2240 - CROP) / 1792); // 1232
// the top 100 rows melt into the flat #13301B of the headline block above, so the two meet without a seam
const TOP = '#13301B';
const melt = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="100"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${TOP}" stop-opacity="1"/><stop offset="1" stop-color="${TOP}" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="100" fill="url(#g)"/></svg>`);
const scaled = await sharp(cropped).resize(1200, H).png().toBuffer();
await sharp(scaled).composite([{ input: melt, left: 0, top: 0 }]).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(`${OUT}/hero.jpg`);
console.log(`hero.jpg 1200x${H} (600x${H / 2})`);
