// node build.mjs  ->  docs/ klasörünü üretir
import { writeFileSync, mkdirSync } from 'node:fs';
import M from './metin.mjs';
import S from './sayfalar.mjs';
const V = Date.now().toString(36); // tarayıcı eski dosyayı göstermesin diye
const ORIGIN = 'https://xn--dg-hpa.com'; // dıg.com (noktasız ı) alan adının teknik yazılışı. Değişirse docs/CNAME de değişmeli.
const WA = 'https://wa.me/905416264074';
const SLOGAN = 'Dig u istaag, dig u dhis website'; // Somalice söz oyunu: dimdik dur, sağlam kur
const INSTA = 'https://www.instagram.com/dig.yazilim/'; // DIG hesabı. Kullanıcı adı değişirse burası da değişir.
const DEMO = 'https://ahmetfarah22.github.io/ornek-siteler/';
const YEREL = { punt: 'punt/' }; // DIG sitesinin içinde duran örnekler (docs/punt)
const LINK = { sark: 'https://sarkkosesi.online/', sirac: 'https://18martsirackoleji.k12.tr/', faro: 'https://ahmetfarah22.github.io/faroperfom/', marifet: 'https://ahmetfarah22.github.io/Yamek-listy/', mode: 'https://modeacademy.tr/', studio: 'https://modeacademy.com.tr/', resto: 'https://ahmetfarah22.github.io/FARO-RESTUREND-AND-COFFE/' };
const KOD = { tscan: 'https://github.com/AHMETfarah22/qr_cd' };
const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
// harf, çizim, x, genişlik, görsel, iş, etiketin ortası (%)
const HARF = [
  ['D', 'M52 0H360A200 200 0 0 1 360 400H0V84Z', 0, 560, '', 'is-mode', 21.7],
  ['I', 'M634 0H756A34 34 0 0 1 790 34V366A34 34 0 0 1 756 400H634A34 34 0 0 1 600 366V34A34 34 0 0 1 634 0Z', 600, 190, 'tscan-focus', 'is-tscan', 53.9],
  ['G', 'M1290 0H1030A200 200 0 0 0 1030 400H1290V176H1062A38 38 0 0 1 1062 100H1238Z', 830, 460, 'h-g', 'oyun', 82.2],
];
// Harflerin içindeki hareketli sahneler
const el = (x, y, c, r = '#FF6F61') => `<g class="elmas ${c}" transform="translate(${x} ${y})"><path fill="#F4F1EA" d="M-13-14H13L21-4 0 18-21-4Z"/><path fill="${r}" d="M-21-4H21L0 18Z"/><path fill="#F4F1EA" d="M-8-4H8L0 18Z"/></g>`;
const ta = (x, y) => `<g transform="translate(${x} ${y})"><path fill="#8F9496" d="M-18-7-6-19 12-17 20-2 15 16-10 18-20 8Z"/><path fill="#676D70" d="M-20 8-6 5 15 16-10 18Z"/></g>`;
const SAHNE = [
  (a) => `<image href="${a}h-d.webp" width="560" height="400"/><image class="ada" href="${a}h-ada.webp" x="283" y="91" width="219" height="277"/>`,
  (a) => `<g class="ekranlar">${['focus', 'quest', 'stats', 'focus'].map((n, i) => `<image href="${a}tscan-${n}.webp" x="600" y="${i * 400}" width="190" height="400" preserveAspectRatio="xMidYMin slice"/>`).join('')}</g>`,
  () => `<g transform="translate(830 0)"><path fill="#F4F1EA" d="M0 0H460V64H0Z"/><circle cx="300" cy="34" r="16" fill="#0B1215"/><path fill="#3A4247" d="M0 60H460V180H0Z"/><path fill="#2A3136" d="M0 180H460V290H0Z"/><path fill="#1C2327" d="M0 290H460V400H0Z"/><path fill="#A9A69D" d="M0 60H460V67H0Z"/>${Array.from({ length: 70 }, (_, i) => `<path fill="#525B61" d="M${(i * 97) % 452} ${80 + (i * 61) % 312}h6v6h-6z"/>`).join('')}
    ${ta(150, 172)}${ta(340, 246)}${ta(150, 300)}${ta(250, 372)}${el(152, 108, '', '#92A8D1')}${el(60, 290, '', '#F5DF4D')}${el(415, 268, '', '#88B04B')}${ta(425, 366)}
    <path class="tunel" d="M90 60V230H250V330H365"/>${el(90, 165, 'e1', '#45B5AA')}${el(250, 230, 'e2', '#FF6F61')}${el(365, 330, 'e3', '#F7CAC9')}
    <g class="kazici"><path fill="#F4F1EA" d="M-13 18H13L0 34Z"/><rect x="-20" y="-20" width="40" height="40" rx="11" fill="#F4F1EA"/><rect x="-13" y="-11" width="26" height="15" rx="6" fill="#0B1215"/><circle cx="-5" cy="-3" r="3" fill="#F4F1EA"/><circle cx="6" cy="-3" r="3" fill="#F4F1EA"/></g></g>`,
];
// Logo: yalnız isim. I harfi yerin altına iner (dig = kazmak).
const logo = (yazi, sol, sag) => `<path fill="${yazi}" fill-rule="evenodd" d="M0 0H52A50 50 0 0 1 52 100H0ZM29 27V73H50A23 23 0 0 0 50 27ZM267 0H213A50 50 0 0 0 213 100H267V43H217V66H239V73H215A23 23 0 0 1 215 27H251Z"/><path fill="${sol}" d="M118 0H132.500V134L118 112Z"/><path fill="${sag}" d="M132.500 0H147V112L132.500 134Z"/>`;
// Üstüne gelince çıkan Pantone renkleri: [zemin, yazı]. Sitenin kendisi yalnız obsidyen ve inci.
const O = '#0B1215', N = '#F4F1EA';
const P = {
  mavi: ['#0F4C81', N], serenity: ['#92A8D1', O], peri: ['#6667AB', N], yesil: ['#88B04B', O], zumrut: ['#009473', O], turkuaz: ['#45B5AA', O], sari: ['#F5DF4D', O],
  mercan: ['#FF6F61', O], magenta: ['#BB2649', N], seftali: ['#FFBE98', O], moka: ['#A47864', O], gul: ['#F7CAC9', O],
};
const RENK = { punt: 'serenity', mode: 'mavi', resto: 'peri', sark: 'yesil', sirac: 'sari', tscan: 'zumrut', studio: 'mercan', pms: 'turkuaz', faro: 'magenta', marifet: 'seftali', otel: 'mavi', pansiyon: 'yesil', restoran: 'mercan', 'e-ticaret': 'moka', klinik: 'turkuaz', guzellik: 'gul', emlak: 'sari', kurumsal: 'peri', profil: 'seftali' };
const pan = (k) => `style="--p:${P[RENK[k]][0]};--y:${P[RENK[k]][1]}"`;
const mark = `<svg viewBox="0 0 267 134" aria-hidden="true">${logo('currentColor', 'var(--i1)', 'var(--i2)')}</svg>`;
const yol = { tr: '', en: 'en/', so: 'so/' };
// Google'ın okuduğu firma bilgisi. Kişi kaydı afmcoding.com ile aynı kimliği kullanır.
const bilgi = (l, t, url, pg, k) => ({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, url: `${ORIGIN}/`, name: 'DIG Yazılım', alternateName: ['DIG', 'DIG Software', 'dıg.com', 'dig.yazilim'], inLanguage: Object.keys(M), publisher: { '@id': `${ORIGIN}/#org` } },
  { '@type': 'Organization', '@id': `${ORIGIN}/#org`, name: 'DIG Yazılım', alternateName: ['DIG', 'DIG Software', 'Data • Intelligence • Games'], url: `${ORIGIN}/`, description: t.kim, disambiguatingDescription: t.s[0][1], logo: { '@type': 'ImageObject', url: `${ORIGIN}/assets/logo-512.png`, width: 512, height: 512 }, image: `${ORIGIN}/assets/og.jpg`, founder: { '@id': 'https://afmcoding.com/#person' }, areaServed: [{ '@type': 'Country', name: 'Türkiye' }, { '@type': 'Country', name: 'Somalia' }], contactPoint: [['+905416264074', 'TR'], ['+252907554481', 'SO']].map(([telephone, areaServed]) => ({ '@type': 'ContactPoint', contactType: 'sales', telephone, areaServed, availableLanguage: ['tr', 'en', 'so'] })), sameAs: [INSTA] },
  { '@type': 'Person', '@id': 'https://afmcoding.com/#person', name: 'Ahmed Farah Mohamed', image: `${ORIGIN}/assets/ahmed-farah-mohamed-dig-yazilim.webp`, jobTitle: M[l].nav[3][1], url: 'https://afmcoding.com/', worksFor: [{ '@id': `${ORIGIN}/#org` }, { '@id': 'https://afmcoding.com/#org' }], sameAs: ['https://github.com/AHMETfarah22', 'https://www.instagram.com/ahmett_kr12/', 'https://www.linkedin.com/in/ahmed-farah-mohamed-498b70349/'] },
  { '@type': 'Organization', '@id': 'https://afmcoding.com/#org', name: 'AFM-CODING', url: 'https://afmcoding.com/', founder: { '@id': 'https://afmcoding.com/#person' } },
  { '@type': k === 'hakkimizda' ? 'AboutPage' : k === 'iletisim' ? 'ContactPage' : 'WebPage', '@id': `${url(l)}#webpage`, url: url(l), name: pg.title, description: pg.desc, inLanguage: l, isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}/#org` }, primaryImageOfPage: `${ORIGIN}/assets/og.jpg` },
  ...(k ? [{ '@type': 'BreadcrumbList', '@id': `${url(l)}#yol`, itemListElement: [['DIG', `${ORIGIN}/${yol[l]}`], [pg.ad, url(l)]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) }] : []),
  ...(k && S[k].kap ? [{ '@type': 'Service', '@id': `${url(l)}#hizmet`, name: pg.ad, serviceType: pg.ad, description: pg.desc, url: url(l), provider: { '@id': `${ORIGIN}/#org` }, areaServed: [{ '@type': 'Country', name: 'Türkiye' }, { '@type': 'Country', name: 'Somalia' }] }] : []),
] });
// k boşsa ana sayfa, doluysa sayfalar.mjs içindeki sayfa
for (const [l, t] of Object.entries(M)) for (const k of ['', ...Object.keys(S)]) {
  const b = (l === 'tr' ? '' : '../') + (k ? '../' : '');
  const pg = k ? S[k][l] : t;
  const ev = k ? `${b}${yol[l]}` : ''; // ana sayfa bölümlerine giden bağlantıların başı
  const alt = (x) => `${b}${yol[l]}${S[x].yol[l]}/`;
  const a = `${b}assets/`;
  const dis = (href, ad, neyin) => `<a class="git" href="${href}" target="_blank" rel="noopener" aria-label="${e(`${ad}: ${neyin}`)}">${e(ad)}</a>`;
  const git = (k) => LINK[k] ? dis(LINK[k], k === 'resto' ? t.dene : t.ac, t.is[k][0]) : KOD[k] ? dis(KOD[k], t.kod, t.is[k][0]) : '';
  const boy = { mode: 3415, sark: 3415, resto: 2001, sirac: 890 };
  const uzun = (k, w, h, alt = '') => `<div class="kare"><img loading="lazy" src="${a}${k}.webp" width="${w}" height="${h}" alt="${e(alt)}"></div>`;
  const pano = (k, c, ic) => `<article class="pano ${c}" id="is-${k}" ${pan(k)}><div class="yazi"><h3>${e(t.is[k][0])}</h3><p>${e(t.is[k][1])}</p>${git(k)}</div><div class="ekran${k === 'tscan' ? ' tel3' : ''}">${ic || uzun(k, k === 'sirac' ? 1424 : 1200, boy[k], t.is[k][0])}</div></article>`;
  const kucuk = ([k, w, h]) => `<article class="kart" id="is-${k}" ${pan(k)}>${uzun(k, w, h, t.is[k][0])}<div class="bilgi"><h3>${e(t.is[k][0])}</h3><p>${e(t.is[k][1])}</p>${git(k)}</div></article>`;
  const ornek = ([k, n]) => `<li><div class="asili"><a class="kart" draggable="false" ${pan(k)} href="${YEREL[k] ? `${b}${YEREL[k]}` : `${DEMO}${k}/`}" target="_blank" rel="noopener">${uzun(`o-${k}`, 640, 1720)}<div class="bilgi"><h3>${e(n)}</h3><span class="git">${e(t.ac)}</span></div></a></div></li>`;
  const url = (x) => `${ORIGIN}/${yol[x]}${k ? `${S[k].yol[x]}/` : ''}`;
  const seo = ORIGIN ? `<link rel="canonical" href="${url(l)}">
${Object.keys(M).map((x) => `<link rel="alternate" hreflang="${x}" href="${url(x)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url('tr')}">
<meta property="og:url" content="${url(l)}"><meta property="og:image" content="${ORIGIN}/assets/og.jpg?${V}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(bilgi(l, t, url, pg, k)).replace(/</g, "\\u003c")}</script>` : '<meta name="robots" content="noindex">';
  const ana = `<section class="film" data-kare="${b}assets/film/" data-v="${V}">
  <span class="durak" id="ad"></span>
  <div class="sabit">
    <img class="ilk" src="${a}film/son.webp?${V}" width="1280" height="720" alt="${e(t.filmAlt)}" fetchpriority="high">
    <video muted playsinline preload="auto" aria-hidden="true" tabindex="-1"></video>
    <canvas aria-hidden="true"></canvas>
    <div class="bas"><h1>${e(t.h1)}</h1><a class="btn acik" href="#isler">${e(t.gor)}</a></div>
    <dl>${t.ad.map(([w, h, p]) => `<div><dt>${w}</dt><dd><h3>${e(h)}</h3><p>${e(p)}</p></dd></div>`).join('')}</dl>
  </div>
</section>
<section class="acilis">
  <svg class="yuzey" viewBox="0 0 1200 700" preserveAspectRatio="none" aria-hidden="true"><path fill="#fff" fill-opacity=".45" d="M0 0H420L250 330 0 210Z"/><path fill="#0B1215" fill-opacity=".045" d="M420 0H820L640 410 250 330Z"/><path fill="#fff" fill-opacity=".7" d="M820 0H1200V260L640 410Z"/><path fill="#fff" fill-opacity=".3" d="M250 330 640 410 760 700H170Z"/><path fill="#0B1215" fill-opacity=".03" d="M640 410 1200 260V700H760Z"/></svg>
  <svg class="harfler" viewBox="0 0 1290 400" role="group" aria-label="DIG: Data • Intelligence • Games">
    <defs>${HARF.map((h) => `<clipPath id="k${h[0]}"><path clip-rule="evenodd" d="${h[1]}"/></clipPath>`).join('')}</defs>
    ${HARF.map((h, i) => `<a href="#${h[5]}" aria-label="${h[0]}, ${t.ad[i][0]}: ${e(t.harf[i])}"><path class="g" fill-rule="evenodd" d="${h[1]}"/><g clip-path="url(#k${h[0]})"><g class="ic">${SAHNE[i](a)}</g></g><rect class="alan" x="${h[2]}" y="0" width="${h[3]}" height="400"/></a>`).join('\n    ')}
  </svg>
  <div class="acilim" aria-hidden="true">${HARF.map((h, i) => `<span style="left:${h[6]}%"><b>${t.ad[i][0]}</b>${e(t.harf[i])}</span>`).join('')}</div>
  <div class="alt">
    <h2>${e(t.adT)}</h2>
    <a class="btn koyu" href="#isler">${e(t.gor)}</a>
  </div>
</section>
<section class="kime">
  <h2>${e(t.kiT)}</h2>
  <p>${e(t.kim)}</p>
  <ul>${['otel', 'okul', 'restoran'].map((x) => `<li><a href="${alt(x)}" ${pan({ otel: 'otel', okul: 'sirac', restoran: 'restoran' }[x])}><h3>${e(S[x][l].ad)}</h3><p>${e(S[x][l].kisa)}</p></a></li>`).join('')}</ul>
</section>
<section class="isler" id="isler">
  <h2>${e(t.isT)}</h2>
  <div class="yigin">
    ${pano('mode', 'kum')}
    ${pano('resto', 'gece')}
    ${pano('sark', 'kum')}
    ${pano('sirac', 'gece')}
    ${pano('tscan', 'kum', ['quest', 'focus', 'stats'].map((x) => `<img loading="lazy" src="${a}tscan-${x}.webp" width="560" height="1146" alt="${x === 'focus' ? 'TScan' : ''}">`).join(''))}
  </div>
  <div class="diger">${[['studio', 860, 2217], ['pms', 1280, 800], ['faro', 860, 537], ['marifet', 860, 1768]].map(kucuk).join('')}</div>
</section>
<section class="oyun" id="oyun">
  <div><h2>${e(t.oy.T)}</h2><p>${e(t.oy.P)}</p><p id="oyun-durum" role="status" data-t="${e(t.oy.t)}" data-bitti="${e(t.oy.b)}"></p><button class="btn acik" id="oyun-yeni" type="button">${e(t.oy.y)}</button></div>
  <canvas id="tuval" width="720" height="640" tabindex="0" role="application" aria-label="${e(t.oy.a)}"></canvas>
</section>
<section class="ornek" id="ornek">
  <div class="orbas"><div><h2>${e(t.orT)}</h2><p>${e(t.orP)}</p></div><div class="oklar"><button class="btn koyu" type="button" data-yon="-1" aria-label="${e(t.geri)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg></button><button class="btn koyu" type="button" data-yon="1" aria-label="${e(t.ileri)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button></div></div>
  <ul class="ip">${Object.entries(t.or).map(ornek).join('')}</ul>
</section>
<section class="surec"><h2>${e(t.suT)}</h2><ol>${t.su.map(([h, p]) => `<li><h3>${e(h)}</h3><p>${e(p)}</p></li>`).join('')}</ol></section>
<section class="kurucu" id="kurucu">
  <img loading="lazy" src="${a}ahmed-farah-mohamed-dig-yazilim.webp?${V}" width="937" height="1024" alt="Ahmed Farah Mohamed, ${l === 'tr' ? 'DIG Yazılım kurucusu' : l === 'en' ? 'founder of DIG Software' : 'aasaasaha DIG Software'}">
  <div><h2>Ahmed Farah Mohamed</h2>${t.kuP.map((p) => `<p>${e(p)}</p>`).join('')}<p>${e(t.kuL)}: <a href="https://afmcoding.com/${yol[l]}" target="_blank" rel="noopener">afmcoding.com</a></p><p><a href="${alt('hakkimizda')}">${e(S.hakkimizda[l].h1)}</a></p>
  <h3>${e(t.sT)}</h3>${t.s.map(([q, c]) => `<details><summary>${e(q)}</summary><p>${e(c)}</p></details>`).join('')}</div>
</section>
`;
  const kap = k && S[k].kap;
  const ust = !k ? '' : kap ? `<section class="kapak" ${pan(kap[0])}><div><h1>${e(pg.h1)}</h1><p>${e(pg.p)}</p><div class="dug"><a class="btn koyu" href="#iletisim">${e(t.cta)}</a>${LINK[kap[0]] ? dis(LINK[kap[0]], kap[0] === 'resto' ? t.dene : t.ac, t.is[kap[0]][0]) : ''}</div></div><img src="${a}${kap[0]}.webp" width="${kap[1]}" height="${kap[2]}" alt="${e(pg.alt)}" fetchpriority="high"></section>
<section class="neler"><h2>${e(pg.oT)}</h2><dl>${pg.o.map(([h, p]) => `<div><dt>${e(h)}</dt><dd>${e(p)}</dd></div>`).join('')}</dl></section>
<section class="benzer"><h2>${e(pg.iT)}</h2><p>${e(pg.iP)}</p><div class="diger">${(S[k].is || []).map(kucuk).join('')}${(S[k].ornek || []).map((x) => `<article class="kart" ${pan(x)}>${uzun(`o-${x}`, 640, 1720, t.or[x])}<div class="bilgi"><h3>${e(t.or[x])}</h3>${dis(`${DEMO}${x}/`, t.ac, t.or[x])}</div></article>`).join('')}</div></section>
<section class="sorular"><h2>${e(t.sT)}</h2><div>${pg.s.map(([q, c]) => `<details><summary>${e(q)}</summary><p>${e(c)}</p></details>`).join('')}</div></section>
` : k === 'hakkimizda' ? `<section class="kapak"><div><h1>${e(pg.h1)}</h1><p>${e(pg.p)}</p><div class="dug"><a class="btn koyu" href="#iletisim">${e(t.cta)}</a></div></div><div class="tabela"><svg viewBox="0 0 267 134" role="img" aria-label="DIG logo">${logo(N, '#C9C5BB', '#96938B')}</svg><p>Data • Intelligence • Games</p></div></section>
<section class="kurucu"><img src="${a}ahmed-farah-mohamed-dig-yazilim.webp?${V}" width="937" height="1024" alt="Ahmed Farah Mohamed, ${l === 'tr' ? 'DIG Yazılım kurucusu' : l === 'en' ? 'founder of DIG Software' : 'aasaasaha DIG Software'}"><div><p class="gorev">${e(pg.kT)}</p><h2>Ahmed Farah Mohamed</h2>${t.kuP.map((p) => `<p>${e(p)}</p>`).join('')}<p>${e(t.kuL)}: <a href="https://afmcoding.com/${yol[l]}" target="_blank" rel="noopener">afmcoding.com</a></p></div></section>
<section class="neler"><h2>${e(pg.oT)}</h2><dl>${pg.o.map(([h, p]) => `<div><dt>${e(h)}</dt><dd>${e(p)}</dd></div>`).join('')}</dl></section>
` : `<section class="kapak yalin"><div><h1>${e(pg.h1)}</h1><p>${e(pg.p)}</p></div><ul><li>WhatsApp<a href="${WA}" target="_blank" rel="noopener">+90 541 626 4074</a></li><li>${e(t.tel[0])}<a href="tel:+905416264074">+90 541 626 4074</a></li><li>${e(t.tel[1])}<a href="tel:+252907554481">+252 90 755 4481</a></li><li>Instagram<a href="${INSTA}" target="_blank" rel="noopener">dig.yazilim</a></li></ul></section>
`;
  const html = `<!doctype html>
<!-- build.mjs üretir. Yazılar metin.mjs içinde. -->
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(pg.title)}</title>
<meta name="description" content="${e(pg.desc)}">
<meta property="og:title" content="${e(pg.title)}"><meta property="og:description" content="${e(pg.desc)}"><meta property="og:type" content="website"><meta property="og:site_name" content="DIG Yazılım">
${seo}
<meta name="theme-color" content="#F4F1EA">
<link rel="icon" href="${ORIGIN}/dig-ikon-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="${ORIGIN}/favicon.ico" sizes="48x48">
<link rel="icon" href="${a}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${a}ikon-180.png">
<script>matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.add('oynar')</script>
<link rel="preload" href="${a}font/clash-display-600.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${b}style.css?${V}">
</head>
<body>
<a class="skip" href="#icerik">${e(t.skip)}</a>
<header class="ust">
  <a class="logo" href="${ev || '#icerik'}" aria-label="DIG">${mark}</a>
  <nav id="menu" aria-label="${e(t.menu)}">${t.nav.map(([i, n]) => `<a href="${ev}#${i}">${e(n)}</a>`).join('')}<a class="btn acik" href="#iletisim">${e(t.cta)}</a></nav>
  <div class="sag"><div class="dil" role="group" aria-label="${e(t.dil)}">${Object.keys(M).map((x) => `<a href="${`${b}${yol[x]}${k ? `${S[k].yol[x]}/` : ''}` || './'}" lang="${x}" hreflang="${x}"${x === l ? ' aria-current="page"' : ''}>${x.toUpperCase()}</a>`).join('')}</div>
  <a class="btn koyu" href="#iletisim">${e(t.cta)}</a>
  <button class="ac" type="button" aria-expanded="false" aria-controls="menu"><i></i>${e(t.mn)}</button></div>
</header>
<main id="icerik">
${k ? ust : ana}<section class="iletisim" id="iletisim">
  <div><h2>${e(t.iT)}</h2><p>${e(t.iP)}</p>
  ${k === 'iletisim' ? '' : `<p class="tel">${e(t.tel[0])}<a href="tel:+905416264074">+90 541 626 4074</a></p><p class="tel">${e(t.tel[1])}<a href="tel:+252907554481">+252 90 755 4481</a></p>`}</div>
  <form id="form" novalidate data-wa="${WA}" data-m="${e(t.f.m)}" data-hata="${e(t.f.hata)}">
    <fieldset class="tam"><legend>${e(t.f.tur)}</legend><div class="secim">${t.f.t.map((x, i) => `<label style="--p:${Object.values(P)[(i * 5 + 2) % 12][0]};--y:${Object.values(P)[(i * 5 + 2) % 12][1]}"><input type="radio" name="tur" value="${e(x)}"${i === (k ? S[k].tur : 0) ? ' checked' : ''}><span>${e(x)}</span></label>`).join('')}</div></fieldset>
    <label class="tam">${e(t.f.ad)}<input name="ad" autocomplete="name" required aria-describedby="hata"></label>
    
    <label class="tam">${e(t.f.not)}<textarea name="not" rows="4"></textarea></label>
    <p class="hata tam" id="hata" role="alert"></p>
    <button class="btn acik" type="submit">${e(t.f.btn)}</button>
  </form>
</section>
</main>
<footer>
<div class="dip">
  <div class="soz"><p>${e(t.h1)}</p><p class="slogan" lang="so">${SLOGAN}</p><a class="btn acik" href="${WA}" target="_blank" rel="noopener">${e(t.alt.yaz)}</a></div>
  <div><h3>${e(t.alt.ilet)}</h3><ul><li><a href="tel:+905416264074">+90 541 626 4074</a> <small>${e(t.tel[0])}</small></li><li><a href="tel:+252907554481">+252 90 755 4481</a> <small>${e(t.tel[1])}</small></li><li><a href="${INSTA}" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://afmcoding.com/${yol[l]}" target="_blank" rel="noopener">afmcoding.com</a></li><li><a href="https://github.com/AHMETfarah22" target="_blank" rel="noopener">GitHub</a></li></ul></div>
  <nav aria-label="${e(t.menu)} 2"><h3>DIG</h3><ul>${t.nav.map(([i, n]) => `<li><a href="${ev}#${i}">${e(n)}</a></li>`).join('')}<li><a href="${ev}#oyun">${e(t.harf[2])}</a></li></ul></nav>
  <nav aria-label="${e(t.hizT)}"><h3>${e(t.hizT)}</h3><ul>${Object.keys(S).map((x) => `<li><a href="${alt(x)}"${x === k ? ' aria-current="page"' : ''}>${e(S[x][l].ad)}</a></li>`).join('')}</ul></nav>
</div>
<div class="santiye" aria-hidden="true"><div class="sahne">
${['otel', 'restoran', 'e-ticaret', 'klinik', 'guzellik'].map((k) => `<a class="pan" tabindex="-1" href="${DEMO}${k}/" target="_blank" rel="noopener"><img loading="lazy" src="${a}o-${k}.webp" width="640" height="1720" alt=""></a>`).join('')}
<picture><source media="(max-width: 700px)" srcset="${a}film/gece-dik.webp?${V}" width="1080" height="1920"><img loading="lazy" src="${a}film/gece.webp?${V}" width="2000" height="1125" alt=""></picture>
</div></div>
<div class="toprak"><p>© 2026 ${l === 'tr' ? 'DIG Yazılım' : 'DIG Software'}</p><p>Data • Intelligence • Games</p><a href="#icerik">${e(t.alt.yukari)}</a></div>
</footer>
<script src="${b}app.js?${V}"></script>
${k ? '' : `<script src="${b}oyun.js?${V}"></script>\n`}</body>
</html>
`;
  const yer = `docs/${yol[l]}${k ? `${S[k].yol[l]}/` : ''}`;
  mkdirSync(yer, { recursive: true });
  writeFileSync(`${yer}index.html`, html);
}
// Küçük ikon da logonun tamamı: DIG. Değişirse png ve ico da yeniden çizilir.
writeFileSync('docs/assets/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#0B1215" d="M0 0H64V64H0Z"/><g transform="translate(5 21.7) scale(.2023)">${logo(N, '#C9C5BB', '#96938B')}</g></svg>`);
for (const [ad, yazi, sol, sag] of [['dig-logo', O, '#74777B', '#3F454A'], ['dig-logo-acik', N, '#C9C5BB', '#96938B']]) writeFileSync(`docs/assets/${ad}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 267 134">${logo(yazi, sol, sag)}</svg>`);
if (ORIGIN) {
  writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${['', ...Object.keys(S)].flatMap((k) => { const y = Object.keys(yol).map((d) => [d, `${ORIGIN}/${yol[d]}${k ? `${S[k].yol[d]}/` : ''}`]); return y.map(([, u]) => `<url><loc>${u}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>${y.map(([d, z]) => `<xhtml:link rel="alternate" hreflang="${d}" href="${z}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${y[0][1]}"/></url>`); }).join('')}${Object.values(YEREL).map((y) => `<url><loc>${ORIGIN}/${y}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>`).join('')}</urlset>\n`);
  writeFileSync('docs/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
}
console.log('tamam');
