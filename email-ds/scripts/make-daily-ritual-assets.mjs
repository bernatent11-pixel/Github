// Art for "Your clean-energy day" (Mate Latte mornings, Lion's Mane cans on the go), Dec 2026.
// All real brand photography and real packshots; nothing generated.
//   hero-am.jpg   the morning: two lattes and the pouch on a sunlit counter (latte-counter.jpg), 3:4, 540x720 (270x360)
//   hero-pm.jpg   on the go: a hand lifting a Citrus Mango Lion's Mane can (can-citrus-mango-hand.jpg), 3:4, 540x720
//   t-am.jpg      timeline 7:00 AM: the kitchen-counter pour (kitchen-morning.jpg), square 192 (96)
//   t-pm.jpg      timeline 1:00 PM: the can beside the laptop (can-citrus-mango-desk.jpg), square 192
//   t-run.jpg     timeline 5:30 PM: the Peach Ginger can on the running track, square 192
//   cmp-latte.png the Mate Latte pouch packshot, trimmed, 300 tall (150)
//   cmp-can.png   the Peach Ginger Lion's Mane can packshot, trimmed, 300 tall (150)
// Usage: node scripts/make-daily-ritual-assets.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const P = 'public/product', OUT = 'exports/klaviyo/daily-ritual/img';
fs.mkdirSync(OUT, { recursive: true });
const jpg = { quality: 84, mozjpeg: true, chromaSubsampling: '4:4:4' };

// crop a box (fractions of the source) and resize to w x h
const crop = async (f, [x, y, cw, ch], w, h, out) => {
  const m = await sharp(`${P}/${f}`).metadata();
  await sharp(`${P}/${f}`).extract({ left: Math.round(x * m.width), top: Math.round(y * m.height), width: Math.round(cw * m.width), height: Math.round(ch * m.height) })
    .resize(w, h, { fit: 'cover' }).jpeg(jpg).toFile(`${OUT}/${out}`);
  console.log(out, `${w}x${h}`);
};
// latte-counter 1400x2101: the lattes and pouch sit in the middle; a 3:4 box around them
await crop('latte-counter.jpg', [0, 0.1, 1, 1400 / 2101 * 4 / 3], 540, 720, 'hero-am.jpg');
// can-citrus-mango-hand 1493x2000 is already 3:4
await crop('can-citrus-mango-hand.jpg', [0, 0, 1, 1], 540, 720, 'hero-pm.jpg');
await crop('kitchen-morning.jpg', [0, 0.3, 1, 1300 / 1950], 192, 192, 't-am.jpg');
await crop('can-citrus-mango-desk.jpg', [0.25, 0.22, 0.75, 0.75 * 1333 / 2000], 192, 192, 't-pm.jpg');
await crop('can-peach-ginger-track-circle.jpg', [0.1, 0, 0.9, 0.9], 192, 192, 't-run.jpg');

for (const [f, out] of [['pouch-mate-latte-vanilla-packshot-corrected.png', 'cmp-latte.png'], ['can-peach-ginger-energy-packshot.png', 'cmp-can.png']]) {
  await sharp(`${P}/${f}`).trim({ threshold: 2 }).resize({ height: 300 }).png({ compressionLevel: 9 }).toFile(`${OUT}/${out}`);
  const m = await sharp(`${OUT}/${out}`).metadata();
  console.log(out, `${m.width}x${m.height}`);
}
