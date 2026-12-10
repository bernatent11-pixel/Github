// Campaign · Infused cans (21+) · "Farewell to our THC drinks" (send Thu Dec 10, 2026: the last day before the ban)
//
// Job (Bernat, 2026-12-10): today is the last day to buy the THC drinks. A farewell email with a highly aesthetic 3D
// image of the cans, the title "Farewell to our THC drinks", 40% off today only, urgency to buy as much as possible
// today, and the 24 and 48 packs up front.
//   0  gold strip: Last day to get our THC drinks (v4, Bernat)
//   1  the farewell: logo, eyebrow, "Farewell to our / THC drinks." and a short thank-you to everyone who has been
//      with us, hoping they stay for what we launch next (v2, Bernat), on deep green, melting into the 3D hero (the
//      real 10mg cans on travertine pedestals at golden hour, see make-thc-farewell-assets.mjs)
//   2  forest: the big "40% off", why today is the day, "Shop 40% off"
//   3  cream: the 24 and 48 variety packs, was / now / per can, a button each; the single-flavor note; "Shop all Infused"
//   4  forest: bundle & save (v2, Bernat): the bundle builder tiers, buy as much as you can; "Build my bundle"
//   5  gold: thank you, the mate cans stay; "Order tonight"
//   footer on cream, 21+ line
// Every section ends in a sales button (design memory, 2026-11-24).
// Wording: THC named (Bernat's exception for the ban emails); never cannabis or weed. "Set to take effect" and
// "most likely": nothing is certain until it does.
// Facts (milonga.life, 2026-12-10): Regular 10mg variety packs (Citrus Mango + Peach Ginger) 24 $149, 48 $285; the
// single-flavor Regular 10mg 24 and 48 packs are in stock too. 40% off is Bernat's offer for today: $149 -> $89.40
// ($3.73 a can), $285 -> $171.00 ($3.56 a can). Bundle builder: $45+ free shipping, $120+ $15 off, $200+ $30 off,
// $500+ $100 off; whether it combines with today's 40% is Bernat's call, so the copy never says it stacks. THE 40% DISCOUNT MUST EXIST IN SHOPIFY BEFORE THIS IS SENT.
//
// Writes exports/klaviyo/thc-farewell/thc-farewell.html (ONE complete HTML email, Klaviyo code template) and
// refine/thc-farewell.html. Usage: node scripts/make-thc-farewell-assets.mjs && node scripts/make-thc-farewell.mjs
import fs from 'node:fs';
import { validate } from './validate-klaviyo-email.mjs';

const OUT = 'exports/klaviyo/thc-farewell';
const K = 'https://cdn.klaviyomail.com/company/TwvSnK/images/';
const hosted = fs.existsSync(`${OUT}/hosted.json`) ? JSON.parse(fs.readFileSync(`${OUT}/hosted.json`, 'utf8')) : {};
const SHARED = {
  'logo-white.png': [`${K}49619f06-6898-4fee-a4f2-8e0b6387ea5b.png`, '../exports/klaviyo/pp1-e1/img/logo-white.png'],
  'mark-green.png': [`${K}0e781634-6907-42f6-b101-3c2c15371a99.png`, '../public/logo/mark-green.png'],
};
// thc-3days' pack art, already on Klaviyo
{
  const t3 = JSON.parse(fs.readFileSync('exports/klaviyo/thc-3days/hosted.json', 'utf8'));
  for (const f of ['pack-24.png', 'pack-48.png']) SHARED[f] = [t3[f], `../exports/klaviyo/thc-3days/img/${f}`];
}

export const SUBJECT = 'Farewell to our THC drinks 🥂';
export const PREHEADER = 'Last day to stock up, and everything Infused is 40% off until midnight.';

const LEAF = '#057441', FOREST = '#004D27', DEEP = '#00351B', TOP = '#13301B', GOLD = '#E3BC62', BEIGE = '#F0EFDF', CREAM = '#F7F4EA', PAPER = '#FBF8EF', INK = '#12331F', SOFT = '#3B5344';
const FONT = "'Montserrat','Helvetica Neue',Helvetica,Arial,sans-serif";
const SERIF = "'Times New Roman',Times,Georgia,serif";
const SITE = 'https://milonga.life';
const utm = (slot) => `utm_source=klaviyo&utm_medium=email&utm_campaign=thc_farewell&utm_content=${slot}`;
const L = {
  home: `${SITE}/?${utm('logo')}`,
  shop: (slot) => `${SITE}/collections/cannabis-infused-yerba-mate?${utm(slot)}`,
  pack: (v, slot) => `${SITE}/products/variety?variant=${v}&${utm(slot)}`,
  bundle: (slot) => `${SITE}/pages/bundle-builder?${utm(slot)}`,
  regular: (v, slot) => `${SITE}/products/cannabis-regular-10mg?variant=${v}&${utm(slot)}`,
};

const ent = (s) => s.replace(/’/g, '&rsquo;').replace(/‘/g, '&lsquo;').replace(/“/g, '&ldquo;').replace(/”/g, '&rdquo;').replace(/—/g, '&mdash;').replace(/–/g, '&ndash;');
const amp = (s) => s.replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const nw = (s) => `<span style="white-space:nowrap;">${s}</span>`;

const PACKS = [
  { img: 'pack-24.png', cans: '24 cans', was: '$149', now: '$89.40', per: '$3.73 a can', href: L.pack('49967518843190', 'pack_24'), label: 'Grab 24 cans', alt: 'A 24-pack of Milonga Infused Citrus Mango and Peach Ginger cans' },
  { img: 'pack-48.png', cans: '48 cans', was: '$285', now: '$171', per: '$3.56 a can', href: L.pack('53054902829366', 'pack_48'), label: 'Grab 48 cans', alt: 'A 48-pack of Milonga Infused Citrus Mango and Peach Ginger cans', badge: 'Best value' },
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
    .pad-cards { padding-left:16px !important; padding-right:16px !important; }
    .hero-logo { width:68px !important; height:72px !important; }
    .h-hero { font-size:44px !important; line-height:48px !important; }
    .h-sec { font-size:32px !important; line-height:36px !important; }
    .big { font-size:96px !important; line-height:96px !important; }
    .lead { font-size:15px !important; line-height:23px !important; }
    .pack-col { max-width:100% !important; }
    .pack-in { padding:0 0 16px !important; }
    .tier-col { width:50% !important; max-width:50% !important; }
    .tier-in { padding:0 5px 10px !important; }
    .btn { padding:17px 28px !important; font-size:14px !important; letter-spacing:1.6px !important; }
  }
  @media (prefers-color-scheme: dark) {
    .bg-white { background-color:#FFFFFF !important; }
    .bg-top { background-color:${TOP} !important; }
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

// one pack card: the box art, how many cans, was / now, per can, a button. Side by side on desktop, stacked on phones.
const packCard = (p, img) => `<div class="pack-col" style="display:inline-block;vertical-align:top;width:100%;max-width:262px;">
<div class="pack-in" style="padding:0 7px 14px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td align="center" bgcolor="${PAPER}" style="background-color:${PAPER};border:1px solid #E6DFC9;border-radius:22px;padding:18px 14px 24px;font-family:${FONT};box-shadow:0 10px 24px rgba(60,45,10,.10);">
${p.badge
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="border-collapse:separate;"><tr><td bgcolor="${FOREST}" style="background-color:${FOREST};border-radius:999px;padding:6px 14px;font-family:${FONT};font-size:11px;line-height:13px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase;white-space:nowrap;color:${GOLD};">${p.badge}</td></tr></table>`
    : '<div style="height:25px;line-height:25px;font-size:0;">&nbsp;</div>'}
<a href="${amp(p.href)}" target="_blank" style="display:block;padding-top:10px;"><img src="${img(p.img)}" width="216" height="180" alt="${ent(p.alt)}" style="display:block;margin:0 auto;width:100%;max-width:216px;height:auto;border:0;"></a>
<div style="padding-top:12px;font-family:${SERIF};font-size:34px;line-height:38px;font-weight:700;font-style:italic;color:${FOREST};">${p.cans}</div>
<div style="padding-top:2px;font-size:12px;line-height:17px;font-weight:500;color:${SOFT};">Variety Pack &middot; ${nw('Citrus Mango + Peach Ginger')}</div>
<div style="padding-top:12px;font-size:15px;line-height:20px;font-weight:500;color:${SOFT};"><span style="text-decoration:line-through;">${p.was}</span>&nbsp;&nbsp;<span style="font-size:26px;line-height:30px;font-weight:700;color:${FOREST};">${p.now}</span></div>
<div style="padding-top:4px;font-size:12px;line-height:16px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:${LEAF};">${p.per} &middot; 40% off</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:16px auto 0;border-collapse:separate;"><tr><td bgcolor="${FOREST}" style="background-color:${FOREST};border-radius:999px;font-family:${FONT};font-size:13px;line-height:15px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;white-space:nowrap;"><a href="${amp(p.href)}" target="_blank" style="display:inline-block;padding:14px 22px;color:${BEIGE};text-decoration:none;">${p.label} &rarr;</a></td></tr></table>
</td></tr></table>
</div></div>`;

// one bundle tier: 4 across on desktop, 2 x 2 on phones
const tier = ([spend, reward]) => `<div class="tier-col" style="display:inline-block;vertical-align:top;width:100%;max-width:130px;">
<div class="tier-in" style="padding:0 6px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td align="center" bgcolor="${PAPER}" style="background-color:${PAPER};border-radius:16px;padding:14px 6px;font-family:${FONT};box-shadow:0 6px 14px rgba(0,0,0,.18);">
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
${row(GOLD, 'pad bg-gold', 'padding:11px 20px;', `<a href="${amp(L.shop('strip'))}" target="_blank" style="font-size:12px;line-height:18px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${FOREST};text-decoration:none;">Last day to get <span style="white-space:nowrap;">our THC drinks &rarr;</span></a>`)}

<!-- ── 1 · FAREWELL: the headline on deep green, melting into the 3D hero (the real cans on golden-hour pedestals) ── -->
${row(TOP, 'pad bg-top', 'padding:34px 30px 0;', `<a href="${amp(L.home)}" target="_blank" style="display:block;"><img class="hero-logo" src="${img('logo-white.png')}" width="85" height="90" alt="Milonga" style="display:block;margin:0 auto;width:85px;height:90px;border:0;"></a>
<div style="padding-top:26px;">${eyebrow('Last day to buy', GOLD)}</div>
${title(['Farewell to our', 'THC drinks.'], 'h-hero', 54, '#FFFFFF', 10)}
<div style="max-width:440px;margin:0 auto;"><div class="lead" style="padding-top:18px;font-size:16px;line-height:25px;font-weight:500;color:#DCE8DD;">${ent('To everyone who has cracked one open with us over the years: thank you. You turned a little can into something we’re truly proud of. This isn’t goodbye to Milonga. We have new things on the way, and we hope you’ll stay with us for')} ${nw('what’s next.')}</div></div>`)}
<tr><td class="bg-top" align="center" bgcolor="${TOP}" style="background-color:${TOP};padding:0;line-height:0;font-size:0;"><a href="${amp(L.shop('hero_image'))}" target="_blank" style="display:block;"><img src="${img('hero.jpg')}" width="600" height="616" alt="Milonga Infused Citrus Mango and Peach Ginger cans on stone pedestals at golden hour" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></a></td></tr>

<!-- ── 2 · 40% OFF, TODAY ONLY ── -->
${row(FOREST, 'pad bg-forest', 'padding:50px 40px 54px;', `${eyebrow('Today only', GOLD)}
<div class="big" style="padding-top:8px;font-family:${SERIF};font-size:120px;line-height:118px;font-weight:700;font-style:italic;color:${GOLD};">40% off</div>
<div style="padding-top:6px;font-size:13px;line-height:18px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:#FFFFFF;">Every Infused can &middot; ${nw('until midnight')}</div>
<div style="max-width:450px;margin:0 auto;"><div class="lead" style="padding-top:22px;font-size:16px;line-height:25px;font-weight:500;color:#DCE8DD;">${ent('Tomorrow, December 11, the federal ban on hemp‑derived THC drinks is set to take effect, and our Infused cans will most likely be gone for good. So we’re sending them off right: 40% off everything Infused, today only. Once they’re gone,')} ${nw('they’re gone.')}</div></div>
<div style="padding-top:30px;">${button(L.shop('offer_button'), 'Shop 40% off', 280, GOLD, FOREST, '#A8822F')}</div>`)}

<!-- ── 3 · THE PACKS: 24 and 48 up front ── -->
${row(CREAM, 'pad bg-cream', 'padding:54px 40px 0;', `${eyebrow('Stock up while you can')}
${title(['The bigger the box,', 'the more you keep.'], 'h-sec', 40)}
<div style="max-width:440px;margin:0 auto;"><div class="lead" style="padding-top:14px;font-size:15px;line-height:23px;font-weight:500;color:${INK};">${ent('Both flavors in one box, at the lowest prices they’ve ever had. This is the last chance to')} ${nw('fill the fridge.')}</div></div>`)}
<tr><td class="pad-cards bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:30px 31px 6px;">
<div style="font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="538" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="269" valign="top"><![endif]-->
${PACKS.map((p) => packCard(p, img)).join('\n<!--[if mso]></td><td width="269" valign="top"><![endif]-->\n')}
<!--[if mso]></td></tr></table><![endif]-->
</div>
</td></tr>
${row(CREAM, 'pad bg-cream', 'padding:8px 40px 54px;', `<div style="max-width:420px;margin:0 auto;font-size:13px;line-height:20px;font-weight:500;color:${SOFT};">${ent('Prefer one flavor? The')} <a href="${amp(L.regular('52759098229046', 'single_citrus_mango'))}" target="_blank" style="color:${FOREST};font-weight:700;">Citrus Mango</a> and <a href="${amp(L.regular('52759098261814', 'single_peach_ginger'))}" target="_blank" style="color:${FOREST};font-weight:700;">Peach Ginger</a> ${ent('24 and 48 packs are 40% off too.')}</div>
<div style="padding-top:26px;">${button(L.shop('packs_button'), 'Shop all Infused', 300)}</div>`)}

<!-- ── 4 · BUNDLE & SAVE: buy as much as you can ── -->
${row(FOREST, 'pad bg-forest', 'padding:54px 40px 0;', `${eyebrow('Bundle & save', GOLD)}
${title(['Going all in?', 'Save up to $100.'], 'h-sec', 40, '#FFFFFF')}
<div style="max-width:440px;margin:0 auto;"><div class="lead" style="padding-top:14px;font-size:15px;line-height:23px;font-weight:500;color:#DCE8DD;">${ent('Build your own bundle and the savings climb with your cart. One box for the weekend, one for the holidays, one for the road. After tonight they’ll most likely be gone, so this is the time to')} ${nw('go big.')}</div></div>`)}
<tr><td class="pad-cards bg-forest" align="center" bgcolor="${FOREST}" style="background-color:${FOREST};padding:28px 34px 4px;">
<div style="font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="520" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="130" valign="top"><![endif]-->
${TIERS.map(tier).join('\n<!--[if mso]></td><td width="130" valign="top"><![endif]-->\n')}
<!--[if mso]></td></tr></table><![endif]-->
</div>
</td></tr>
${row(FOREST, 'pad bg-forest', 'padding:22px 16px 56px;', button(L.bundle('bundle_button'), 'Build my bundle', 300, GOLD, FOREST, '#A8822F'))}

<!-- ── 5 · THANK YOU ── -->
${row(GOLD, 'pad bg-gold', 'padding:52px 40px 56px;', `${eyebrow('From all of us')}
${title(['Thank you for', 'every toast.'], 'h-sec', 40)}
<div style="max-width:440px;margin:0 auto;"><div class="lead" style="padding-top:14px;font-size:15px;line-height:23px;font-weight:500;color:${INK};">${ent('For every party, every picnic and every night you cracked one open with us. It’s been a joy. Our Mate Latte and Lion’s Mane cans are here to stay, but tonight is the last call for')} ${nw('the Infused ones.')}</div></div>
<div style="padding-top:28px;">${button(L.shop('thanks_button'), 'Order tonight', 280)}</div>`)}

<!-- ── FOOTER ── -->
<tr><td class="bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:48px 30px 40px;font-family:${FONT};color:${FOREST};">
<a href="${amp(L.home)}" target="_blank"><img src="${img('mark-green.png')}" width="61" height="64" alt="Milonga" style="display:block;margin:0 auto;height:64px;width:auto;border:0;"></a>
<div style="padding-top:18px;font-size:14px;font-weight:700;letter-spacing:2px;text-transform:uppercase;"><a href="${amp(L.home)}" target="_blank" style="color:${FOREST};text-decoration:none;">milonga.life</a></div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:18px auto 0;border-collapse:separate;"><tr><td class="unsub-pill" align="center" style="border:1.5px solid ${FOREST};border-radius:999px;padding:10px 24px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${FOREST};">{% unsubscribe 'Unsubscribe' %}</td></tr></table>
<div class="web-view-line" style="padding-top:12px;font-size:11px;font-weight:500;color:${SOFT};">{% web_view %}</div>
<div style="padding-top:18px;font-size:11px;line-height:1.55;font-weight:700;color:${SOFT};">Infused cans are for adults 21+ only. Please enjoy responsibly.</div>
<div style="padding-top:8px;font-size:11px;line-height:1.55;font-weight:500;color:${SOFT};">40% off Infused cans on milonga.life, December 10, 2026 only, while supplies last. Contains caffeine. These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.</div>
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
  CAMPAIGN · INFUSED CANS (21+) · FAREWELL, LAST DAY, 40% OFF · "${SUBJECT}"
  Preview text: ${PREHEADER}
  Send: Thu Dec 10, 2026. GENERATED by scripts/make-thc-farewell.mjs. Edit the script, not this file.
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
  fs.writeFileSync(`${OUT}/thc-farewell.html`, full);
  console.log('wrote', `${OUT}/thc-farewell.html`, '(validator: pass)');
}
const font = fs.readFileSync('public/fonts/Montserrat.woff2').toString('base64');
const loc = (f) => SHARED[f]?.[1] || `../${OUT}/img/${f}`;
fs.writeFileSync('refine/thc-farewell.html', `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Farewell to our THC drinks · preview</title><style>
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
console.log('wrote refine/thc-farewell.html');
