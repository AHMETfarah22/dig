const harfler = [...document.querySelectorAll('.harfler a')];
const adlar = [...document.querySelectorAll('.acilim span')];
const sec = (i) => adlar.forEach((h, n) => h.classList.toggle('on', n === i));
harfler.forEach((h, i) => {
  ['pointerenter', 'focus'].forEach((o) => h.addEventListener(o, () => sec(i)));
  ['pointerleave', 'blur'].forEach((o) => h.addEventListener(o, () => sec(-1)));
});
// Tek seferlik açılış: sahneler sırayla harflerin içine çıkar, birer kez oynar. Sonra yalnız üstüne gelince hareket eder.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  harfler.forEach((h, i) => {
    h.classList.add('kapali');
    setTimeout(() => h.classList.remove('kapali'), 450 + i * 350);
    setTimeout(() => h.classList.add('oyna'), 1100 + i * 350);
    setTimeout(() => h.classList.remove('oyna'), 1100 + i * 350 + [3000, 4800, 4400][i]);
  });
}
// Dokunmatik ekranda üstüne gelme yok: kart ekranın ortasına gelince sayfa kendiliğinden kayar.
if (matchMedia('(hover: none)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const goz = new IntersectionObserver((l) => l.forEach((x) => x.target.classList.toggle('gez', x.isIntersecting)), { rootMargin: '-35% 0px -35% 0px' });
  document.querySelectorAll('.kart, .pano').forEach((x) => goz.observe(x));
}
// Açılış filmi: video bir kez oynar; kaydırınca kareler tuvalde ilerler
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches, film = document.querySelector('.film');
if (!azHareket && film) {
  const video = film.querySelector('video'), tuval = film.querySelector('canvas'), kalem = tuval.getContext('2d', { alpha: false });
  const bas = film.querySelector('.bas'), sozler = [...film.querySelectorAll('dl > div')];
  const dik = matchMedia('(max-aspect-ratio: 1/1)').matches, adim = dik ? 2 : 1, KARE = dik ? 250 : 234, yol = film.dataset.kare;
  // [kaydırma, kare]: yazı okunurken film yavaşlar
  const CIZELGE = dik ? [[0, 0], [0.03, 1], [0.27, 62], [0.41, 81], [0.6, 138], [0.72, 161], [0.9, 232], [1, 249]] : [[0, 0], [0.03, 1], [0.27, 46], [0.41, 65], [0.6, 122], [0.72, 145], [0.9, 216], [1, 233]], SOZ = [[0.255, 0.42], [0.55, 0.73], [0.85, 1.01]];
  video.src = `${yol}${dik ? 'kazi-dik' : 'kazi'}.mp4?${film.dataset.v}`; video.play().catch(() => {});
  bas.classList.add('on');
  const veri = [], resim = new Map(), bekleyen = new Set();
  let P = 0, son = -1, gorunur = true, once = 0, calisiyor = false, duruyor = true;
  // Önce seyrek kareler, sonra araları: yavaş internette de hemen akar
  const sira = [];
  for (const a of [16, 8, 4, 2, 1]) for (let i = 0; i < KARE; i += a) if (i % adim === 0 && !sira.includes(i)) sira.push(i);
  const indir = async () => { while (sira.length) { const i = sira.shift(); try { const c = await fetch(`${yol}${dik ? 'k' : 'g'}/${String(i).padStart(3, '0')}.webp?${film.dataset.v}`); if (c.ok) { veri[i] = await c.blob(); son = -1; uyan(); } } catch { /* kare eksik kalırsa komşusu çizilir */ } } };
  const yakin = (k) => { for (let u = 0; u < KARE; u++) { if (resim.has(k - u)) return k - u; if (resim.has(k + u)) return k + u; } return -1; };
  function hazirla(k) {
    for (const [i, r] of resim) if (Math.abs(i - k) > 26) { r.close(); resim.delete(i); }
    for (let u = 0; u <= 14 && bekleyen.size < 4; u++) for (const i of [k + u, k - u]) if (veri[i] && !resim.has(i) && !bekleyen.has(i)) { bekleyen.add(i); createImageBitmap(veri[i]).then((r) => { resim.set(i, r); bekleyen.delete(i); son = -1; uyan(); }, () => bekleyen.delete(i)); }
    if (yakin(k) < 0 || Math.abs(yakin(k) - k) > 14) { let e = -1; veri.forEach((v, i) => { if (v && (e < 0 || Math.abs(i - k) < Math.abs(e - k))) e = i; }); if (e >= 0 && !resim.has(e) && !bekleyen.has(e)) { bekleyen.add(e); createImageBitmap(veri[e]).then((r) => { resim.set(e, r); bekleyen.delete(e); son = -1; uyan(); }, () => bekleyen.delete(e)); } }
  }
  const boya = (r, saydam) => { const W = tuval.width, H = tuval.height, o = Math.max(W / r.width, H / r.height), w = r.width * o, h = r.height * o; kalem.globalAlpha = saydam; kalem.drawImage(r, (W - w) / 2, (H - h) / 2, w, h); };
  function ciz() {
    let n = 0; while (n < CIZELGE.length - 2 && P > CIZELGE[n + 1][0]) n++;
    const [p0, k0] = CIZELGE[n], [p1, k1] = CIZELGE[n + 1], f = k0 + (k1 - k0) * Math.min(1, Math.max(0, (P - p0) / (p1 - p0)));
    const alt = Math.floor(f / adim) * adim, ust = Math.min(KARE - adim, alt + adim);
    hazirla(alt);
    const a = yakin(alt);
    const enYakin = f - alt > adim / 2 && resim.has(ust) ? ust : a;
    if (a >= 0) { boya(resim.get(duruyor ? enYakin : a), 1); if (!duruyor && a === alt && resim.has(ust) && ust !== alt) boya(resim.get(ust), (f - alt) / adim); }
    tuval.classList.toggle('on', a >= 0 && P > 0.004);
    bas.classList.toggle('on', P < 0.05);
    sozler.forEach((s, i) => s.classList.toggle('on', P > SOZ[i][0] && P < SOZ[i][1]));
  }
  const hedef = () => { const r = film.getBoundingClientRect(); return Math.min(1, Math.max(0, (74 - r.top) / (r.height - tuval.clientHeight))); };
  const dongu = (z) => {
    const dt = Math.min(0.05, (z - once) / 1000 || 0.016), h = hedef(); once = z;
    P += (h - P) * (1 - Math.exp(-dt * 10)); if (Math.abs(h - P) < 0.0003) P = h;
    if (P !== son || duruyor !== (P === h)) { son = P; duruyor = P === h; ciz(); }
    if (gorunur && (P !== h || son === -1)) requestAnimationFrame(dongu); else calisiyor = false;
  };
  function uyan() { if (!calisiyor && gorunur) { calisiyor = true; once = performance.now(); requestAnimationFrame(dongu); } }
  const boyut = () => { const o = Math.min(devicePixelRatio, dik ? 1.5 : 1.25); tuval.width = Math.round(tuval.clientWidth * o); tuval.height = Math.round(tuval.clientHeight * o); son = -1; uyan(); };
  new ResizeObserver(boyut).observe(tuval); boyut();
  addEventListener('scroll', uyan, { passive: true });
  new IntersectionObserver(([x]) => { gorunur = x.isIntersecting; if (gorunur) uyan(); else { P = hedef(); } }).observe(film);
  // Kareler, açılış videosu gelince iner
  const basla = () => { if (basla.oldu) return; basla.oldu = true; for (let i = 0; i < 5; i++) indir(); };
  video.addEventListener('canplaythrough', basla, { once: true }); addEventListener('scroll', basla, { once: true, passive: true }); setTimeout(basla, 2500);
}
// İpe asılı siteler: fareyle çekilir, hıza göre sallanır
const ip = document.querySelector('.ip');
if (ip) {
const asili = [...ip.querySelectorAll('.asili')].map((el, i) => ({ el, a: 0, h: 0, k: 70 + (i * 37) % 40 }));
let onceki = ip.scrollLeft, zaman = 0, donuyor = false, savrul = 0, cekis = null;
function salla(z) {
  const dt = Math.min(0.032, (z - zaman) / 1000 || 0.016); zaman = z;
  if (!cekis && Math.abs(savrul) > 0.3) { ip.scrollLeft -= savrul; savrul *= 0.95; } else if (!cekis) savrul = 0;
  const v = (ip.scrollLeft - onceki) / dt; onceki = ip.scrollLeft;
  let enerji = Math.abs(savrul);
  asili.forEach((x) => {
    const hedef = Math.max(-13, Math.min(13, v * 0.007));
    x.h += ((hedef - x.a) * x.k - x.h * 3.4) * dt; x.a += x.h * dt;
    x.el.style.setProperty('--aci', `${x.a.toFixed(2)}deg`); enerji += Math.abs(x.a) + Math.abs(x.h) * 0.1;
  });
  if (enerji > 0.06 || cekis) requestAnimationFrame(salla); else { donuyor = false; asili.forEach((x) => { x.a = x.h = 0; x.el.style.removeProperty('--aci'); }); }
}
const uyandir = () => { if (!donuyor && !azHareket) { donuyor = true; zaman = performance.now(); requestAnimationFrame(salla); } };
ip.addEventListener('scroll', uyandir, { passive: true });
ip.addEventListener('pointerdown', (o) => { if (o.pointerType === 'mouse' && !o.button) { cekis = { x: o.clientX, s: ip.scrollLeft, son: o.clientX }; savrul = 0; } });
addEventListener('pointermove', (o) => {
  if (!cekis) return;
  if (Math.abs(o.clientX - cekis.x) > 6) ip.classList.add('cek');
  if (ip.classList.contains('cek')) { ip.scrollLeft = cekis.s - (o.clientX - cekis.x); savrul = o.clientX - cekis.son; uyandir(); }
  cekis.son = o.clientX;
});
['pointerup', 'pointercancel', 'blur'].forEach((n) => addEventListener(n, () => { if (cekis) { cekis = null; uyandir(); setTimeout(() => ip.classList.remove('cek')); } }));
document.querySelectorAll('.oklar button').forEach((d) => d.addEventListener('click', () => ip.scrollBy({ left: d.dataset.yon * ip.clientWidth * 0.7, behavior: azHareket ? 'auto' : 'smooth' })));
// İpe ilk gelişte hafif bir rüzgâr
new IntersectionObserver((l, g) => { if (l[0].isIntersecting) { g.disconnect(); asili.forEach((x, i) => { x.h = 26 + (i % 3) * 9; }); uyandir(); } }, { threshold: 0.4 }).observe(ip);
}
const form = document.getElementById('form');
form.addEventListener('submit', (o) => {
  o.preventDefault();
  const f = form.elements, ad = f.ad.value.trim(), not = f.not.value.trim();
  f.ad.setAttribute('aria-invalid', !ad);
  document.getElementById('hata').textContent = ad ? '' : form.dataset.hata;
  if (!ad) { f.ad.focus(); return; }
  const m = form.dataset.m.replace('{ad}', () => ad).replace('{tur}', () => f.tur.value) + (not ? '\n' + not : '');
  window.open(`${form.dataset.wa}?text=${encodeURIComponent(m)}`, '_blank', 'noopener');
});
// Menü: dar ekranda açılır panel; geniş ekranda bulunduğunuz bölümün altı çizilir
const ac = document.querySelector('.ac'), menu = document.getElementById('menu'), dar = matchMedia('(max-width: 1240px)');
const menuYap = (acik) => {
  ac.setAttribute('aria-expanded', acik);
  document.documentElement.classList.toggle('menu-acik', acik);
  document.querySelectorAll('main, footer').forEach((x) => { x.inert = acik; });
};
ac.addEventListener('click', () => menuYap(ac.getAttribute('aria-expanded') !== 'true'));
document.querySelector('.ust').addEventListener('click', (o) => { if (o.target.closest('a')) menuYap(false); });
addEventListener('keydown', (o) => { if (o.key === 'Escape' && ac.getAttribute('aria-expanded') === 'true') { menuYap(false); ac.focus(); } });
dar.addEventListener('change', () => menuYap(false));
const bolum = [...menu.querySelectorAll('a:not(.btn)')].map((x) => [x, document.querySelector(x.hash)?.closest('section')]).filter(([, b]) => b);
const goz2 = new IntersectionObserver((l) => l.forEach((x) => bolum.forEach(([m, b]) => { if (b === x.target) x.isIntersecting ? m.setAttribute('aria-current', 'true') : m.removeAttribute('aria-current'); })), { rootMargin: '-45% 0px -54% 0px' });
bolum.forEach(([, b]) => goz2.observe(b));
