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
