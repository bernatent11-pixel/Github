// Campaign · Infused cans (21+) · "The THC ban is in 3 days" (send Tue Dec 8, 2026; the ban date Bernat gives is Dec 11)
//
// Follow-up to hemp-ban (the first announcement). Job (Bernat, 2026-12-08): the THC drinks will most likely be
// banned after December 11, so grab as many as you can.
//   0  gold strip: Final days · The THC ban starts December 11
//   1  forest: the big "3 days until the THC ban." beside the Citrus Mango mocktail, the why, "Stock up now"
//   2  cream: the packs (Regular 10mg variety packs, the only Infused still in stock), 12 / 24 / 48 cans growing in
//      the art, price and price per can, a button each; the sold-out note; "Shop all Infused"
//   3  gold: the bundle builder tiers and what two 48-packs unlock, "Build my bundle"
//   footer on cream, 21+ line
// Every section ends in a sales button (design memory, 2026-11-24).
// Wording: THC named, as in hemp-ban (Bernat's exception for these emails); never cannabis or weed. "Most likely"
// for what happens after the 11th: nothing is certain until it takes effect.
// Facts (milonga.life, 2026-12-08): Regular 10mg variety packs 12 $78, 24 $149, 48 $285 (Citrus Mango + Peach
// Ginger); Açaí Mint and every Light 5mg sold out. No one-time discount live on the cans. Bundle builder includes
// them: $45+ free shipping, $120+ $15 off, $200+ $30 off, $500+ $100 off. Subscriptions deliberately left out.
//
// Writes exports/klaviyo/thc-3days/thc-3days.html (ONE complete HTML email, Klaviyo code template) and
// refine/thc-3days.html. Usage: node scripts/make-thc-3days-assets.mjs && node scripts/make-thc-3days.mjs
import fs from 'node:fs';
import { validate } from './validate-klaviyo-email.mjs';

const OUT = 'exports/klaviyo/thc-3days';
const K = 'https://cdn.klaviyomail.com/company/TwvSnK/images/';
const hosted = fs.existsSync(`${OUT}/hosted.json`) ? JSON.parse(fs.readFileSync(`${OUT}/hosted.json`, 'utf8')) : {};
const SHARED = {
  'logo-white.png': [`${K}49619f06-6898-4fee-a4f2-8e0b6387ea5b.png`, '../exports/klaviyo/pp1-e1/img/logo-white.png'],
  'mark-green.png': [`${K}0e781634-6907-42f6-b101-3c2c15371a99.png`, '../public/logo/mark-green.png'],
};

export const SUBJECT = '3 days left to stock up ⏳';
export const PREHEADER = 'The THC ban starts December 11. After that, our Infused cans will most likely be gone.';

const FOREST = '#004D27', DEEP = '#00351B', GOLD = '#E3BC62', BEIGE = '#F0EFDF', CREAM = '#F7F4EA', PAPER = '#FBF8EF', INK = '#12331F', SOFT = '#3B5344';
const FONT = "'Montserrat','Helvetica Neue',Helvetica,Arial,sans-serif";
const SERIF = "'Times New Roman',Times,Georgia,serif";
const SHINE = 'background-color:#D2A346;background-image:linear-gradient(135deg,#F8E79A 0%,#E6BE5A 28%,#C48F2C 55%,#EFD27C 80%,#D5A84A 100%);';
const SITE = 'https://milonga.life';
const utm = (slot) => `utm_source=klaviyo&utm_medium=email&utm_campaign=thc_ban_3days&utm_content=${slot}`;
const L = {
  home: `${SITE}/?${utm('logo')}`,
  shop: (slot) => `${SITE}/collections/cannabis-infused-yerba-mate?${utm(slot)}`,
  pack: (v, slot) => `${SITE}/products/variety?variant=${v}&${utm(slot)}`,
  bundle: (slot) => `${SITE}/pages/bundle-builder?${utm(slot)}`,
};

const ent = (s) => s.replace(/’/g, '&rsquo;').replace(/‘/g, '&lsquo;').replace(/“/g, '&ldquo;').replace(/”/g, '&rdquo;').replace(/—/g, '&mdash;').replace(/–/g, '&ndash;');
const amp = (s) => s.replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const nw = (s) => `<span style="white-space:nowrap;">${s}</span>`;

const PACKS = [
  { n: 12, v: '49967518810422', tag: 'Weekends sorted', price: '$78', per: '$6.50 a can' },
  { n: 24, v: '49967518843190', tag: 'A month of nights', price: '$149', per: '$6.21 a can' },
  { n: 48, v: '53054902829366', tag: 'Best price per can', price: '$285', per: '$5.94 a can', best: true },
];
const TIERS = [['$45+', 'Free shipping'], ['$120+', '$15 off'], ['$200+', '$30 off'], ['$500+', '$100 off']];

const STYLE = `<style>
  @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700&display=swap');
  table { border-collapse:collapse; }
  img { -ms-interpolation-mode:bicubic; }
  a { color:inherit; }
  .unsub-pill a { color:${FOREST} !important; text-decoration:none !important; }
  .web-view-line a { color:${SOFT} !important; }
  @media only screen and (max-width:480px) {
    .pad { padding-left:22px !important; padding-right:22px !important; }
    .pad-cards { padding-left:14px !important; padding-right:14px !important; }
    .hero-logo { width:68px !important; height:72px !important; }
    .big { font-size:96px !important; line-height:92px !important; }
    .h-hero { font-size:38px !important; line-height:41px !important; }
    .h-sec { font-size:32px !important; line-height:36px !important; }
    .lead { font-size:15px !important; line-height:23px !important; }
    .h-col, .p-col { max-width:100% !important; }
    .h-in { padding:0 0 22px !important; text-align:center !important; }
    .h-in div { text-align:center !important; }
    .p-img { width:240px !important; }
    .tier-col { width:50% !important; max-width:50% !important; }
    .tier-in { padding:0 5px 10px !important; }
    .btn { padding:17px 28px !important; font-size:14px !important; letter-spacing:1.6px !important; }
  }
  @media (prefers-color-scheme: dark) {
    .bg-white { background-color:#FFFFFF !important; }
    .bg-forest { background-color:${FOREST} !important; }
    .bg-cream { background-color:${CREAM} !important; }
    .bg-gold { background-color:${GOLD} !important; }
  }
</style>`;

const button = (href, label, width, bg = FOREST, ink = BEIGE, shadow = DEEP) => `<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${amp(href)}" style="height:56px;v-text-anchor:middle;width:${width}px;" arcsize="50%" stroke="f" fillcolor="${bg}"><w:anchorlock/><center style="color:${ink};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;letter-spacing:2px;">${label}</center></v:roundrect>
<![endif]--><!--[if !mso]><!-- --><a href="${amp(href)}" target="_blank" class="btn" style="display:inline-block;background-color:${bg};border-radius:999px;padding:20px 36px;font-family:${FONT};font-size:16px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;white-space:nowrap;color:${ink};text-decoration:none;box-shadow:0 4px 0 ${shadow};">${ent(label)}</a><!--<![endif]-->`;
const eyebrow = (t, color = FOREST) => `<div style="font-size:12px;line-height:16px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${color};">${ent(t)}</div>`;
const title = ([a, b], cls, size, color = FOREST, pad = 12) => `<div class="${cls}" style="padding-top:${pad}px;font-family:${SERIF};font-size:${size}px;line-height:${size + 4}px;font-weight:400;color:${color};">${ent(a)}</div>
<div class="${cls}" style="font-family:${SERIF};font-size:${size}px;line-height:${size + 4}px;font-weight:700;font-style:italic;color:${color};">${ent(b)}</div>`;
const row = (bg, cls, style, inner) => `<tr><td class="${cls}" align="center" bgcolor="${bg}" style="background-color:${bg};${style}font-family:${FONT};">
${inner}
</td></tr>`;

// one pack card (hybrid columns: three across on desktop, stacked on phones and narrow inboxes)
const pack = (p, img) => `<div class="p-col" style="display:inline-block;vertical-align:top;width:100%;max-width:180px;">
<div style="padding:0 6px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td align="center" bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:${p.best ? `2px solid ${FOREST}` : '1px solid #D9D6BE'};border-radius:20px;padding:16px 10px 18px;font-family:${FONT};box-shadow:0 10px 24px rgba(0,60,30,${p.best ? '.16' : '.08'});">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:separate;"><tr><td bgcolor="${p.best ? '#D2A346' : BEIGE}" style="${p.best ? SHINE + 'color:#FFFFFF;text-shadow:0 1px 1px rgba(90,55,10,.5);' : `background-color:${BEIGE};color:${SOFT};`}border-radius:999px;padding:4px 10px;font-family:${FONT};font-size:10px;line-height:13px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;">${ent(p.tag)}</td></tr></table>
<a href="${amp(L.pack(p.v, `pack_${p.n}_art`))}" target="_blank"><img class="p-img" src="${img(`pack-${p.n}.png`)}" width="160" height="133" alt="${p.n} cans of Milonga Infused Regular 10mg" style="display:block;margin:8px auto 4px;width:160px;max-width:100%;height:auto;border:0;"></a>
<div style="font-family:${SERIF};font-size:34px;line-height:36px;font-weight:700;font-style:italic;color:${FOREST};">${p.n} cans</div>
<div style="padding-top:4px;font-size:15px;line-height:20px;font-weight:700;color:${FOREST};">${p.price} <span style="font-size:12px;font-weight:500;color:${SOFT};">&middot; ${p.per}</span></div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:12px auto 0;border-collapse:separate;"><tr><td bgcolor="${FOREST}" style="background-color:${FOREST};border-radius:999px;font-family:${FONT};font-size:12px;line-height:14px;font-weight:700;letter-spacing:1px;text-transform:uppercase;white-space:nowrap;"><a href="${amp(L.pack(p.v, `pack_${p.n}`))}" target="_blank" style="display:inline-block;padding:11px 16px;color:${BEIGE};text-decoration:none;">Grab ${p.n} cans</a></td></tr></table>
</td></tr></table>
</div></div>`;

// one bundle tier: 4 across on desktop, 2 x 2 on phones
const tier = ([spend, reward]) => `<div class="tier-col" style="display:inline-block;vertical-align:top;width:100%;max-width:130px;">
<div class="tier-in" style="padding:0 6px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td align="center" bgcolor="${PAPER}" style="background-color:${PAPER};border-radius:16px;padding:14px 6px;font-family:${FONT};box-shadow:0 6px 14px rgba(90,60,10,.16);">
<div style="font-size:12px;line-height:16px;font-weight:500;color:${SOFT};">${spend}</div>
<div style="padding-top:2px;font-size:15px;line-height:19px;font-weight:700;color:${FOREST};white-space:nowrap;">${reward}</div>
</td></tr></table>
</div></div>`;

function body(img) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" class="bg-white" style="background-color:#FFFFFF;">
<tr><td align="center">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
<table role="presentation" class="wrap" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;margin:0 auto;table-layout:fixed;">

<!-- ── 0 · STRIP ── -->
${row(GOLD, 'pad bg-gold', 'padding:11px 20px;', `<a href="${amp(L.shop('strip'))}" target="_blank" style="font-size:12px;line-height:18px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${FOREST};text-decoration:none;">Final days &middot; <span style="white-space:nowrap;">The THC ban starts Dec 11 &rarr;</span></a>`)}

<!-- ── 1 · 3 DAYS UNTIL THE THC BAN (the big number beside the mocktail; stacked and centred on phones) ── -->
${row(FOREST, 'pad bg-forest', 'padding:34px 30px 0;', `<a href="${amp(L.home)}" target="_blank" style="display:block;"><img class="hero-logo" src="${img('logo-white.png')}" width="85" height="90" alt="Milonga" style="display:block;margin:0 auto;width:85px;height:90px;border:0;"></a>
<div style="padding-top:28px;font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="540" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="300" valign="middle"><![endif]-->
<div class="h-col" style="display:inline-block;vertical-align:middle;width:100%;max-width:300px;text-align:left;font-family:${FONT};">
<div class="h-in" style="padding:0 18px 0 0;text-align:left;">
<div style="font-size:12px;line-height:16px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${GOLD};text-align:left;">Final call</div>
<div class="big" style="padding-top:6px;font-family:${SERIF};font-size:120px;line-height:112px;font-weight:700;font-style:italic;color:${GOLD};text-align:left;">3 days</div>
<div class="h-hero" style="padding-top:8px;font-family:${SERIF};font-size:42px;line-height:45px;font-weight:400;color:#FFFFFF;text-align:left;">until the</div>
<div class="h-hero" style="font-family:${SERIF};font-size:42px;line-height:45px;font-weight:700;font-style:italic;color:#FFFFFF;text-align:left;">THC ban.</div>
</div></div>
<!--[if mso]></td><td width="240" valign="middle"><![endif]-->
<div class="h-col" style="display:inline-block;vertical-align:middle;width:100%;max-width:240px;"><img src="${img('hero.jpg')}" width="230" height="322" alt="A Milonga Infused Citrus Mango can beside a citrus mocktail" style="display:block;margin:0 auto;width:230px;max-width:100%;height:auto;border:0;border-radius:20px;"></div>
<!--[if mso]></td></tr></table><![endif]-->
</div>
<div style="max-width:470px;margin:0 auto;"><div class="lead" style="padding-top:30px;font-size:16px;line-height:24px;font-weight:500;color:#E7EFE6;">${ent('On December 11, the federal ban on hemp‑derived THC drinks is set to take effect. After that, our Infused cans will most likely be gone for good. If they’re your go-to, grab as many as you can while')} ${nw('they’re still here.')}</div></div>
<div style="padding:28px 0 52px;">${button(L.shop('hero_button'), 'Stock up now', 290, GOLD, FOREST, '#A8822F')}</div>`)}

<!-- ── 2 · PICK YOUR PACK ── -->
${row(CREAM, 'pad bg-cream', 'padding:54px 40px 0;', `${eyebrow('Stock up')}
${title(['The bigger the pack,', 'the longer it lasts.'], 'h-sec', 40)}
<div style="max-width:440px;margin:0 auto;"><div class="lead" style="padding-top:14px;font-size:15px;line-height:23px;font-weight:500;color:${INK};">${ent('Regular 10mg variety packs: Citrus Mango and Peach Ginger. Açaí Mint and our Light 5mg are already')} ${nw('sold out.')}</div></div>`)}
<tr><td class="pad-cards bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:28px 24px 0;">
<div style="font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="540" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="180" valign="top"><![endif]-->
${PACKS.map((p) => pack(p, img)).join('\n<!--[if mso]></td><td width="180" valign="top"><![endif]-->\n')}
<!--[if mso]></td></tr></table><![endif]-->
</div>
</td></tr>
${row(CREAM, 'pad bg-cream', 'padding:12px 16px 54px;', button(L.shop('packs_button'), 'Shop all Infused', 300))}

<!-- ── 3 · STACK YOUR SAVINGS (the bundle builder) ── -->
${row(GOLD, 'pad bg-gold', 'padding:52px 40px 0;', `${eyebrow('Bundle & save')}
${title(['Stocking up?', 'Save up to $100.'], 'h-sec', 40)}
<div style="max-width:440px;margin:0 auto;"><div class="lead" style="padding-top:14px;font-size:15px;line-height:23px;font-weight:500;color:${INK};">${ent('Build your bundle and the savings stack up. Two 48‑packs come to $570, so you’d get')} ${nw('$100 off.')}</div></div>`)}
<tr><td class="pad-cards bg-gold" align="center" bgcolor="${GOLD}" style="background-color:${GOLD};padding:28px 34px 4px;">
<div style="font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="520" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="130" valign="top"><![endif]-->
${TIERS.map(tier).join('\n<!--[if mso]></td><td width="130" valign="top"><![endif]-->\n')}
<!--[if mso]></td></tr></table><![endif]-->
</div>
</td></tr>
${row(GOLD, 'pad bg-gold', 'padding:22px 16px 56px;', button(L.bundle('bundle_button'), 'Build my bundle', 300))}

<!-- ── FOOTER ── -->
<tr><td class="bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:48px 30px 40px;font-family:${FONT};color:${FOREST};">
<a href="${amp(L.home)}" target="_blank"><img src="${img('mark-green.png')}" width="61" height="64" alt="Milonga" style="display:block;margin:0 auto;height:64px;width:auto;border:0;"></a>
<div style="padding-top:18px;font-size:14px;font-weight:700;letter-spacing:2px;text-transform:uppercase;"><a href="${amp(L.home)}" target="_blank" style="color:${FOREST};text-decoration:none;">milonga.life</a></div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:18px auto 0;border-collapse:separate;"><tr><td class="unsub-pill" align="center" style="border:1.5px solid ${FOREST};border-radius:999px;padding:10px 24px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${FOREST};">{% unsubscribe 'Unsubscribe' %}</td></tr></table>
<div class="web-view-line" style="padding-top:12px;font-size:11px;font-weight:500;color:${SOFT};">{% web_view %}</div>
<div style="padding-top:18px;font-size:11px;line-height:1.55;font-weight:700;color:${SOFT};">Infused cans are for adults 21+ only. Please enjoy responsibly.</div>
<div style="padding-top:8px;font-size:11px;line-height:1.55;font-weight:500;color:${SOFT};">Contains caffeine. These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.</div>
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
  CAMPAIGN · INFUSED CANS (21+) · THE THC BAN IN 3 DAYS · "${SUBJECT}"
  Preview text: ${PREHEADER}
  Send: Tue Dec 8, 2026 ("3 days" counts to Dec 11). GENERATED by scripts/make-thc-3days.mjs. Edit the script, not this file.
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
  fs.writeFileSync(`${OUT}/thc-3days.html`, full);
  console.log('wrote', `${OUT}/thc-3days.html`, '(validator: pass)');
}
const font = fs.readFileSync('public/fonts/Montserrat.woff2').toString('base64');
const loc = (f) => SHARED[f]?.[1] || `../${OUT}/img/${f}`;
fs.writeFileSync('refine/thc-3days.html', `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>THC ban in 3 days · preview</title><style>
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
console.log('wrote refine/thc-3days.html');
