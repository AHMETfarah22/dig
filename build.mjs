// node build.mjs  ->  docs/ klasörünü üretir
import { writeFileSync, mkdirSync } from 'node:fs';
import M from './metin.mjs';
const ORIGIN = 'https://ahmetfarah22.github.io/dig'; // Kendi alan adınız olunca burayı değiştirin (sonunda / yok). Boş bırakılırsa site Google'a kapanır.
const WA = 'https://wa.me/905416264074';
const DEMO = 'https://ahmetfarah22.github.io/ornek-siteler/';
const LINK = { sark: 'https://sarkkosesi.online/', sirac: 'https://18martsirackoleji.k12.tr/', faro: 'https://ahmetfarah22.github.io/faroperfom/', marifet: 'https://ahmetfarah22.github.io/Yamek-listy/', mode: 'https://modeacademy.tr/', studio: 'https://modeacademy.com.tr/' };
const KOD = { tscan: 'https://github.com/AHMETfarah22/qr_cd', resto: 'https://github.com/AHMETfarah22/FARO-RESTUREND-AND-COFFE' };
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// harf, çizim, x, genişlik, görsel, iş, etiketin ortası (%)
const HARF = [
  ['D', 'M52 0H360A200 200 0 0 1 360 400H0V84Z', 0, 560, '', 'is-mode', 21.7],
  ['I', 'M634 0H756A34 34 0 0 1 790 34V366A34 34 0 0 1 756 400H634A34 34 0 0 1 600 366V34A34 34 0 0 1 634 0Z', 600, 190, 'tscan-focus', 'is-tscan', 53.9],
  ['G', 'M1290 0H1030A200 200 0 0 0 1030 400H1290V176H1062A38 38 0 0 1 1062 100H1238Z', 830, 460, 'h-g', 'oyun', 82.2],
];
// Harflerin içindeki hareketli sahneler
const el = (x, y, c) => `<g class="elmas ${c}" transform="translate(${x} ${y})"><path fill="#F0E6FB" d="M-13-14H13L21-4 0 18-21-4Z"/><path fill="#B57BF2" d="M-21-4H21L0 18Z"/><path fill="#F0E6FB" d="M-8-4H8L0 18Z"/></g>`;
const ta = (x, y) => `<g transform="translate(${x} ${y})"><path fill="#8D7BA8" d="M-18-7-6-19 12-17 20-2 15 16-10 18-20 8Z"/><path fill="#6B5A87" d="M-20 8-6 5 15 16-10 18Z"/></g>`;
const SAHNE = [
  (a) => `<image href="${a}h-d.webp" width="560" height="400"/><image class="ada" href="${a}h-ada.webp" x="283" y="91" width="219" height="277"/>`,
  (a) => `<g class="ekranlar">${['focus', 'quest', 'stats', 'focus'].map((n, i) => `<image href="${a}tscan-${n}.webp" x="600" y="${i * 400}" width="190" height="400" preserveAspectRatio="xMidYMin slice"/>`).join('')}</g>`,
  () => `<g transform="translate(830 0)"><path fill="#F0E6FB" d="M0 0H460V64H0Z"/><circle cx="300" cy="34" r="16" fill="#A97BDB"/><path fill="#54298F" d="M0 60H460V180H0Z"/><path fill="#432078" d="M0 180H460V290H0Z"/><path fill="#331762" d="M0 290H460V400H0Z"/><path fill="#A97BDB" d="M0 60H460V67H0Z"/>${Array.from({ length: 70 }, (_, i) => `<path fill="#7547B3" d="M${(i * 97) % 452} ${80 + (i * 61) % 312}h6v6h-6z"/>`).join('')}
    ${ta(150, 172)}${ta(340, 246)}${ta(150, 300)}${ta(250, 372)}${el(152, 108, '')}${el(60, 290, '')}${el(415, 268, '')}${ta(425, 366)}
    <path class="tunel" d="M90 60V230H250V330H365"/>${el(90, 165, 'e1')}${el(250, 230, 'e2')}${el(365, 330, 'e3')}
    <g class="kazici"><path fill="#F0E6FB" d="M-13 18H13L0 34Z"/><rect x="-20" y="-20" width="40" height="40" rx="11" fill="#A97BDB"/><rect x="-13" y="-11" width="26" height="15" rx="6" fill="#F0E6FB"/><circle cx="-5" cy="-3" r="3" fill="#1B0B36"/><circle cx="6" cy="-3" r="3" fill="#1B0B36"/></g></g>`,
];
// Logo: altıgen ametist içinde kazma + DIG yazısı
const TAS = `<path fill="#2A1057" d="M100 4 196 58V172L100 226 4 172V58Z"/><path fill="#B98AF0" d="M100 4 196 58 162 78 100 42Z"/><path fill="#8A55CC" d="M100 4 4 58 38 78 100 42Z"/><path fill="#7440B5" d="M196 58V172L162 152V78Z"/><path fill="#5E2F9C" d="M4 58V172L38 152V78Z"/><path fill="#6A38A9" d="M100 226 196 172 162 152 100 188Z"/><path fill="#9A66DB" d="M100 226 4 172 38 152 100 188Z"/><path fill="#1B0B36" stroke="#F0E6FB" stroke-width="6" d="M100 42 162 78V152L100 188 38 152V78Z"/><path fill="none" stroke="#F0E6FB" stroke-width="8" stroke-linejoin="round" d="M100 5 195 58V172L100 225 5 172V58Z"/><path fill="#C9A0FA" stroke="#F0E6FB" stroke-width="6" stroke-linejoin="round" d="M100 26 119 47 152 60 180 107 119 86V188L100 211 81 188V86L20 107 48 60 81 47Z"/><path fill="#8A55CC" d="M100 34V204L86 186V83L100 68 86 52Z"/><path fill="#F0E6FB" d="M100 42 111 55 100 68 89 55Z"/>`;
const YAZI = 'M16 0H62A50 50 0 0 1 62 100H0V39H26V75H60A25 25 0 0 0 60 25H0ZM147 0H177V100H147ZM345 0H266A50 50 0 0 0 266 100H345V40H286L271 62H316V75H268A25 25 0 0 1 268 25H327Z';
const mark = `<svg viewBox="0 0 620 230" aria-hidden="true">${TAS}<path fill="currentColor" transform="translate(240 60) scale(1.1)" d="${YAZI}"/></svg>`;
const yol = { tr: '', en: 'en/', so: 'so/' };
for (const [l, t] of Object.entries(M)) {
  const b = l === 'tr' ? '' : '../';
  const a = `${b}assets/`;
  const dis = (href, ad, neyin) => `<a class="git" href="${href}" target="_blank" rel="noopener" aria-label="${e(`${ad}: ${neyin}`)}">${e(ad)}</a>`;
  const git = (k) => LINK[k] ? dis(LINK[k], t.ac, t.is[k][0]) : KOD[k] ? dis(KOD[k], t.kod, t.is[k][0]) : '';
  const boy = { mode: 3415, sark: 3415, resto: 2001, sirac: 890 };
  const uzun = (k, w, h, alt = '') => `<div class="kare"><img loading="lazy" src="${a}${k}.webp" width="${w}" height="${h}" alt="${e(alt)}"></div>`;
  const pano = (k, c, ic) => `<article class="pano ${c}" id="is-${k}"><div class="yazi"><h3>${e(t.is[k][0])}</h3><p>${e(t.is[k][1])}</p>${git(k)}</div><div class="ekran${k === 'tscan' ? ' tel3' : ''}">${ic || uzun(k, k === 'sirac' ? 1424 : 1200, boy[k], t.is[k][0])}</div></article>`;
  const kucuk = ([k, w, h]) => `<article class="kart" id="is-${k}">${uzun(k, w, h, t.is[k][0])}<div class="bilgi"><h3>${e(t.is[k][0])}</h3><p>${e(t.is[k][1])}</p>${git(k)}</div></article>`;
  const ornek = ([k, n]) => `<li><a class="kart" href="${DEMO}${k}/" target="_blank" rel="noopener">${uzun(`o-${k}`, 640, 1720)}<div class="bilgi"><h3>${e(n)}</h3><span class="git">${e(t.ac)}</span></div></a></li>`;
  const url = (x) => `${ORIGIN}/${yol[x]}`;
  const seo = ORIGIN ? `<link rel="canonical" href="${url(l)}">
${Object.keys(M).map((x) => `<link rel="alternate" hreflang="${x}" href="${url(x)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('tr')}">
<meta property="og:url" content="${url(l)}"><meta property="og:image" content="${ORIGIN}/assets/og.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Organization', name: 'DIG', alternateName: 'Data • Intelligence • Games', url: url('tr'), logo: `${ORIGIN}/assets/icon.svg`, founder: { '@type': 'Person', name: 'Ahmed Farah Mohamed', url: 'https://afmcoding.com/' }, areaServed: ['TR', 'SO'] })}</script>` : '<meta name="robots" content="noindex">';
  const html = `<!doctype html>
<!-- build.mjs üretir. Yazılar metin.mjs içinde. -->
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(t.title)}</title>
<meta name="description" content="${e(t.desc)}">
<meta property="og:title" content="${e(t.title)}"><meta property="og:description" content="${e(t.desc)}"><meta property="og:type" content="website">
${seo}
<meta name="theme-color" content="#1B0B36">
<link rel="icon" href="${a}icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${b}style.css">
</head>
<body>
<a class="skip" href="#icerik">${e(t.skip)}</a>
<header class="ust">
  <a class="logo" href="#icerik" aria-label="DIG">${mark}</a>
  <nav aria-label="${e(t.menu)}">${t.nav.map(([i, n]) => `<a href="#${i}">${e(n)}</a>`).join('')}</nav>
  <div class="dil" role="group" aria-label="${e(t.dil)}">${Object.keys(M).map((x) => `<a href="${b}${yol[x]}index.html" lang="${x}" hreflang="${x}"${x === l ? ' aria-current="page"' : ''}>${x.toUpperCase()}</a>`).join('')}</div>
  <a class="btn acik" href="#iletisim">${e(t.cta)}</a>
</header>
<main id="icerik">
<section class="acilis">
  <svg class="yuzey" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true"><path fill="#B78CE5" d="M0 0H420L250 330 0 210Z"/><path fill="#9F70D3" d="M420 0H820L640 410 250 330Z"/><path fill="#BE97EA" d="M820 0H1200V260L640 410Z"/><path fill="#A97BDB" d="M0 210 250 330 170 700H0Z"/><path fill="#B589E4" d="M250 330 640 410 760 700H170Z"/><path fill="#A274D6" d="M640 410 1200 260V700H760Z"/></svg>
  <svg class="harfler" viewBox="0 0 1290 400" role="group" aria-label="DIG: Data • Intelligence • Games">
    <defs>${HARF.map((h) => `<clipPath id="k${h[0]}"><path clip-rule="evenodd" d="${h[1]}"/></clipPath>`).join('')}</defs>
    ${HARF.map((h, i) => `<a href="#${h[5]}" aria-label="${h[0]}, ${t.ad[i][0]}: ${e(t.harf[i])}"><path class="g" fill-rule="evenodd" d="${h[1]}"/><g clip-path="url(#k${h[0]})"><g class="ic">${SAHNE[i](a)}</g></g><rect class="alan" x="${h[2]}" y="0" width="${h[3]}" height="400"/></a>`).join('\n    ')}
  </svg>
  <div class="acilim" aria-hidden="true">${HARF.map((h, i) => `<span style="left:${h[6]}%"><b>${t.ad[i][0]}</b>${e(t.harf[i])}</span>`).join('')}</div>
  <div class="alt">
    <h1>${e(t.h1)}</h1>
    <a class="btn koyu" href="#isler">${e(t.gor)}</a>
  </div>
</section>
<section class="isler" id="isler">
  <h2>${e(t.isT)}</h2>
  <div class="yigin">
    ${pano('mode', 'lavanta')}
    ${pano('resto', 'ametist')}
    ${pano('sark', 'mor')}
    ${pano('sirac', 'ametist')}
    ${pano('tscan', 'lavanta', ['quest', 'focus', 'stats'].map((x) => `<img loading="lazy" src="${a}tscan-${x}.webp" width="560" height="1146" alt="${x === 'focus' ? 'TScan' : ''}">`).join(''))}
  </div>
  <div class="diger">${[['studio', 860, 2217], ['pms', 1280, 800], ['faro', 860, 537], ['marifet', 860, 1768]].map(kucuk).join('')}</div>
</section>
<section class="ad" id="ad">
  <h2>${e(t.adT)}</h2>
  <dl>${t.ad.map(([w, h, p]) => `<div><dt>${w}</dt><dd><h3>${e(h)}</h3><p>${e(p)}</p></dd></div>`).join('')}</dl>
</section>
<section class="oyun" id="oyun">
  <div><h2>${e(t.oy.T)}</h2><p>${e(t.oy.P)}</p><p id="oyun-durum" role="status" data-t="${e(t.oy.t)}" data-bitti="${e(t.oy.b)}"></p><button class="btn acik" id="oyun-yeni" type="button">${e(t.oy.y)}</button></div>
  <canvas id="tuval" width="720" height="640" tabindex="0" role="application" aria-label="${e(t.oy.a)}"></canvas>
</section>
<section class="ornek" id="ornek">
  <div><h2>${e(t.orT)}</h2><p>${e(t.orP)}</p></div>
  <ul>${Object.entries(t.or).map(ornek).join('')}</ul>
</section>
<section class="surec"><h2>${e(t.suT)}</h2><ol>${t.su.map(([h, p]) => `<li><h3>${e(h)}</h3><p>${e(p)}</p></li>`).join('')}</ol></section>
<section class="kurucu" id="kurucu">
  <img loading="lazy" src="${a}kurucu.webp" width="937" height="1024" alt="Ahmed Farah Mohamed">
  <div><h2>Ahmed Farah Mohamed</h2>${t.kuP.map((p) => `<p>${e(p)}</p>`).join('')}<p>${e(t.kuL)}: <a href="https://afmcoding.com/${yol[l]}" target="_blank" rel="noopener">afmcoding.com</a></p>
  <h3>${e(t.sT)}</h3>${t.s.map(([q, c]) => `<details><summary>${e(q)}</summary><p>${e(c)}</p></details>`).join('')}</div>
</section>
<section class="iletisim" id="iletisim">
  <div><h2>${e(t.iT)}</h2><p>${e(t.iP)}</p>
  <p class="tel">${e(t.tel[0])}<a href="tel:+905416264074">+90 541 626 4074</a></p><p class="tel">${e(t.tel[1])}<a href="tel:+252907554481">+252 90 755 4481</a></p></div>
  <form id="form" novalidate data-wa="${WA}" data-m="${e(t.f.m)}" data-hata="${e(t.f.hata)}">
    <label>${e(t.f.ad)}<input name="ad" autocomplete="name" required aria-describedby="hata"></label>
    <label>${e(t.f.tur)}<select name="tur">${t.f.t.map((x) => `<option>${e(x)}</option>`).join('')}</select></label>
    <label class="tam">${e(t.f.not)}<textarea name="not" rows="4"></textarea></label>
    <p class="hata tam" id="hata" role="alert"></p>
    <button class="btn acik" type="submit">${e(t.f.btn)}</button>
  </form>
</section>
</main>
<footer>${mark}<p>Data • Intelligence • Games</p><nav aria-label="${e(t.menu)} 2">${t.nav.map(([i, n]) => `<a href="#${i}">${e(n)}</a>`).join('')}<a href="https://www.instagram.com/ahmett_kr12/" target="_blank" rel="noopener">Instagram</a><a href="https://github.com/AHMETfarah22" target="_blank" rel="noopener">GitHub</a></nav><p>© 2026 DIG</p></footer>
<script src="${b}app.js"></script>
<script src="${b}oyun.js"></script>
</body>
</html>
`;
  mkdirSync(`docs/${yol[l]}`, { recursive: true });
  writeFileSync(`docs/${yol[l]}index.html`, html);
}
writeFileSync('docs/assets/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-15 0 230 230">${TAS}</svg>`);
writeFileSync('docs/assets/dig-logo.svg', mark.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace('currentColor', '#1B0B36').replace(' aria-hidden="true"', ''));
if (ORIGIN) {
  writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.values(yol).map((y) => `<url><loc>${ORIGIN}/${y}</loc></url>`).join('')}</urlset>\n`);
  writeFileSync('docs/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
}
console.log('tamam');
