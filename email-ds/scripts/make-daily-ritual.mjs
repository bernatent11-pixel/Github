// Campaign · "Your clean-energy day": the Mate Latte for mornings, the Lion's Mane cans for on the go
//
// Job (Bernat, 2026-12-16): a daily-routine email presenting the two clean alternatives for clean energy and
// focus. The Mate Latte to start the day, the Lion's Mane cans for the rest of it, on the go. Interactive,
// educational and lifestyle.
//   0  forest strip: Mate Latte for mornings · Lion's Mane cans for on the go
//   1  hero on the scene's wall colour: logo, "From your first sip / to your last lap.", the paragraph, "Shop your day",
//      then the ecosystem image (v2: the real pouch and three cans on a morning counter, lattes on one side, the
//      gym bag on the other; see make-daily-ritual-assets.mjs)
//   2  forest, INTERACTIVE: "What does your day look like?", the pouch-and-can graphic (v2), six tappable moments,
//      each with its product cutout, answering with its drink and linking to it (hover lift on desktop), "Try both"
//   3  cream, LIFESTYLE + EDUCATION: one clean-energy day, 7:00 AM / 10:00 AM / 1:00 PM / 5:30 PM (v2): a big lifestyle
//      photo beside each stop, sides alternating, with brand-icon pills for what's in it, "Build my day"
//   4  forest, EDUCATION: "Same clean energy, two ways", the two side by side (packshots, then caffeine, Lion's
//      Mane, L-theanine, calories, sugar, format, flavors), what both share, a button under each
//   5  gold, OFFER: the two Starter Kits (subscribe and save on the first box), a button each; the money-back line
//   footer on cream
// Every section ends in a sales button (design memory, 2026-11-24).
//
// Facts (milonga.life, 2026-12-16)
//   Mate Latte: creamy vanilla latte, organic yerba mate, 100mg natural caffeine, 500mg Lion's Mane, 200mg
//   L-theanine, 90 calories, 3g sugar, dairy-free, no artificial sweeteners; 2.5 tbsp in 8oz hot or cold water or
//   milk, 30 seconds. Subscribe: 30 lattes $62.98 -> $40.94 first box (35% off, plan 8837562678), then $44.09 a
//   month; free frother with 30 or 60. Skip, change or cancel anytime; 30 days to try it or your money back.
//   Lion's Mane cans: 12 fl oz, 100mg natural caffeine, 1,000mg Lion's Mane, 220mg L-theanine, 20 to 45 calories,
//   2 to 10g sugar (product page), all organic ingredients; Açaí Mint, Citrus Mango, Peach Ginger. Variety 12-pack
//   $50.40 -> $37.80 first pack with subscribe (25% off, plan 6832750902), then $40.32 a month.
// Claims: "clean energy and focus" is Bernat's own brief for this email. Otherwise only the approved lines: steady
// energy without the jitters or the crash; antioxidants and vitamins that support a healthy gut, immune system and
// metabolism. Lion's Mane and L-theanine are named with their doses, no function claims of their own.
//
// Writes exports/klaviyo/daily-ritual/daily-ritual.html (ONE complete HTML email, Klaviyo code template) and
// refine/daily-ritual.html. Usage: node scripts/make-daily-ritual-assets.mjs && node scripts/make-daily-ritual.mjs
import fs from 'node:fs';
import { validate } from './validate-klaviyo-email.mjs';

const OUT = 'exports/klaviyo/daily-ritual';
const K = 'https://cdn.klaviyomail.com/company/TwvSnK/images/';
const hosted = fs.existsSync(`${OUT}/hosted.json`) ? JSON.parse(fs.readFileSync(`${OUT}/hosted.json`, 'utf8')) : {};
const SHARED = {
  'logo-green.png': [`${K}b6a03046-605a-4e87-b22f-a530be1633e3.png`, '../exports/klaviyo/welcome-e1/img/logo-green.png'],
  'mark-green.png': [`${K}0e781634-6907-42f6-b101-3c2c15371a99.png`, '../public/logo/mark-green.png'],
  'bags-30.png': [`${K}7b6e7cd1-ea70-4c06-80c6-dc8d8365da27.png`, '../exports/klaviyo/bf-2026/img/bags-30.png'],
  'cans-lm.png': [`${K}75cbdfff-bfb1-4106-a2c3-a65d9a4b90b3.png`, '../exports/klaviyo/bf-2026/img/cans-lm.png'],
};

export const SUBJECT = 'Your clean-energy day, sorted ☀️';
export const PREHEADER = 'A Mate Latte to start your morning, a Lion’s Mane can for everything after.';

const WALL = '#E4C7A5'; // the hero scene's wall (make-daily-ritual-assets.mjs)
const LEAF = '#057441', FOREST = '#004D27', DEEP = '#00351B', GOLD = '#E3BC62', BEIGE = '#F0EFDF', CREAM = '#F7F4EA', PAPER = '#FBF8EF', INK = '#12331F', SOFT = '#3B5344';
const FONT = "'Montserrat','Helvetica Neue',Helvetica,Arial,sans-serif";
const SERIF = "'Times New Roman',Times,Georgia,serif";
const SITE = 'https://milonga.life';
const utm = (slot) => `utm_source=klaviyo&utm_medium=email&utm_campaign=clean_energy_day&utm_content=${slot}`;
const L = {
  home: `${SITE}/?${utm('logo')}`,
  all: (slot) => `${SITE}/collections/all?${utm(slot)}`,
  latte: (slot) => `${SITE}/products/the-original-mate-latte?${utm(slot)}`,
  latteKit: (slot) => `${SITE}/products/the-original-mate-latte?selling_plan=8837562678&variant=54302750245174&${utm(slot)}`,
  cans: (slot) => `${SITE}/products/lions-mane-variety-pack?${utm(slot)}`,
  cansKit: (slot) => `${SITE}/products/lions-mane-variety-pack?selling_plan=6832750902&variant=54104514625846&${utm(slot)}`,
};

const ent = (s) => s.replace(/’/g, '&rsquo;').replace(/‘/g, '&lsquo;').replace(/“/g, '&ldquo;').replace(/”/g, '&rdquo;').replace(/—/g, '&mdash;').replace(/–/g, '&ndash;');
const amp = (s) => s.replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const nw = (s) => `<span style="white-space:nowrap;">${s}</span>`;

// ── content ──
const MOMENTS = [ // the interactive section: tap the moment that sounds like you; each tile carries its product
  { q: 'Slow start, big mug', a: 'Mate Latte', img: 'tap-mug.png', alt: 'A mug of Mate Latte', href: L.latte('tap_slow_start') },
  { q: 'Out the door by\u00a07', a: 'Lion’s Mane', img: 'tap-can-cm.png', alt: 'A Citrus Mango Lion’s Mane can', href: L.cans('tap_out_the_door') },
  { q: 'Iced latte kind of day', a: 'Mate Latte', img: 'tap-iced.png', alt: 'An iced Mate Latte in a jar', href: L.latte('tap_iced_latte') },
  { q: '2\u00a0PM, deep work', a: 'Lion’s Mane', img: 'tap-can-am.png', alt: 'An Açaí Mint Lion’s Mane can', href: L.cans('tap_deep_work') },
  { q: 'Swapping my café latte', a: 'Mate Latte', img: 'tap-pouch.png', alt: 'The Mate Latte pouch', href: L.latte('tap_cafe_swap') },
  { q: 'Gym bag, last lap', a: 'Lion’s Mane', img: 'tap-can-pg.png', alt: 'A Peach Ginger Lion’s Mane can', href: L.cans('tap_training') },
];
const DAY = [ // the timeline: a big lifestyle photo, then the stop, alternating sides
  { time: '7:00 AM', img: 'd-am.jpg', alt: 'A hand reaching for a Mate Latte pouch on a sunny kitchen counter', title: 'The morning ritual', drink: 'Mate Latte', href: L.latte('day_7am'),
    text: 'Stir 2.5 tablespoons into 8oz of hot or cold milk or water. Creamy vanilla, ready in 30 seconds.', pills: [['hot', 'Hot or iced'], ['yerba-mate', '100mg natural caffeine']] },
  { time: '10:00 AM', img: 'd-mid.jpg', alt: 'A Mate Latte and its pouch held up on a sunny balcony', title: 'Mid-morning', drink: 'Still steady', href: L.latte('day_10am'),
    text: 'No spike and no slump. Real yerba mate keeps your energy steady, without the jitters or the crash.', pills: [['lions-mane', '500mg Lion’s Mane'], ['l-theanine', '200mg L‑theanine']] },
  { time: '1:00 PM', img: 'd-pm.jpg', alt: 'A Citrus Mango Lion’s Mane can beside a laptop', title: 'Desk, errands, the commute', drink: 'Lion’s Mane can', href: L.cans('day_1pm'),
    text: 'Skip the second coffee. Grab a cold can on your way out, ready when you are.', pills: [['lions-mane', '1,000mg Lion’s Mane'], ['l-theanine', '220mg L‑theanine']] },
  { time: '5:30 PM', img: 'd-run.jpg', alt: 'A hand holding a Peach Ginger Lion’s Mane can on a running track', title: 'Training, or round two', drink: 'Lion’s Mane can', href: L.cans('day_530pm'),
    text: 'Light enough for the gym bag: 45 calories or fewer, in Açaí Mint, Citrus Mango or Peach Ginger.', pills: [['iced', 'Ice-cold'], ['yerba-mate', '100mg natural caffeine']] },
];
const SPEC = [ // [label, Mate Latte, Lion's Mane can]
  ['Natural caffeine', '100mg', '100mg'],
  ['Lion’s Mane', '500mg', '1,000mg'],
  ['L‑theanine', '200mg', '220mg'],
  ['Calories', '90', '20–45'],
  ['Sugar', '3g', '2–10g'],
  ['How', 'Hot or iced, 30 seconds', 'Cold, ready to drink'],
  ['Flavors', 'Vanilla', 'Açaí Mint, Citrus Mango, Peach Ginger'],
];
const KITS = [
  { img: 'bags-30.png', w: 240, h: 160, alt: 'Two Mate Latte pouches', name: 'Mate Latte', size: 'Starter Kit · 30 lattes', was: '$62.98', now: '$40.94', off: '35% off your first box',
    then: 'Then $44.09 a month. Free frother included.', href: L.latteKit('kit_latte'), label: 'Start my mornings' },
  { img: 'cans-lm.png', w: 240, h: 160, alt: 'Three Lion’s Mane cans: Açaí Mint, Citrus Mango and Peach Ginger', name: 'Lion’s Mane cans', size: 'Starter Kit · 12 cans', was: '$50.40', now: '$37.80', off: '25% off your first pack',
    then: 'Then $40.32 a month. Four of each flavor.', href: L.cansKit('kit_cans'), label: 'Stock my bag' },
];

const STYLE = `<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700&display=swap');
  table { border-collapse:collapse; }
  img { -ms-interpolation-mode:bicubic; }
  a { color:inherit; }
  .unsub-pill a { color:${FOREST} !important; text-decoration:none !important; }
  .web-view-line a { color:${SOFT} !important; }
  .tap:hover { transform:translateY(-3px); box-shadow:0 10px 0 ${DEEP} !important; }
  .tap { transition:transform .15s ease, box-shadow .15s ease; }
  @media only screen and (max-width:480px) {
    .pad { padding-left:22px !important; padding-right:22px !important; }
    .pad-cards { padding-left:14px !important; padding-right:14px !important; }
    .h-hero { font-size:40px !important; line-height:44px !important; }
    .h-sec { font-size:32px !important; line-height:36px !important; }
    .lead { font-size:16px !important; line-height:24px !important; }
    .col2 { max-width:100% !important; }
    .col2-in { padding:0 0 14px !important; }
    .tap-img { width:60px !important; height:60px !important; }
    .z-col { max-width:100% !important; }
    .z-in { padding:0 4px 16px !important; }
    .z-time { font-size:30px !important; line-height:32px !important; }
    .spec-t { font-size:13px !important; line-height:18px !important; }
    .spec-l { font-size:10px !important; letter-spacing:1px !important; }
    .btn { padding:17px 28px !important; font-size:14px !important; letter-spacing:1.6px !important; }
  }
  @media (prefers-color-scheme: dark) {
    .bg-white { background-color:#FFFFFF !important; }
    .bg-forest { background-color:${FOREST} !important; }
    .bg-cream { background-color:${CREAM} !important; }
    .bg-wall { background-color:${WALL} !important; }
    .bg-gold { background-color:${GOLD} !important; }
  }
</style>`;

const button = (href, label, width, bg = FOREST, ink = BEIGE, shadow = DEEP) => `<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${amp(href)}" style="height:56px;v-text-anchor:middle;width:${width}px;" arcsize="50%" stroke="f" fillcolor="${bg}"><w:anchorlock/><center style="color:${ink};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;letter-spacing:2px;">${label}</center></v:roundrect>
<![endif]--><!--[if !mso]><!-- --><a href="${amp(href)}" target="_blank" class="btn" style="display:inline-block;background-color:${bg};border-radius:999px;padding:20px 36px;font-family:${FONT};font-size:16px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;white-space:nowrap;color:${ink};text-decoration:none;box-shadow:0 4px 0 ${shadow};">${ent(label)}</a><!--<![endif]-->`;
const eyebrow = (t, color = FOREST) => `<div style="font-size:12px;line-height:16px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${color};">${ent(t)}</div>`;
const title = ([a, b], cls, size, color = FOREST, pad = 12) => `<div class="${cls}" style="padding-top:${pad}px;font-family:${SERIF};font-size:${size}px;line-height:${size + 4}px;font-weight:400;color:${color};">${ent(a)}</div>
<div class="${cls}" style="font-family:${SERIF};font-size:${size}px;line-height:${size + 4}px;font-weight:700;font-style:italic;color:${color};">${ent(b)}</div>`;
const lead = (t, color = INK, pad = 14, max = 450) => `<div style="max-width:${max}px;margin:0 auto;"><div class="lead" style="padding-top:${pad}px;font-size:16px;line-height:25px;font-weight:500;color:${color};">${t}</div></div>`;
const row = (bg, cls, style, inner) => `<tr><td class="${cls}" align="center" bgcolor="${bg}" style="background-color:${bg};${style}font-family:${FONT};">
${inner}
</td></tr>`;
const chip = (t, bg, ink, cls = '') => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:separate;"><tr><td class="${cls}" bgcolor="${bg}" style="background-color:${bg};border-radius:999px;padding:6px 12px;font-family:${FONT};font-size:11px;line-height:13px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;white-space:nowrap;color:${ink};">${t}</td></tr></table>`;
// 2-up hybrid columns: side by side from 540px, stacked below
const twoUp = (cells, gap = 7) => `<div style="font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="538" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="269" valign="top"><![endif]-->
${cells.map((c) => `<div class="col2" style="display:inline-block;vertical-align:top;width:100%;max-width:262px;"><div class="col2-in" style="padding:0 ${gap}px 14px;">${c}</div></div>`).join('\n<!--[if mso]></td><td width="269" valign="top"><![endif]-->\n')}
<!--[if mso]></td></tr></table><![endif]-->
</div>`;

// ── 2 · a tappable moment: its product cutout, the moment, the answer ──
const tap = (m, img) => `<a href="${amp(m.href)}" target="_blank" class="tap" style="display:block;background-color:${PAPER};border-radius:18px;padding:10px 14px 10px 10px;text-decoration:none;text-align:left;box-shadow:0 6px 0 ${DEEP};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td width="72" valign="middle" style="width:72px;"><img class="tap-img" src="${img(m.img)}" width="72" height="72" alt="${ent(m.alt)}" style="display:block;width:72px;height:72px;border:0;"></td>
<td valign="middle" style="padding-left:12px;font-family:${FONT};text-align:left;">
<div style="font-size:16px;line-height:21px;font-weight:700;color:${FOREST};">${ent(m.q)}</div>
<div style="padding-top:5px;font-size:11px;line-height:15px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:${LEAF};">${ent(m.a)}&nbsp;&rarr;</div>
</td></tr></table>
</a>`;

// ── 3 · one stop on the day: a big photo and the stop beside it, sides alternating on desktop, photo first on phones ──
const pill = ([k, t], img) => `<div style="display:inline-block;margin:10px 8px 0 0;border:1.5px solid ${FOREST};border-radius:999px;padding:5px 13px 5px 7px;white-space:nowrap;"><img src="${img(`ico-${k}.png`)}" width="22" height="22" alt="" role="presentation" style="display:inline-block;vertical-align:middle;width:22px;height:22px;border:0;"><span style="display:inline-block;vertical-align:middle;padding-left:6px;font-family:${FONT};font-size:12px;line-height:16px;font-weight:700;color:${FOREST};">${ent(t)}</span></div>`;
const stop = (d, i, img) => {
  const flip = i % 2 === 1;
  const photo = `<div class="z-col" dir="ltr" style="display:inline-block;vertical-align:middle;width:100%;max-width:260px;"><div class="z-in" style="padding:0 10px 16px;">
<a href="${amp(d.href)}" target="_blank" style="display:block;"><img src="${img(d.img)}" width="240" height="300" alt="${ent(d.alt)}" style="display:block;margin:0 auto;width:100%;max-width:240px;height:auto;border:0;border-radius:22px;"></a>
</div></div>`;
  const text = `<div class="z-col" dir="ltr" style="display:inline-block;vertical-align:middle;width:100%;max-width:280px;"><div class="z-in" style="padding:0 10px 16px;font-family:${FONT};text-align:left;">
<div class="z-time" style="font-family:${SERIF};font-size:36px;line-height:38px;font-weight:700;font-style:italic;color:${FOREST};">${d.time}</div>
<div style="padding-top:10px;font-size:12px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${LEAF};">${ent(d.title)}</div>
<div style="padding-top:4px;font-family:${SERIF};font-size:24px;line-height:28px;font-weight:400;color:${FOREST};">${ent(d.drink)}</div>
<div style="padding-top:8px;font-size:15px;line-height:22px;font-weight:500;color:${INK};">${ent(d.text)}</div>
<div style="font-size:0;line-height:0;">${d.pills.map((x) => pill(x, img)).join('')}</div>
<div style="padding-top:14px;font-size:13px;line-height:18px;font-weight:700;"><a href="${amp(d.href)}" target="_blank" style="color:${FOREST};text-decoration:underline;">${d.href.includes('lions-mane') ? 'Shop the cans' : 'Shop the Mate Latte'}&nbsp;&rarr;</a></div>
</div></div>`;
  return `<tr><td dir="${flip ? 'rtl' : 'ltr'}" align="center" style="padding:0 0 ${i === DAY.length - 1 ? 0 : 30}px;font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="540" cellpadding="0" cellspacing="0" border="0" align="center" dir="${flip ? 'rtl' : 'ltr'}"><tr><td width="260" valign="middle" dir="ltr"><![endif]-->
${photo}
<!--[if mso]></td><td width="280" valign="middle" dir="ltr"><![endif]-->
${text}
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>`;
};

// ── 4 · the spec rows ──
const specRow = ([l, a, b], i) => `<tr>
<td class="spec-l" width="30%" valign="middle" style="width:30%;padding:12px 8px 12px 0;border-top:1px solid rgba(255,255,255,.16);font-family:${FONT};font-size:11px;line-height:14px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:${GOLD};text-align:left;">${ent(l)}</td>
<td class="spec-t" width="35%" valign="middle" align="center" style="width:35%;padding:12px 6px;border-top:1px solid rgba(255,255,255,.16);font-family:${FONT};font-size:15px;line-height:20px;font-weight:700;color:#FFFFFF;">${ent(a)}</td>
<td class="spec-t" width="35%" valign="middle" align="center" style="width:35%;padding:12px 6px;border-top:1px solid rgba(255,255,255,.16);font-family:${FONT};font-size:15px;line-height:20px;font-weight:700;color:#FFFFFF;">${ent(b)}</td>
</tr>`;
const specHead = (img, src, w, alt, name, when, href) => `<td width="35%" valign="bottom" align="center" style="width:35%;padding:0 6px 16px;font-family:${FONT};">
<a href="${amp(href)}" target="_blank" style="display:block;"><img src="${img(src)}" width="${w}" height="150" alt="${ent(alt)}" style="display:block;margin:0 auto;width:${w}px;max-width:100%;height:auto;border:0;"></a>
<div style="padding-top:12px;font-family:${SERIF};font-size:20px;line-height:23px;font-weight:700;font-style:italic;color:#FFFFFF;">${ent(name)}</div>
<div style="padding-top:4px;font-size:11px;line-height:14px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;color:${GOLD};">${ent(when)}</div>
</td>`;
const smallBtn = (href, label, bg, ink) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:separate;"><tr><td bgcolor="${bg}" style="background-color:${bg};border-radius:999px;font-family:${FONT};font-size:12px;line-height:14px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;"><a href="${amp(href)}" target="_blank" style="display:inline-block;padding:13px 16px;color:${ink};text-decoration:none;">${label} &rarr;</a></td></tr></table>`;

// ── 5 · a Starter Kit card ──
const kit = (k, img) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td align="center" bgcolor="${PAPER}" style="background-color:${PAPER};border-radius:22px;padding:22px 16px 24px;font-family:${FONT};box-shadow:0 10px 24px rgba(60,45,10,.16);">
<a href="${amp(k.href)}" target="_blank" style="display:block;"><img src="${img(k.img)}" width="${k.w}" height="${k.h}" alt="${ent(k.alt)}" style="display:block;margin:0 auto;width:100%;max-width:${k.w}px;height:auto;border:0;"></a>
<div style="padding-top:10px;font-size:11px;line-height:14px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${SOFT};">${ent(k.size)}</div>
<div style="padding-top:4px;font-family:${SERIF};font-size:24px;line-height:28px;font-weight:700;font-style:italic;color:${FOREST};">${ent(k.name)}</div>
<div style="padding-top:10px;font-size:15px;line-height:20px;font-weight:500;color:${SOFT};"><span style="text-decoration:line-through;">${k.was}</span>&nbsp;&nbsp;<span style="font-size:26px;line-height:30px;font-weight:700;color:${FOREST};">${k.now}</span></div>
<div style="padding-top:4px;font-size:12px;line-height:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${LEAF};">${ent(k.off)}</div>
<div style="padding-top:6px;font-size:13px;line-height:19px;font-weight:500;color:${SOFT};">${ent(k.then)}</div>
<div style="padding-top:16px;">${smallBtn(k.href, ent(k.label), FOREST, BEIGE)}</div>
</td></tr></table>`;

function body(img) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" class="bg-white" style="background-color:#FFFFFF;">
<tr><td align="center">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
<table role="presentation" class="wrap" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;margin:0 auto;table-layout:fixed;">

<!-- ── 0 · STRIP ── -->
${row(FOREST, 'pad bg-forest', 'padding:11px 20px;', `<a href="${amp(L.all('strip'))}" target="_blank" style="font-size:12px;line-height:18px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${GOLD};text-decoration:none;">${nw('Mornings: Mate Latte')} &middot; ${nw('On the go: Lion’s Mane &rarr;')}</a>`)}

<!-- ── 1 · HERO: the ecosystem. The headline on the scene's own wall colour, the scene below (the real pouch and
     cans on a morning counter: the lattes on one side, the gym bag on the other) ── -->
${row(WALL, 'pad bg-wall', 'padding:36px 30px 6px;', `<a href="${amp(L.home)}" target="_blank" style="display:block;"><img src="${img('logo-green.png')}" width="68" height="72" alt="Milonga" style="display:block;margin:0 auto;width:68px;height:72px;border:0;"></a>
<div style="padding-top:24px;">${eyebrow('Your clean-energy day')}</div>
${title(['From your first sip', 'to your last lap.'], 'h-hero', 48, FOREST, 10)}
${lead(ent('Two clean swaps for coffee and energy drinks, both made with real yerba mate. A creamy Mate Latte to start your morning, and a cold Lion’s Mane can for everything that comes after. Clean energy and focus,') + ' ' + nw('all day long.'))}
<div style="padding-top:26px;">${button(L.all('hero_button'), 'Shop your day', 280)}</div>`)}
<tr><td class="bg-wall" align="center" bgcolor="${WALL}" style="background-color:${WALL};padding:0;line-height:0;font-size:0;"><a href="${amp(L.all('hero_image'))}" target="_blank" style="display:block;"><img src="${img('hero.jpg')}" width="600" height="465" alt="A Mate Latte pouch and three Lion’s Mane cans on a sunny stone counter, between an iced latte and a hot latte on one side and running shoes, a gym towel and sunglasses on the other" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></a></td></tr>

<!-- ── 2 · INTERACTIVE: tap your moment ── -->
${row(FOREST, 'pad bg-forest', 'padding:54px 40px 0;', `${eyebrow('Tap your moment', GOLD)}
${title(['What does your', 'day look like?'], 'h-sec', 40, '#FFFFFF')}
${lead(ent('Tap the one that sounds like you, and we’ll show you your drink.'), '#DCE8DD', 14, 420)}`)}
<tr><td class="bg-forest" align="center" bgcolor="${FOREST}" style="background-color:${FOREST};padding:18px 0 0;line-height:0;font-size:0;"><a href="${amp(L.all('tap_graphic'))}" target="_blank" style="display:block;"><img src="${img('s2-head.jpg')}" width="600" height="280" alt="The Mate Latte pouch and a Citrus Mango Lion’s Mane can on a gold circle" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></a></td></tr>
<tr><td class="pad-cards bg-forest" align="center" bgcolor="${FOREST}" style="background-color:${FOREST};padding:22px 31px 4px;">
${twoUp(MOMENTS.slice(0, 2).map((m) => tap(m, img)))}
${twoUp(MOMENTS.slice(2, 4).map((m) => tap(m, img)))}
${twoUp(MOMENTS.slice(4, 6).map((m) => tap(m, img)))}
</td></tr>
${row(FOREST, 'pad bg-forest', 'padding:18px 16px 54px;', `<div style="font-size:14px;line-height:20px;font-weight:500;color:#DCE8DD;">${ent('Some days are both. Most are.')}</div>
<div style="padding-top:18px;">${button(L.all('tap_both'), 'Try both', 240, GOLD, FOREST, '#A8822F')}</div>`)}

<!-- ── 3 · A DAY OF CLEAN ENERGY: the timeline ── -->
${row(CREAM, 'pad bg-cream', 'padding:54px 40px 0;', `${eyebrow('A day of clean energy')}
${title(['One morning cup,', 'one can to go.'], 'h-sec', 40)}
${lead(ent('Here’s how it fits into a real day. No 2 PM crash, no jittery third coffee.'), INK, 14, 420)}`)}
<tr><td class="pad-cards bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:38px 20px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;margin:0 auto;">
${DAY.map((d, i) => stop(d, i, img)).join('\n')}
</table>
</td></tr>
${row(CREAM, 'pad bg-cream', 'padding:34px 16px 54px;', button(L.all('day_button'), 'Build my day', 280))}

<!-- ── 4 · SAME CLEAN ENERGY, TWO WAYS ── -->
${row(FOREST, 'pad bg-forest', 'padding:54px 40px 0;', `${eyebrow('Know what’s inside', GOLD)}
${title(['Same clean energy,', 'two ways to drink it.'], 'h-sec', 40, '#FFFFFF')}`)}
<tr><td class="pad-cards bg-forest" align="center" bgcolor="${FOREST}" style="background-color:${FOREST};padding:30px 30px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;max-width:520px;margin:0 auto;">
<tr><td width="30%" style="width:30%;"></td>
${specHead(img, 'cmp-latte.png', 92, 'The Mate Latte vanilla pouch', 'Mate Latte', 'Mornings', L.latte('spec_latte_img'))}
${specHead(img, 'cmp-can.png', 80, 'A Peach Ginger Lion’s Mane can', 'Lion’s Mane can', 'On the go', L.cans('spec_cans_img'))}
</tr>
${SPEC.map(specRow).join('\n')}
<tr><td style="border-top:1px solid rgba(255,255,255,.16);padding-top:18px;"></td>
<td align="center" style="border-top:1px solid rgba(255,255,255,.16);padding:18px 4px 0;">${smallBtn(L.latte('spec_latte'), 'Latte', GOLD, FOREST)}</td>
<td align="center" style="border-top:1px solid rgba(255,255,255,.16);padding:18px 4px 0;">${smallBtn(L.cans('spec_cans'), 'Cans', GOLD, FOREST)}</td></tr>
</table>
</td></tr>
${row(FOREST, 'pad bg-forest', 'padding:34px 40px 54px;', `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;max-width:480px;margin:0 auto;"><tr><td align="center" style="border:1.5px solid ${GOLD};border-radius:20px;padding:22px 20px;font-family:${FONT};">
<div style="font-size:12px;line-height:16px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${GOLD};">What both share</div>
<div style="padding-top:10px;font-size:15px;line-height:23px;font-weight:500;color:#FFFFFF;">${ent('Real yerba mate for steady energy without the jitters or the crash, plus antioxidants and vitamins that support a healthy gut, your immune system and')} ${nw('your metabolism.')}</div>
</td></tr></table>`)}

<!-- ── 5 · START YOUR ROUTINE: the Starter Kits ── -->
${row(GOLD, 'pad bg-gold', 'padding:54px 40px 0;', `${eyebrow('Start your routine')}
${title(['Make it a habit,', 'save on the first box.'], 'h-sec', 40)}
${lead(ent('Subscribe to either one: your first order costs less, and every one after it still comes with a discount. Skip, change or cancel') + ' ' + nw('anytime.'), INK, 14, 420)}`)}
<tr><td class="pad-cards bg-gold" align="center" bgcolor="${GOLD}" style="background-color:${GOLD};padding:30px 31px 6px;">
${twoUp(KITS.map((k) => kit(k, img)))}
</td></tr>
${row(GOLD, 'pad bg-gold', 'padding:10px 40px 54px;', `<div style="font-size:14px;line-height:20px;font-weight:700;color:${FOREST};">${ent('30 days to try it, or your money back.')}</div>`)}

<!-- ── FOOTER ── -->
<tr><td class="bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:48px 30px 40px;font-family:${FONT};color:${FOREST};">
<a href="${amp(L.home)}" target="_blank"><img src="${img('mark-green.png')}" width="61" height="64" alt="Milonga" style="display:block;margin:0 auto;height:64px;width:auto;border:0;"></a>
<div style="padding-top:18px;font-size:14px;font-weight:700;letter-spacing:2px;text-transform:uppercase;"><a href="${amp(L.home)}" target="_blank" style="color:${FOREST};text-decoration:none;">milonga.life</a></div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:18px auto 0;border-collapse:separate;"><tr><td class="unsub-pill" align="center" style="border:1.5px solid ${FOREST};border-radius:999px;padding:10px 24px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${FOREST};">{% unsubscribe 'Unsubscribe' %}</td></tr></table>
<div class="web-view-line" style="padding-top:12px;font-size:11px;font-weight:500;color:${SOFT};">{% web_view %}</div>
<div style="padding-top:18px;font-size:11px;line-height:1.55;font-weight:500;color:${SOFT};">Contains caffeine. These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.</div>
<div style="padding-top:14px;font-size:11px;line-height:1.55;font-weight:700;color:${FOREST};">{{ organization.name }} &middot; {{ organization.full_address }}</div>
</td></tr>

</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>`;
}

const doc = (img) => `<!doctype html>
<html lang="en" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<title>${SUBJECT}</title>
<!--
  CAMPAIGN · YOUR CLEAN-ENERGY DAY (Mate Latte mornings, Lion's Mane cans on the go) · "${SUBJECT}"
  Preview text: ${PREHEADER}
  GENERATED by scripts/make-daily-ritual.mjs. Edit the script, not this file.
-->
${STYLE}
</head>
<body style="margin:0;padding:0;background-color:#FFFFFF;">
${body(img)}
</body>
</html>
`;

const missing = new Set();
const h = (f) => SHARED[f]?.[0] || hosted[f] || (missing.add(f), `MISSING:${f}`);
const full = doc(h);
if (missing.size) console.log('not hosted yet:', [...missing].join(', '), '(paste-ready file not written)');
else {
  const problems = validate(full).filter((p) => p.rule !== 'fragment-only');
  if (problems.length) { console.error(problems); process.exit(1); }
  fs.writeFileSync(`${OUT}/daily-ritual.html`, full);
  console.log('wrote', `${OUT}/daily-ritual.html`, '(validator: pass)');
}
const font = fs.readFileSync('public/fonts/Montserrat.woff2').toString('base64');
const loc = (f) => SHARED[f]?.[1] || `../${OUT}/img/${f}`;
fs.writeFileSync('refine/daily-ritual.html', `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Your clean-energy day · preview</title><style>
@font-face{font-family:Montserrat;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900;font-style:normal}
body{margin:0;background:#FFFFFF;padding:28px 0 60px}
.inbox{width:600px;max-width:calc(100% - 24px);margin:0 auto 18px;font-family:Montserrat,Arial,sans-serif}
.inbox .lab{font-size:10px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#8A8A8A;margin-bottom:8px}
.inbox .row{background:#fff;border:1px solid #E2E2E2;border-radius:12px;padding:13px 16px;display:grid;grid-template-columns:36px 1fr;column-gap:12px;align-items:center}
.inbox .av{grid-row:1/span 2;width:36px;height:36px;border-radius:50%;background:#004D27;color:#F0EFDF;display:grid;place-items:center;font-weight:900;font-size:13px}
.inbox .from{font-weight:700;font-size:13px;color:#12331F}.inbox .from span{font-weight:400;color:#808080}
.inbox .sub{font-size:13px;line-height:1.4;color:#12331F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.inbox .sub b{font-weight:700}.inbox .sub span{color:#6b6b6b}
</style>${STYLE}</head><body>
<div class="inbox"><div class="lab">Inbox preview</div><div class="row"><div class="av">M</div>
<div class="from">Milonga <span>&lt;connect@milonga.life&gt;</span></div>
<div class="sub"><b>${SUBJECT}</b> <span>&mdash; ${ent(PREHEADER)}</span></div></div></div>
${body(loc)}
</body></html>`);
console.log('wrote refine/daily-ritual.html');
