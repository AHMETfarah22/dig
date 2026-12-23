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
// 3D kazı sahnesi: yaklaşınca yüklenir. WebGL yoksa ya da az hareket istenmişse düz liste kalır.
const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches, ad = document.getElementById('ad');
const webgl = (() => { try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; } })();
if (webgl && !azHareket) {
  ad.classList.add('uc');
  new IntersectionObserver((l, g) => {
    if (!l[0].isIntersecting) return;
    g.disconnect();
    import(new URL(ad.dataset.sahne, document.baseURI).href).then((m) => m.baslat(ad)).catch(() => ad.classList.remove('uc'));
  }, { rootMargin: '1800px 0px' }).observe(ad);
}
// İpe asılı siteler: fareyle çekilir, hıza göre sallanır
const ip = document.querySelector('.ip'), asili = [...ip.querySelectorAll('.asili')].map((el, i) => ({ el, a: 0, h: 0, k: 70 + (i * 37) % 40 }));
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
