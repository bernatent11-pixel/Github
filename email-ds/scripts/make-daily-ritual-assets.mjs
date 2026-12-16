// Art for "Your clean-energy day" (Mate Latte mornings, Lion's Mane cans on the go), Dec 2026.
// v2 (Bernat, 2026-12-16): one ecosystem image for the opener, a more graphic tap section with product cutouts,
// and a bigger, more lifestyle timeline with brand icons.
//
//   hero.jpg      the ecosystem: a Higgsfield scene generated WITHOUT any product (src/scene-hf.png, gpt_image_2_6,
//                 1792x2240: a travertine counter at golden morning light, an iced latte, a hot latte and oranges on
//                 the left, sneakers, earbuds, keys, sunglasses, a gym towel and a tote on the right, the middle left
//                 empty), with the REAL packshots set on the counter: the Mate Latte pouch, then three Lion's Mane cans
//                 (Citrus Mango and Peach Ginger in front, Açaí Mint behind to the right). The cans' packshots lean 12°, so they
//                 are stood upright first. Each gets a contact shadow and a soft cast shadow to the right (the light
//                 comes from the left), and a touch of the scene's warmth. The top melts into the wall colour (WALL),
//                 which is the opener's background, so the headline sits on the same wall.
//   s2-head.jpg   the tap section's graphic: the pouch and a Citrus Mango can on a gold disc, on forest. 1200x560
//   tap-*.png     six transparent cutouts for the tap tiles (a latte mug, an iced latte, the pouch, three cans), 200x200
//   d-*.jpg       timeline photos, 4:5, 520x650 (260x325): kitchen pour, balcony latte, desk can, track can
//   ico-*.png     brand line icons in forest, 64x64 (32)
// Usage: node scripts/make-daily-ritual-assets.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const P = 'public/product', DIR = 'exports/klaviyo/daily-ritual', OUT = `${DIR}/img`;
fs.mkdirSync(OUT, { recursive: true });
const jpg = { quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' };
export const WALL = '#E4C7A5'; // the wall, sampled right of the leaf shadows at the crop line

// a cutout's silhouette in black at `op`, blurred: a shadow
const silhouette = async (buf, blur, op) => {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) { data[i] = data[i + 1] = data[i + 2] = 0; data[i + 3] = Math.round(data[i + 3] * op); }
  const s = sharp(data, { raw: info }); return (blur ? s.blur(blur) : s).png().toBuffer();
};
// trimmed packshot at height h, optionally rotated upright, warmed a touch
const shot = async (f, h, rot = 0, warm = true) => {
  let img = sharp(`${P}/${f}`).trim({ threshold: 2 });
  if (rot) img = sharp(await img.rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()).trim({ threshold: 2 });
  const { data, info } = await img.resize({ height: h }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  if (warm) for (let i = 0; i < data.length; i += 4) { data[i] = Math.min(255, Math.round(data[i] * 1.03)); data[i + 2] = Math.round(data[i + 2] * 0.94); }
  return { buf: await sharp(data, { raw: info }).png().toBuffer(), w: info.width, h: info.height };
};
const ellipse = (w, h, a) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><ellipse cx="${w / 2}" cy="${h / 2}" rx="${w / 2 - 4}" ry="${h / 2 - 4}" fill="black" fill-opacity="${a}"/></svg>`);

// ── hero ──
{
  const layers = [];
  // [file, height, centre x, base y, rotation] in the 1792x2240 scene; back to front
  const items = [
    ['pouch-mate-latte-vanilla-packshot-corrected.png', 660, 770, 1560, 0],
    ['can-acai-mint-energy-packshot.png', 420, 1320, 1530, -12.2],
    ['can-citrus-mango-energy-packshot.png', 470, 1000, 1615, -12.2],
    ['can-peach-ginger-energy-packshot.png', 470, 1170, 1660, -12.2],
  ];
  for (const [f, h, cx, by, rot] of items) {
    const c = await shot(f, h, rot);
    const left = Math.round(cx - c.w / 2), top = by - c.h;
    // cast shadow: the silhouette squashed flat and pushed right along the counter
    const flat = await sharp(await silhouette(c.buf, 0, 0.32)).resize(Math.round(c.w * 1.6), Math.round(c.h * 0.16), { fit: 'fill' }).blur(14).png().toBuffer();
    layers.push({ input: flat, left: left + Math.round(c.w * 0.35), top: by - Math.round(c.h * 0.1) });
    layers.push({ input: await sharp(ellipse(Math.round(c.w * 1.08), 46, 0.5)).blur(8).png().toBuffer(), left: left - Math.round(c.w * 0.04), top: by - 26 });
    layers.push({ input: c.buf, left, top });
  }
  const full = await sharp(`${DIR}/src/scene-hf.png`).removeAlpha().composite(layers).png().toBuffer();
  // keep the counter, lose most of the empty wall (the headline sits on the wall colour above it) and the cabinet
  const Y0 = 660, Y1 = 2049;
  const H = Math.round(1200 * (Y1 - Y0) / 1792);
  const scaled = await sharp(full).extract({ left: 0, top: Y0, width: 1792, height: Y1 - Y0 }).resize(1200, H).png().toBuffer();
  const melt = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="120"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${WALL}" stop-opacity="1"/><stop offset="1" stop-color="${WALL}" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="120" fill="url(#g)"/></svg>`);
  await sharp(scaled).composite([{ input: melt, left: 0, top: 0 }]).jpeg(jpg).toFile(`${OUT}/hero.jpg`);
  console.log(`hero.jpg 1200x${H} (600x${H / 2})`);
}

// ── section 2 graphic ──
{
  const W = 1200, H = 560;
  const disc = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#F6DE97"/><stop offset=".7" stop-color="#E3BC62"/><stop offset="1" stop-color="#C9A24E"/></radialGradient></defs><circle cx="600" cy="300" r="240" fill="url(#g)"/><circle cx="600" cy="300" r="282" fill="none" stroke="#E3BC62" stroke-opacity=".4" stroke-width="2"/><circle cx="600" cy="300" r="322" fill="none" stroke="#E3BC62" stroke-opacity=".18" stroke-width="2"/></svg>`);
  const pouch = await shot('pouch-mate-latte-vanilla-packshot-corrected.png', 450, 0, false);
  const can = await shot('can-citrus-mango-energy-packshot.png', 430, 0, false);
  const px = 600 - pouch.w + 50, py = 525 - pouch.h, cx = 575, cy = 540 - can.h;
  await sharp({ create: { width: W, height: H, channels: 3, background: '#004D27' } }).composite([
    { input: disc, left: 0, top: 0 },
    { input: await silhouette(pouch.buf, 20, 0.5), left: px + 18, top: py + 24 },
    { input: pouch.buf, left: px, top: py },
    { input: await silhouette(can.buf, 18, 0.55), left: cx + 16, top: cy + 22 },
    { input: can.buf, left: cx, top: cy },
  ]).jpeg(jpg).toFile(`${OUT}/s2-head.jpg`);
  console.log('s2-head.jpg 1200x560');
}

// ── tap tile cutouts: 200x200 transparent, the product sitting on a soft disc ──
for (const [out, f, h, rot, disc] of [
  ['tap-mug.png', 'latte-cup-top.png', 170, 0, '#E3BC62'],
  ['tap-iced.png', 'iced-hand-cutout.png', 180, 0, '#E3BC62'],
  ['tap-pouch.png', 'pouch-mate-latte-vanilla-packshot-corrected.png', 184, 0, '#E3BC62'],
  ['tap-can-cm.png', 'can-citrus-mango-energy-packshot.png', 190, 0, '#BFE0C4'],
  ['tap-can-am.png', 'can-acai-mint-energy-packshot.png', 190, 0, '#BFE0C4'],
  ['tap-can-pg.png', 'can-peach-ginger-energy-packshot.png', 190, 0, '#BFE0C4'],
]) {
  const c = await shot(f, h, rot, false);
  const w = Math.min(c.w, 196);
  const prod = c.w > 196 ? await sharp(c.buf).resize({ width: 196 }).png().toBuffer() : c.buf;
  const ph = (await sharp(prod).metadata()).height;
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><circle cx="100" cy="112" r="78" fill="${disc}"/></svg>`);
  await sharp({ create: { width: 200, height: 200, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite([
    { input: bg, left: 0, top: 0 },
    { input: await silhouette(prod, 8, 0.28), left: Math.round(100 - w / 2) + 6, top: 200 - ph + 4 > 0 ? Math.round((200 - ph) / 2) + 8 : 8 },
    { input: prod, left: Math.round(100 - w / 2), top: Math.max(0, Math.round((200 - ph) / 2)) },
  ]).png({ compressionLevel: 9 }).toFile(`${OUT}/${out}`);
  console.log(out);
}

// ── timeline photos, 4:5 ──
const crop = async (f, [x, y, cw], out) => {
  const m = await sharp(`${P}/${f}`).metadata();
  const W = Math.round(cw * m.width), H = Math.round(W * 5 / 4);
  await sharp(`${P}/${f}`).extract({ left: Math.round(x * m.width), top: Math.min(Math.round(y * m.height), m.height - H), width: W, height: H })
    .resize(520, 650).jpeg(jpg).toFile(`${OUT}/${out}`);
  console.log(out, '520x650');
};
await crop('kitchen-morning.jpg', [0, 0.18, 1], 'd-am.jpg');
await crop('vs-balcony.jpg', [0, 0.2, 1], 'd-mid.jpg');
await crop('can-citrus-mango-desk.jpg', [0.15, 0.12, 0.85], 'd-pm.jpg');
await crop('can-peach-ginger-track-circle.jpg', [0.1, 0, 0.72], 'd-run.jpg');

// ── icons ──
for (const k of ['hot', 'iced', 'yerba-mate', 'lions-mane', 'l-theanine', 'gluten-dairy-free']) {
  await sharp(`public/brand/icons/${k}-forest.png`).trim({ threshold: 2 }).resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(`${OUT}/ico-${k}.png`);
}
console.log('icons');
