// Campaign · Infused cans (21+) · "The THC ban is in 3 days" (send Tue Dec 8, 2026; the ban date Bernat gives is Dec 11)
//
// Follow-up to hemp-ban (the first announcement). Job (Bernat, 2026-12-08): the THC drinks will most likely be
// banned after December 11, so grab as many as you can.
// v2 (Bernat, 2026-12-08): the picnic photo is the background of the first section, and the rest follows hemp-ban:
// "Pick your can" with the 10mg and 5mg cards (5mg marked sold out: it is, in every flavour) plus a new variety
// pack card (Citrus Mango + Peach Ginger, Regular 10mg, 12 / 24 / 48), then the bundle builder. The v1 pack cards
// and mocktail are gone.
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
// hemp-ban's can cutouts and icons, already on Klaviyo
{
  const hb = JSON.parse(fs.readFileSync('exports/klaviyo/hemp-ban/hosted.json', 'utf8'));
  for (const f of ['can-10.png', 'can-5.png', 'ico-thc.png', 'ico-cbd.png', 'ico-theanine.png', 'ico-caffeine.png', 'ico-organic.png']) SHARED[f] = [hb[f], `../exports/klaviyo/hemp-ban/img/${f}`];
}

export const SUBJECT = '3 days left to stock up ⏳';
export const PREHEADER = 'The THC ban starts December 11. After that, our Infused cans will most likely be gone.';

const LEAF = '#057441', FOREST = '#004D27', DEEP = '#00351B', GOLD = '#E3BC62', BEIGE = '#F0EFDF', CREAM = '#F7F4EA', PAPER = '#FBF8EF', INK = '#12331F', SOFT = '#3B5344';
const FONT = "'Montserrat','Helvetica Neue',Helvetica,Arial,sans-serif";
const SERIF = "'Times New Roman',Times,Georgia,serif";
const SHINE = 'background-color:#D2A346;background-image:linear-gradient(135deg,#F8E79A 0%,#E6BE5A 28%,#C48F2C 55%,#EFD27C 80%,#D5A84A 100%);';
const SITE = 'https://milonga.life';
const utm = (slot) => `utm_source=klaviyo&utm_medium=email&utm_campaign=thc_ban_3days&utm_content=${slot}`;
const L = {
  home: `${SITE}/?${utm('logo')}`,
  shop: (slot) => `${SITE}/collections/cannabis-infused-yerba-mate?${utm(slot)}`,
  pack: (v, slot) => `${SITE}/products/variety?variant=${v}&${utm(slot)}`,
  regular: (slot) => `${SITE}/products/cannabis-regular-10mg?variant=52759098229046&${utm(slot)}`,
  light: (slot) => `${SITE}/products/acai-mint-thc-cbd-5mg?${utm(slot)}`,
  bundle: (slot) => `${SITE}/pages/bundle-builder?${utm(slot)}`,
};

const ent = (s) => s.replace(/’/g, '&rsquo;').replace(/‘/g, '&lsquo;').replace(/“/g, '&ldquo;').replace(/”/g, '&rdquo;').replace(/—/g, '&mdash;').replace(/–/g, '&ndash;');
const amp = (s) => s.replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const nw = (s) => `<span style="white-space:nowrap;">${s}</span>`;

const HAS = (mg) => [['thc', `${mg}mg THC`], ['cbd', `${mg}mg CBD`], ['theanine', 'L-theanine'], ['caffeine', 'Natural caffeine'], ['organic', 'Organic']];
const CANS = [
  { img: 'can-10.png', w: 100, h: 261, name: 'Infused Regular', dose: '10mg', href: L.regular('can_regular_10mg'), alt: 'Milonga Infused Regular 10mg can',
    line: 'Our full-strength can, for when you know your tolerance. Swap it in for your usual drink.', feels: 'a hard seltzer', note: 'New to it? Start with half a can.', has: HAS(10) },
  { img: 'can-5.png', w: 100, h: 261, name: 'Infused Light', dose: '5mg', href: L.light('can_light_5mg'), alt: 'Milonga Infused Light 5mg can', soldOut: true,
    line: 'Easygoing and social, for a sunny afternoon, dinner with friends or your first can.', feels: 'a light beer', has: HAS(5) },
  { img: 'variety.png', w: 112, h: 223, name: 'Variety Pack', dose: 'Mix it up', href: L.pack('49967518843190', 'can_variety'), alt: 'Milonga Infused Citrus Mango and Peach Ginger cans',
    line: 'Can’t pick a flavor? Get both. Citrus Mango and Peach Ginger in one box, our Regular 10mg in packs of 12, 24 or 48.', feels: 'a hard seltzer', note: 'The 48-pack is our best price per can.', has: HAS(10) },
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
    .big { font-size:88px !important; line-height:88px !important; }
    .h-hero { font-size:34px !important; line-height:38px !important; }
    .h-sec { font-size:32px !important; line-height:36px !important; }
    .lead { font-size:15px !important; line-height:23px !important; }
    .hero { height:1180px !important; background-size:cover !important; background-position:center center !important; }
    .hero-gap { height:666px !important; line-height:666px !important; }
    .can-td { width:92px !important; padding:18px 0 0 14px !important; }
    .can-img { width:76px !important; height:auto !important; }
    .can-text { padding:18px 14px 0 12px !important; }
    .can-dose { font-size:40px !important; line-height:42px !important; }
    .can-line { font-size:13px !important; line-height:19px !important; }
    .has { padding:16px 8px 18px !important; }
    .has-t { font-size:9.5px !important; line-height:12px !important; }
    .has-i { width:30px !important; height:30px !important; }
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

// one can card (as in hemp-ban): the can, its name and strength, what it's for, what it feels like next to a drink and
// a button (or "Sold out"); below, what's in it (gold line icons)
const has = ([k, t], img) => `<td class="has-c" width="20%" align="center" valign="top" style="width:20%;padding:0 2px;font-family:${FONT};">
<img class="has-i" src="${img(`ico-${k}.png`)}" width="36" height="36" alt="" role="presentation" style="display:block;margin:0 auto;width:36px;height:36px;border:0;">
<div class="has-t" style="padding-top:7px;font-size:10.5px;line-height:13px;font-weight:700;color:${BEIGE};">${t}</div></td>`;
const canCard = (c, img) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;margin:0 0 18px;"><tr><td style="background-color:rgba(255,255,255,.10);border:1px solid rgba(255,255,255,.24);border-radius:22px;padding:0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="can-td" width="116" align="center" valign="top" style="width:116px;padding:24px 0 0 16px;">${c.soldOut ? '' : `<a href="${amp(c.href)}" target="_blank">`}<img class="can-img" src="${img(c.img)}" width="${c.w}" height="${c.h}" alt="${ent(c.alt)}" style="display:block;margin:0 auto;width:${c.w}px;height:${c.h}px;border:0;${c.soldOut ? 'opacity:.55;' : ''}">${c.soldOut ? '' : '</a>'}</td>
<td class="can-text" valign="top" align="left" style="padding:26px 16px 0 14px;font-family:${FONT};text-align:left;">
<div style="font-size:12px;line-height:16px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;color:${GOLD};">${c.name}</div>
<div class="can-dose" style="padding-top:4px;font-family:${SERIF};font-size:52px;line-height:54px;font-weight:700;font-style:italic;color:#FFFFFF;">${c.dose}</div>
<div class="can-line" style="padding-top:8px;font-size:14px;line-height:21px;font-weight:500;color:#DCE8DD;">${ent(c.line)}</div>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:12px 0 0;border-collapse:separate;"><tr><td style="border:1px solid ${GOLD};border-radius:999px;padding:6px 12px;font-family:${FONT};font-size:12px;line-height:15px;font-weight:700;color:${GOLD};">Feels like ${c.feels}</td></tr></table>
${c.note ? `<div style="padding-top:8px;font-size:12px;line-height:17px;font-weight:500;font-style:italic;color:#BFD3C3;">${ent(c.note)}</div>` : ''}
${c.soldOut
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0 0;border-collapse:separate;"><tr><td style="border:1.5px solid rgba(255,255,255,.45);border-radius:999px;padding:11px 18px;font-family:${FONT};font-size:13px;line-height:15px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;color:#DCE8DD;">Sold out</td></tr></table>`
    : `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0 0;border-collapse:separate;"><tr><td bgcolor="${GOLD}" style="background-color:${GOLD};border-radius:999px;font-family:${FONT};font-size:13px;line-height:15px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;white-space:nowrap;"><a href="${amp(c.href)}" target="_blank" style="display:inline-block;padding:12px 18px;color:${FOREST};text-decoration:none;">Shop now &rarr;</a></td></tr></table>`}
</td></tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="has" style="padding:20px 8px 22px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid rgba(255,255,255,.18);"><tr><td style="padding-top:18px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;"><tr>
${c.has.map((x) => has(x, img)).join('\n')}
</tr></table></td></tr></table></td></tr></table>
</td></tr></table>`;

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

<!-- ── 1 · 3 DAYS UNTIL THE THC BAN, on the picnic photo (solid forest bands above and below fade into it) ── -->
<tr><td class="hero" align="center" valign="top" height="1260" background="${img('hero-bg.jpg')}" bgcolor="${FOREST}" style="height:1260px;background-color:${FOREST};background-image:url('${img('hero-bg.jpg')}');background-size:cover;background-position:center top;background-repeat:no-repeat;padding:0;">
<!--[if gte mso 9]><v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:600px;height:1260px;"><v:fill type="frame" src="${img('hero-bg.jpg')}" color="${FOREST}" /><v:textbox inset="0,0,0,0"><![endif]-->
<div class="pad" style="padding:30px 30px 0;font-family:${FONT};text-align:center;">
<a href="${amp(L.home)}" target="_blank" style="display:block;"><img class="hero-logo" src="${img('logo-white.png')}" width="85" height="90" alt="Milonga" style="display:block;margin:0 auto;width:85px;height:90px;border:0;"></a>
<div style="padding-top:24px;">${eyebrow('Final call', GOLD)}</div>
<div class="big" style="padding-top:4px;font-family:${SERIF};font-size:104px;line-height:104px;font-weight:700;font-style:italic;color:${GOLD};">3 days</div>
<div class="h-hero" style="font-family:${SERIF};font-size:40px;line-height:44px;font-weight:400;color:#FFFFFF;">until the <span style="font-weight:700;font-style:italic;white-space:nowrap;">THC ban.</span></div>
</div>
<!-- the photo shows through here -->
<div class="hero-gap" style="height:742px;line-height:742px;font-size:0;">&nbsp;</div>
<div class="pad" style="padding:0 30px 30px;font-family:${FONT};text-align:center;">
<div style="max-width:470px;margin:0 auto;"><div class="lead" style="font-size:16px;line-height:24px;font-weight:500;color:#E7EFE6;text-shadow:0 1px 8px rgba(0,0,0,.55);">${ent('On December 11, the federal ban on hemp‑derived THC drinks is set to take effect. After that, our Infused cans will most likely be gone for good. If they’re your go-to, grab as many as you can while')} ${nw('they’re still here.')}</div></div>
<div style="padding-top:24px;">${button(L.shop('hero_button'), 'Stock up now', 290, GOLD, FOREST, '#A8822F')}</div>
</div>
<!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
</td></tr>

<!-- ── 2 · PICK YOUR CAN (forest gradient; flat forest in Outlook) ── -->
${row(FOREST, 'pad bg-forest', 'padding:54px 40px 0;', `${eyebrow('Pick your can', GOLD)}
${title(['Swap the drink,', 'keep the good times.'], 'h-sec', 40, '#FFFFFF')}`)}
<tr><td class="pad-cards bg-forest" bgcolor="#035F35" style="background-color:#035F35;background-image:linear-gradient(180deg,${FOREST} 0%,#035F35 30%,${LEAF} 100%);padding:30px 20px 24px;">
${CANS.map((c) => canCard(c, img)).join('\n')}
</td></tr>
${row(LEAF, 'pad bg-forest', 'padding:4px 16px 52px;', button(L.shop('cans_button'), 'Shop all Infused', 300, GOLD, FOREST, '#A8822F'))}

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
