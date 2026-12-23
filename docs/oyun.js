// Kazı oyunu: taşlara takılmadan bütün elmasları topla.
(() => {
  const tuval = document.getElementById('tuval');
  if (!tuval) return;
  const c = tuval.getContext('2d'), durum = document.getElementById('oyun-durum'), yeni = document.getElementById('oyun-yeni');
  const X = 9, Y = 8, U = 80, ELMAS = 6, TAS = 11;
  const R = { gok: '#F4F1EA', gunes: '#0B1215', cim: '#A9A69D', toprak: ['#3A4247', '#2A3136', '#1C2327'], benek: '#525B61', tunel: '#050809', tas: '#8F9496', tas2: '#676D70', elmas: '#F4F1EA', elmas2: ['#FF6F61', '#92A8D1', '#F5DF4D', '#88B04B', '#45B5AA', '#F7CAC9'], govde: '#F4F1EA', koyu: '#0B1215' };
  let harita, ben, hamle, alinan, yol = [], sayac;
  const k = (x, y) => y * X + x;
  const komsu = ([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].filter(([a, b]) => a >= 0 && a < X && b >= 0 && b < Y && harita[k(a, b)] !== 'tas');
  function rota(hedef) { // en kısa yol
    const once = new Map([[k(ben.x, ben.y), null]]), sira = [[ben.x, ben.y]];
    while (sira.length) {
      const n = sira.shift();
      if (hedef && n[0] === hedef[0] && n[1] === hedef[1]) { const y = []; for (let p = n; once.get(k(...p)); p = once.get(k(...p))) y.unshift(p); return y; }
      for (const m of komsu(n)) if (!once.has(k(...m))) { once.set(k(...m), n); sira.push(m); }
    }
    return hedef ? [] : once;
  }
  function kur() {
    clearTimeout(sayac); yol = [];
    do {
      ben = { x: 4, y: 0, yon: [0, 1] }; hamle = 0; alinan = 0;
      harita = Array.from({ length: X * Y }, (_, i) => (i < X ? 'bos' : 'toprak'));
      const yer = [...Array(X * (Y - 2)).keys()].map((i) => i + X * 2).sort(() => Math.random() - 0.5);
      yer.slice(0, ELMAS).forEach((i) => { harita[i] = 'elmas'; });
      yer.slice(ELMAS, ELMAS + TAS).forEach((i) => { harita[i] = 'tas'; });
      var ulas = rota();
    } while (harita.some((h, i) => h === 'elmas' && !ulas.has(i)));
    ciz(); yaz();
  }
  function yaz() {
    const bitti = alinan === ELMAS;
    durum.textContent = (bitti ? durum.dataset.bitti : durum.dataset.t).replace('{e}', `${alinan}/${ELMAS}`).replace('{h}', hamle);
  }
  function git(x, y) {
    if (alinan === ELMAS || x < 0 || y < 0 || x >= X || y >= Y) return false;
    ben.yon = [x - ben.x, y - ben.y];
    if (harita[k(x, y)] === 'tas') { ciz(); return false; }
    if (harita[k(x, y)] === 'elmas') alinan++;
    harita[k(x, y)] = 'bos'; ben.x = x; ben.y = y; hamle++;
    ciz(); yaz(); return true;
  }
  function yuru() { const n = yol.shift(); if (n && git(...n)) sayac = setTimeout(yuru, 110); }
  function ciz() {
    c.fillStyle = R.gok; c.fillRect(0, 0, X * U, U);
    c.fillStyle = R.gunes; c.beginPath(); c.arc(1.5 * U, 0.55 * U, 24, 0, 7); c.fill();
    for (let y = 1; y < Y; y++) for (let x = 0; x < X; x++) {
      const h = harita[k(x, y)], a = x * U, b = y * U;
      c.fillStyle = h === 'bos' ? R.tunel : R.toprak[Math.min(2, Math.floor((y - 1) / 2.4))]; c.fillRect(a, b, U + 1, U + 1);
      if (h === 'bos') continue;
      c.fillStyle = R.benek;
      for (let i = 0; i < 4; i++) c.fillRect(a + ((x * 37 + y * 53 + i * 29) % 62) + 6, b + ((x * 61 + y * 23 + i * 41) % 62) + 6, 7, 7);
      if (h === 'tas') { poli(a, b, [[14, 30], [32, 12], [58, 14], [70, 38], [62, 66], [24, 68], [10, 52]], R.tas); poli(a, b, [[10, 52], [30, 48], [62, 66], [24, 68]], R.tas2); }
      if (h === 'elmas') { poli(a, b, [[22, 18], [58, 18], [70, 34], [40, 68], [10, 34]], R.elmas); poli(a, b, [[10, 34], [70, 34], [40, 68]], R.elmas2[k(x, y) % 6]); poli(a, b, [[28, 34], [52, 34], [40, 68]], R.elmas); }
    }
    c.fillStyle = R.cim; c.fillRect(0, U, X * U, 10);
    for (let x = 0; x < X; x++) if (harita[k(x, 1)] === 'bos') { c.fillStyle = R.tunel; c.fillRect(x * U, U, U, 10); }
    c.save(); c.translate(ben.x * U + 40, ben.y * U + 40);
    c.save(); c.rotate(Math.atan2(ben.yon[1], ben.yon[0])); poli(0, 0, [[22, -20], [42, 0], [22, 20]], ben.y ? R.elmas : R.koyu); c.restore();
    c.fillStyle = ben.y ? R.govde : R.koyu; c.beginPath(); c.roundRect(-27, -27, 54, 54, 15); c.fill();
    c.fillStyle = ben.y ? R.koyu : R.elmas; c.beginPath(); c.roundRect(-18, -15, 36, 20, 8); c.fill();
    c.fillStyle = ben.y ? R.elmas : R.koyu; c.beginPath(); c.arc(-7 + ben.yon[0] * 4, -5 + ben.yon[1] * 3, 4, 0, 7); c.arc(8 + ben.yon[0] * 4, -5 + ben.yon[1] * 3, 4, 0, 7); c.fill();
    c.restore();
  }
  function poli(a, b, n, renk) { c.fillStyle = renk; c.beginPath(); n.forEach(([x, y]) => c.lineTo(a + x, b + y)); c.closePath(); c.fill(); }
  tuval.addEventListener('keydown', (o) => {
    const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[o.key];
    if (!d) return;
    o.preventDefault(); clearTimeout(sayac); yol = []; git(ben.x + d[0], ben.y + d[1]);
  });
  tuval.addEventListener('click', (o) => {
    const r = tuval.getBoundingClientRect(), h = [Math.floor((o.clientX - r.left) / r.width * X), Math.floor((o.clientY - r.top) / r.height * Y)];
    clearTimeout(sayac); yol = rota(h); yuru();
  });
  yeni.addEventListener('click', () => { kur(); tuval.focus({ preventScroll: true }); });
  kur();
})();
