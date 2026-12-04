// Campaign · Holiday Gift Guide 2026 · the Mate Latte Starter Kits as the gift
//
//   0  gold strip: free frother + scooper with 30 & 60 servings
//   1  hero on the holiday flat-lay's linen green: logo, "The gift of better mornings.", one line, button;
//      the flat-lay (real pouch composited) below, its top fading into that green
//   2  the main frame: "Pick their Starter Kit", three gift cards (15 / 30 / 60) with who it's for, the first-box
//      price, the gift (frother + scooper) and a button each, then the terms and a button
//   3  why they'll love it (gold): four benefits with the brand's forest icons, a button
//   4  gifting made easy (cream): three steps, a wink, a button
//   footer on cream
//   Every section ends in a sales button (design memory, 2026-11-24).
//
// Facts (milonga.life/products/the-original-mate-latte.js, 2026-12-04; Black Friday over):
//   15 servings $34.99, plan 9479323958: 20% off the first order ($27.99), then 15% off ($29.74/mo).
//   30 servings $62.98, plan 8837562678: 35% off the first order ($40.94), then 30% off ($44.09/mo).
//   60 servings $118.96, same plan: 35% off ($77.32), then 30% off ($83.27/mo).
//   Starter Kit list: FREE Frother + FREE Scooper (30 & 60 only) · delivered every month · adjust shipments or
//   cancel anytime · 30-day money back guarantee.
//   Product page: creamy vanilla latte, organic yerba mate, 500mg Lion's Mane, 200mg L-theanine, 100mg natural
//   caffeine; 90 calories, 3g sugar, dairy-free, no artificial sweeteners; hot or iced in 30 seconds.
// Claims: approved only. Steady energy without the jitters or the crash; antioxidants and vitamins that support
// a healthy gut, the immune system and metabolism. Lion's Mane and L-theanine named as ingredients, no function claims.
// "Best seller" (30) is Bernat's label; "Best value" (60) is the lowest first-box price per serving ($1.29).
//
// Writes exports/klaviyo/gift-guide/gift-guide.html (ONE complete HTML email, Klaviyo code template) and
// refine/gift-guide.html. Usage: node scripts/make-gift-guide-assets.mjs && node scripts/make-gift-guide.mjs
import fs from 'node:fs';
import { validate } from './validate-klaviyo-email.mjs';

const OUT = 'exports/klaviyo/gift-guide';
const K = 'https://cdn.klaviyomail.com/company/TwvSnK/images/';
const hosted = fs.existsSync(`${OUT}/hosted.json`) ? JSON.parse(fs.readFileSync(`${OUT}/hosted.json`, 'utf8')) : {};
const SHARED = {
  'logo-white.png': [`${K}49619f06-6898-4fee-a4f2-8e0b6387ea5b.png`, '../exports/klaviyo/pp1-e1/img/logo-white.png'],
  'mark-green.png': [`${K}0e781634-6907-42f6-b101-3c2c15371a99.png`, '../public/logo/mark-green.png'],
  'plan-15.jpg': [`${K}4d5dc653-d049-4bd3-a1f9-cad4cd07ed2c.jpeg`, '../exports/klaviyo/sub1-e3/img/plan-15.jpg'],
  'plan-30.jpg': [`${K}5af321e7-5274-4220-a25d-9b7c7dfd9a8d.jpeg`, '../exports/klaviyo/sub1-e3/img/plan-30.jpg'],
  'plan-60.jpg': [`${K}850fec3c-95c3-441f-a3bc-64a37382fbb5.jpeg`, '../exports/klaviyo/sub1-e3/img/plan-60.jpg'],
};
const C = JSON.parse(fs.readFileSync(`${OUT}/colors.json`, 'utf8'));

export const SUBJECT = 'The gift of better mornings 🎁';
export const PREHEADER = 'Our holiday gift guide: a Mate Latte Starter Kit for everyone on your list.';

const FOREST = '#004D27', DEEP = '#00351B', GOLD = '#E3BC62', BEIGE = '#F0EFDF', CREAM = '#F7F4EA', INK = '#12331F', SOFT = '#3B5344';
const LINEN = C.linen;
const FONT = "'Montserrat','Helvetica Neue',Helvetica,Arial,sans-serif";
const SERIF = "'Times New Roman',Times,Georgia,serif";
const SHINE = 'background-color:#D2A346;background-image:linear-gradient(135deg,#F8E79A 0%,#E6BE5A 28%,#C48F2C 55%,#EFD27C 80%,#D5A84A 100%);';
const SITE = 'https://milonga.life', PDP = '/products/the-original-mate-latte';
const utm = (slot) => `utm_source=klaviyo&utm_medium=email&utm_campaign=gift_guide_2026&utm_content=${slot}`;
const kitUrl = (n, slot) => `${SITE}${PDP}?selling_plan=${n === 15 ? '9479323958' : '8837562678'}&variant=${{ 15: '54302750212406', 30: '54302750245174', 60: '54302750277942' }[n]}&${utm(slot)}`;
const L = { home: `${SITE}/?${utm('logo')}`, pdp: (slot) => kitUrl(30, slot) };

const ent = (s) => s.replace(/’/g, '&rsquo;').replace(/‘/g, '&lsquo;').replace(/“/g, '&ldquo;').replace(/”/g, '&rdquo;').replace(/—/g, '&mdash;').replace(/–/g, '&ndash;');
const amp = (s) => s.replace(/&(?!amp;|#|[a-z]+;)/g, '&amp;');
const nw = (s) => `<span style="white-space:nowrap;">${s}</span>`;

const KITS = [
  { n: 15, img: 'plan-15.jpg', alt: 'A Mate Latte pouch and an iced latte', tag: 'First taste', size: '15 servings',
    line: 'For the curious one. Half a month of mornings to fall in love with.', price: '$27.99', was: '$34.99', off: '20% off' },
  { n: 30, img: 'plan-30.jpg', alt: 'Two Mate Latte pouches with a frother', tag: 'Best seller', size: '30 servings',
    line: 'For the coffee lover. A full month of lattes, plus everything to make them café-style.', price: '$40.94', was: '$62.98', off: '35% off', gift: 'Free frother + scooper' },
  { n: 60, img: 'plan-60.jpg', alt: 'Four Mate Latte pouches with a frother', tag: 'Best value', size: '60 servings',
    line: 'For the whole house. Two lattes a day, all month long, at our best price per cup.', price: '$77.32', was: '$118.96', off: '35% off', gift: 'Free frother + scooper' },
];
const WHY = [
  ['ico-hot.png', 'A treat they’ll look forward to', 'A creamy vanilla latte, hot or iced, ready in 30 seconds.'],
  ['ico-yerba-mate.png', 'Steady energy', '100mg of natural caffeine from organic yerba mate. No jitters, no crash.'],
  ['ico-lions-mane.png', 'Good stuff in every scoop', '500mg of Lion’s Mane and 200mg of L‑theanine.'],
  ['ico-no-cane-sugar.png', 'Feel-good ingredients', '90 calories, 3g of sugar, dairy-free, no artificial sweeteners.'],
];
const STEPS = [
  ['1', 'Pick their kit', '15, 30 or 60 servings.'],
  ['2', 'Ship it to them', 'Add their address at checkout.'],
  ['3', 'Better mornings', 'A fresh box every month. Skip, pause or cancel anytime.'],
];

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
    .h-hero { font-size:40px !important; line-height:43px !important; }
    .h-sec { font-size:32px !important; line-height:36px !important; }
    .lead { font-size:15px !important; line-height:23px !important; }
    .k-td { width:104px !important; padding:16px 0 16px 14px !important; }
    .k-img { width:104px !important; height:104px !important; }
    .k-text { padding:16px 14px 16px 12px !important; }
    .k-size { font-size:26px !important; line-height:28px !important; }
    .k-line { font-size:13px !important; line-height:18px !important; }
    .k-tag { font-size:9px !important; letter-spacing:1px !important; }
    .w-col { width:100% !important; max-width:100% !important; }
    .s-col { width:100% !important; max-width:100% !important; }
    .btn { padding:17px 28px !important; font-size:14px !important; letter-spacing:1.6px !important; }
  }
  @media (prefers-color-scheme: dark) {
    .bg-white { background-color:#FFFFFF !important; }
    .bg-linen { background-color:${LINEN} !important; }
    .bg-cream { background-color:${CREAM} !important; }
    .bg-gold { background-color:${GOLD} !important; }
  }
</style>`;

const button = (href, label, width, bg = FOREST, ink = BEIGE, shadow = DEEP) => `<!--[if mso]>
<v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${amp(href)}" style="height:56px;v-text-anchor:middle;width:${width}px;" arcsize="50%" stroke="f" fillcolor="${bg}"><w:anchorlock/><center style="color:${ink};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;letter-spacing:2px;">${label}</center></v:roundrect>
<![endif]--><!--[if !mso]><!-- --><a href="${amp(href)}" target="_blank" class="btn" style="display:inline-block;background-color:${bg};border-radius:999px;padding:20px 40px;font-family:${FONT};font-size:16px;line-height:16px;font-weight:700;letter-spacing:2px;text-transform:uppercase;white-space:nowrap;color:${ink};text-decoration:none;box-shadow:0 4px 0 ${shadow};">${ent(label)}</a><!--<![endif]-->`;
const eyebrow = (t, color = FOREST) => `<div style="font-size:12px;line-height:16px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:${color};">${ent(t)}</div>`;
const title = ([a, b], cls, size, color = FOREST, pad = 12) => `<div class="${cls}" style="padding-top:${pad}px;font-family:${SERIF};font-size:${size}px;line-height:${size + 4}px;font-weight:400;color:${color};">${ent(a)}</div>
<div class="${cls}" style="font-family:${SERIF};font-size:${size}px;line-height:${size + 4}px;font-weight:700;font-style:italic;color:${color};">${ent(b)}</div>`;
const row = (bg, cls, style, inner) => `<tr><td class="${cls}" align="center" bgcolor="${bg}" style="background-color:${bg};${style}font-family:${FONT};">
${inner}
</td></tr>`;

// one gift card: the kit photo on the left; who it's for, the size, one line, the price, the gift and a button
const kit = (k, img) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;margin:0 0 16px;"><tr><td bgcolor="#FFFFFF" style="background-color:#FFFFFF;border:${k.n === 30 ? `2px solid ${FOREST}` : '1px solid #D9D6BE'};border-radius:22px;padding:0;box-shadow:0 10px 26px rgba(0,60,30,${k.n === 30 ? '.16' : '.08'});">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
<td class="k-td" width="122" valign="middle" style="width:122px;padding:18px 0 18px 16px;"><a href="${amp(kitUrl(k.n, `gg_kit_${k.n}_photo`))}" target="_blank"><img class="k-img" src="${img(k.img)}" width="122" height="122" alt="${ent(k.alt)}" style="display:block;width:122px;height:122px;border:0;border-radius:16px;"></a></td>
<td class="k-text" valign="middle" align="left" style="padding:18px 16px 18px 14px;font-family:${FONT};text-align:left;">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;"><tr><td class="k-tag" bgcolor="#D2A346" style="${SHINE}border-radius:999px;padding:4px 10px;font-family:${FONT};font-size:10px;line-height:13px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#FFFFFF;text-shadow:0 1px 1px rgba(90,55,10,.5);">${ent(k.tag)}</td></tr></table>
<div class="k-size" style="padding-top:8px;font-family:${SERIF};font-size:30px;line-height:32px;font-weight:700;font-style:italic;color:${FOREST};">${k.size}</div>
<div class="k-line" style="padding-top:4px;font-size:14px;line-height:20px;font-weight:500;color:${INK};">${ent(k.line)}</div>
<div style="padding-top:8px;font-size:15px;line-height:20px;font-weight:700;color:${FOREST};">${k.price} <span style="font-weight:500;color:#8A968C;text-decoration:line-through;">${k.was}</span></div>
<div style="padding-top:2px;font-size:11px;line-height:15px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#A8741E;">${k.off} your first box</div>
${k.gift ? `<div style="padding-top:2px;font-size:12px;line-height:17px;font-weight:700;color:#A8741E;">+ ${k.gift}</div>` : ''}
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:12px 0 0;border-collapse:separate;"><tr><td bgcolor="${FOREST}" style="background-color:${FOREST};border-radius:999px;font-family:${FONT};font-size:12px;line-height:14px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;white-space:nowrap;"><a href="${amp(kitUrl(k.n, `gg_kit_${k.n}`))}" target="_blank" style="display:inline-block;padding:11px 13px;color:${BEIGE};text-decoration:none;">Gift this kit &rarr;</a></td></tr></table>
</td></tr></table>
</td></tr></table>`;

// a benefit: hybrid 2 x 2 (one column on phones and narrow inboxes)
const why = ([icon, t, d], img) => `<div class="w-col" style="display:inline-block;vertical-align:top;width:100%;max-width:260px;">
<div style="padding:0 10px 22px;text-align:center;font-family:${FONT};">
<img src="${img(icon)}" width="56" height="56" alt="" role="presentation" style="display:block;margin:0 auto;width:56px;height:56px;border:0;">
<div style="padding-top:10px;font-size:15px;line-height:20px;font-weight:700;color:${FOREST};">${ent(t)}</div>
<div style="padding-top:4px;font-size:14px;line-height:20px;font-weight:500;color:${INK};">${ent(d)}</div>
</div></div>`;

// a step: hybrid 3 across (stacked on phones)
const step = ([n, t, d]) => `<div class="s-col" style="display:inline-block;vertical-align:top;width:100%;max-width:173px;">
<div style="padding:0 8px 20px;text-align:center;font-family:${FONT};">
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto;border-collapse:separate;"><tr><td align="center" valign="middle" width="44" height="44" bgcolor="${GOLD}" style="width:44px;height:44px;border-radius:22px;background-color:${GOLD};font-family:${SERIF};font-size:24px;line-height:44px;font-weight:700;color:${FOREST};">${n}</td></tr></table>
<div style="padding-top:10px;font-size:15px;line-height:20px;font-weight:700;color:${FOREST};">${ent(t)}</div>
<div style="padding-top:4px;font-size:13px;line-height:19px;font-weight:500;color:${INK};">${ent(d)}</div>
</div></div>`;

function body(img) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" class="bg-white" style="background-color:#FFFFFF;">
<tr><td align="center">
<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td><![endif]-->
<table role="presentation" class="wrap" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;margin:0 auto;table-layout:fixed;">

<!-- ── 0 · STRIP ── -->
${row(GOLD, 'pad bg-gold', 'padding:11px 20px;', `<a href="${amp(L.pdp('gg_strip'))}" target="_blank" style="font-size:12px;line-height:18px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:${FOREST};text-decoration:none;">Free frother + scooper <span style="white-space:nowrap;">with 30 &amp; 60 servings &rarr;</span></a>`)}

<!-- ── 1 · THE GIFT OF BETTER MORNINGS (on the flat-lay's linen green; the photo's top fades into it) ── -->
${row(LINEN, 'pad bg-linen', 'padding:34px 40px 8px;', `<a href="${amp(L.home)}" target="_blank" style="display:block;"><img class="hero-logo" src="${img('logo-white.png')}" width="85" height="90" alt="Milonga" style="display:block;margin:0 auto;width:85px;height:90px;border:0;"></a>
<div style="padding-top:26px;">${eyebrow('The holiday gift guide', GOLD)}</div>
${title(['The gift of', 'better mornings.'], 'h-hero', 54, '#FFFFFF', 10)}
<div style="max-width:450px;margin:0 auto;"><div class="lead" style="padding-top:16px;font-size:16px;line-height:24px;font-weight:500;color:#E7E2CF;">${ent('For the coffee lover, the tea person and anyone who deserves a better morning: a Mate Latte Starter Kit. Pick the one that')} ${nw('fits them.')}</div></div>
<div style="padding-top:26px;">${button(L.pdp('gg_hero_button'), 'Find their gift', 300, GOLD, FOREST, '#A8822F')}</div>`)}
<tr><td class="bg-linen" bgcolor="${LINEN}" style="background-color:${LINEN};padding:0;font-size:0;line-height:0;"><img src="${img('hero.jpg')}" width="600" height="${C.heroH}" alt="A Milonga Mate Latte pouch on a holiday table with wrapped gifts, pine and two lattes" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></td></tr>

<!-- ── 2 · PICK THEIR STARTER KIT (the main frame) ── -->
${row(CREAM, 'pad bg-cream', 'padding:54px 40px 0;', `${eyebrow('Pick their Starter Kit')}
${title(['A kit for everyone', 'on your list.'], 'h-sec', 40)}`)}
<tr><td class="pad-cards bg-cream" bgcolor="${CREAM}" style="background-color:${CREAM};padding:28px 12px 0;">
${KITS.map((k) => kit(k, img)).join('\n')}
</td></tr>
${row(CREAM, 'pad bg-cream', 'padding:6px 14px 54px;', `<div style="max-width:460px;margin:0 auto;font-size:12px;line-height:18px;font-weight:500;color:${SOFT};">${ent('Prices are for the first box of the Monthly Starter Kit, then 15% off (15 servings) or 30% off (30 and 60) every month. Skip, pause or cancel anytime. 30-day money-back')} ${nw('guarantee.')}</div>
<div style="padding-top:24px;">${button(L.pdp('gg_kits_button'), 'Shop the kits', 280)}</div>`)}

<!-- ── 3 · WHY THEY'LL LOVE IT ── -->
${row(GOLD, 'pad bg-gold', 'padding:54px 40px 0;', `${eyebrow('Why they’ll love it')}
${title(['A cup that feels', 'like a gift.'], 'h-sec', 40)}
<div style="max-width:440px;margin:0 auto;"><div class="lead" style="padding-top:14px;font-size:15px;line-height:23px;font-weight:500;color:${INK};">${ent('Yerba mate brings antioxidants and vitamins that support a healthy gut, your immune system and')} ${nw('your metabolism.')}</div></div>`)}
<tr><td class="pad-cards bg-gold" align="center" bgcolor="${GOLD}" style="background-color:${GOLD};padding:30px 40px 0;">
<div style="font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="520" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="260" valign="top"><![endif]-->
${why(WHY[0], img)}
<!--[if mso]></td><td width="260" valign="top"><![endif]-->
${why(WHY[1], img)}
<!--[if mso]></td></tr><tr><td width="260" valign="top"><![endif]-->
${why(WHY[2], img)}
<!--[if mso]></td><td width="260" valign="top"><![endif]-->
${why(WHY[3], img)}
<!--[if mso]></td></tr></table><![endif]-->
</div>
</td></tr>
${row(GOLD, 'pad bg-gold', 'padding:8px 14px 54px;', button(L.pdp('gg_why_button'), 'Give the Mate Latte', 320))}

<!-- ── 4 · GIFTING MADE EASY ── -->
${row(CREAM, 'pad bg-cream', 'padding:54px 40px 0;', `${eyebrow('Gifting made easy')}
${title(['Wrapped up', 'in three steps.'], 'h-sec', 40)}`)}
<tr><td class="pad-cards bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:30px 40px 0;">
<div style="font-size:0;line-height:0;text-align:center;">
<!--[if mso]><table role="presentation" width="519" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td width="173" valign="top"><![endif]-->
${STEPS.map(step).join('\n<!--[if mso]></td><td width="173" valign="top"><![endif]-->\n')}
<!--[if mso]></td></tr></table><![endif]-->
</div>
</td></tr>
${row(CREAM, 'pad bg-cream', 'padding:6px 40px 52px;', `<div style="font-family:${SERIF};font-size:22px;line-height:28px;font-weight:700;font-style:italic;color:${FOREST};">${ent('Or keep it for yourself. We won’t tell.')} 🤫</div>
<div style="padding-top:24px;">${button(L.pdp('gg_steps_button'), 'Send a gift', 280)}</div>`)}

<!-- ── FOOTER ── -->
<tr><td class="bg-cream" align="center" bgcolor="${CREAM}" style="background-color:${CREAM};padding:0 30px 40px;font-family:${FONT};color:${FOREST};">
<div style="margin:0 auto 34px;width:60px;border-top:2px solid #D9D6BE;font-size:0;line-height:0;">&nbsp;</div>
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
  CAMPAIGN · HOLIDAY GIFT GUIDE 2026 · "${SUBJECT}"
  Preview text: ${PREHEADER}
  GENERATED by scripts/make-gift-guide.mjs. Edit the script, not this file.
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
  fs.writeFileSync(`${OUT}/gift-guide.html`, full);
  console.log('wrote', `${OUT}/gift-guide.html`, '(validator: pass)');
}
const font = fs.readFileSync('public/fonts/Montserrat.woff2').toString('base64');
const loc = (f) => SHARED[f]?.[1] || `../${OUT}/img/${f}`;
fs.writeFileSync('refine/gift-guide.html', `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Holiday gift guide · preview</title><style>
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
console.log('wrote refine/gift-guide.html');
