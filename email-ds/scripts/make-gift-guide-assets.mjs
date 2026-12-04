// Art for the Holiday Gift Guide (Mate Latte Starter Kits), Dec 2026.
//   hero.jpg     a holiday flat-lay on forest linen (gifts in kraft paper and gold ribbon, pine, two lattes;
//                Higgsfield gpt_image_2_6, src-holiday-hf.png 1792x2240, generated WITHOUT packaging) with the REAL
//                Mate Latte pouch packshot composited into its empty patch, with a soft shadow (design memory:
//                the product is never AI-rendered). Top 200 rows trimmed; 1200 wide; its top fades into the
//                linen's own green, which the headline rows above sit on.
//   ico-*.png    the brand's forest line icons, 112px (56 in the email)
//   colors.json  the linen green
// Usage: node scripts/make-gift-guide-assets.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const DIR = 'exports/klaviyo/gift-guide', OUT = `${DIR}/img`;
fs.mkdirSync(OUT, { recursive: true });
const jpg = { quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' };
const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();

{
  // 1 · the real pouch, rotated a touch so it lies naturally in the flat-lay, with a soft shadow
  const PH = 880;
  const pouch = await sharp('public/product/pouch-mate-latte-vanilla-packshot-corrected.png').resize({ height: PH })
    .rotate(-7, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  const pm = await sharp(pouch).metadata();
  const alpha = await sharp(pouch).extractChannel('alpha').toBuffer();
  const shadow = await sharp({ create: { width: pm.width, height: pm.height, channels: 3, background: '#000000' } })
    .joinChannel(await sharp(alpha).linear(0.5, 0).toBuffer()).png().toBuffer();
  const shadowBlur = await sharp(shadow).extend({ top: 60, bottom: 60, left: 60, right: 60, background: { r: 0, g: 0, b: 0, alpha: 0 } }).blur(26).png().toBuffer();
  const X = 170, Y = 1170;
  const scene = await sharp(`${DIR}/src-holiday-hf.png`).removeAlpha()
    .composite([{ input: shadowBlur, left: X - 60 + 26, top: Y - 60 + 34 }, { input: pouch, left: X, top: Y }])
    .png().toBuffer();
  // 2 · trim the top, 1200 wide, fade the top into the linen green
  const W = 1200, H = Math.round((2240 - 200) * W / 1792);
  const { data } = await sharp(scene).extract({ left: 0, top: 200, width: 1792, height: 2040 }).resize({ width: W, height: H }).raw().toBuffer({ resolveWithObject: true });
  const c = [0, 0, 0]; let n = 0;
  for (let y = 10; y < 70; y++) for (let x = 200; x < W - 200; x++) { for (let k = 0; k < 3; k++) c[k] += data[(y * W + x) * 3 + k]; n++; }
  const linen = c.map((v) => v / n);
  const F = Math.round(H * 0.1);
  for (let y = 0; y < F; y++) { const t = y / F, k = 1 - t * t * (3 - 2 * t); for (let x = 0; x < W; x++) for (let j = 0; j < 3; j++) { const i = (y * W + x) * 3 + j; data[i] = Math.round(data[i] * (1 - k) + linen[j] * k); } }
  const Hc = H % 2 ? H - 1 : H;
  await sharp(data, { raw: { width: W, height: H, channels: 3 } }).extract({ left: 0, top: 0, width: W, height: Hc }).jpeg(jpg).toFile(`${OUT}/hero.jpg`);
  fs.writeFileSync(`${DIR}/colors.json`, JSON.stringify({ linen: hex(linen), heroH: Hc / 2 }, null, 2) + '\n');
  console.log(`hero.jpg ${W}x${Hc} (600x${Hc / 2}), linen ${hex(linen)}`);
}
for (const k of ['hot', 'yerba-mate', 'lions-mane', 'no-cane-sugar']) {
  await sharp(`public/brand/icons/${k}-forest.png`).resize(112, 112, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${OUT}/ico-${k}.png`);
}
console.log('icons: ico-hot, ico-yerba-mate, ico-lions-mane, ico-no-cane-sugar');
