// Kazı sahnesi: sayfa kaydıkça ekskavatör D, I ve G harflerini yerden çıkarır. Bütün modeller kodla çizilir.
import { Scene, PerspectiveCamera, WebGLRenderer, Color, Fog, HemisphereLight, DirectionalLight, Mesh, Group, PlaneGeometry, BoxGeometry, CylinderGeometry, CircleGeometry, IcosahedronGeometry, ExtrudeGeometry, InstancedMesh, Matrix4, Quaternion, Euler, Vector3, MeshStandardMaterial, Shape, Path, PCFSoftShadowMap } from 'three';

const OBS = '#12191D', INCI = '#F4F1EA', KUM = '#E7E1D5';
const RENK = ['#92A8D1', '#88B04B', '#FF6F61'];
const sinir = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ara = (x, a, b) => sinir((x - a) / (b - a));
const yum = (t) => t * t * (3 - 2 * t);
const kar = (a, b, t) => a + (b - a) * t;
// sabit "rastgele": geri kaydırınca aynı hareket geri oynar
const rast = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

export function baslat(bolum) {
  const tuval = bolum.querySelector('canvas'), yazilar = [...bolum.querySelectorAll('dl > div')], baslik = bolum.querySelector('h2');
  const telefon = matchMedia('(max-width: 960px)');
  const R = new WebGLRenderer({ canvas: tuval, antialias: true, powerPreference: 'high-performance' });
  R.shadowMap.enabled = true; R.shadowMap.type = PCFSoftShadowMap;
  const S = new Scene(); S.background = new Color(KUM); S.fog = new Fog(KUM, 26, 62);
  const K = new PerspectiveCamera(32, 1, 0.1, 120);
  S.add(new HemisphereLight('#ffffff', '#cfc6b4', 2.1));
  const g = new DirectionalLight('#fffdf8', 2.6); g.position.set(-9, 16, 11); g.castShadow = true;
  g.shadow.mapSize.set(2048, 2048); Object.assign(g.shadow.camera, { left: -17, right: 17, top: 14, bottom: -12, near: 1, far: 50 }); g.shadow.radius = 5; g.shadow.bias = -0.0006;
  S.add(g);
  const mat = (c, o = {}) => new MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0.05, ...o });
  const M = { obs: mat(OBS, { roughness: 0.5 }), koyu: mat('#2C3439'), inci: mat(INCI, { roughness: 0.55 }), gri: mat('#8E9397', { metalness: 0.35, roughness: 0.4 }), cam: mat('#5d6b72', { roughness: 0.12, metalness: 0.5 }), toprak: mat('#4a4540', { flatShading: true, roughness: 1 }), cukur: mat('#2b2724', { roughness: 1 }) };
  const ekle = (geo, m, ust, x = 0, y = 0, z = 0, golge = true) => { const k = new Mesh(geo, m); k.position.set(x, y, z); k.castShadow = golge; k.receiveShadow = true; ust.add(k); return k; };
  const zemin = ekle(new PlaneGeometry(200, 200), mat(KUM, { roughness: 1 }), S, 0, 0, 0, false); zemin.rotation.x = -Math.PI / 2;

  // Harfler: logonun aynı çizimi, 1/25 ölçek
  const o = 25, X = (x) => (x - 133.5) / o, Y = (y) => (100 - y) / o;
  const cizgi = (s, n) => n.forEach(([x, y], i) => (i ? s.lineTo(X(x), Y(y)) : s.moveTo(X(x), Y(y))));
  const D = new Shape(); D.moveTo(X(0), Y(100)); D.lineTo(X(52), Y(100)); D.absarc(X(52), Y(50), 2, -Math.PI / 2, Math.PI / 2, false); D.lineTo(X(0), Y(0)); D.closePath();
  const d = new Path(); d.moveTo(X(29), Y(73)); d.lineTo(X(29), Y(27)); d.lineTo(X(50), Y(27)); d.absarc(X(50), Y(50), 23 / o, Math.PI / 2, -Math.PI / 2, true); d.closePath(); D.holes.push(d);
  const I = new Shape(); cizgi(I, [[118, 112], [132.5, 134], [147, 112], [147, 0], [118, 0]]); I.closePath();
  const G = new Shape(); G.moveTo(X(267), Y(0)); G.lineTo(X(213), Y(0)); G.absarc(X(213), Y(50), 2, Math.PI / 2, Math.PI * 1.5, false);
  [[267, 100], [267, 43], [217, 43], [217, 66], [239, 66], [239, 73], [215, 73]].forEach(([x, y]) => G.lineTo(X(x), Y(y)));
  G.absarc(X(215), Y(50), 23 / o, -Math.PI / 2, Math.PI / 2, true); G.lineTo(X(251), Y(27)); G.closePath();
  const merkez = [X(51), X(132.5), X(215)];
  const harf = [D, I, G].map((s, i) => {
    const m = mat(OBS, { roughness: 0.38 });
    const k = ekle(new ExtrudeGeometry(s, { depth: 1.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3, curveSegments: 40 }), m, S, 0, -6, -0.55);
    k.userData = { a: new Color(OBS), b: new Color(RENK[i]) }; return k;
  });

  // Toprak: her harfin üstünde bir yığın, kazıldıkça iki yana savrulur
  const ADET = 90, geo = new IcosahedronGeometry(1, 0), mx = new Matrix4(), q = new Quaternion(), e = new Euler(), v = new Vector3(), s3 = new Vector3();
  const yigin = merkez.map((cx, h) => {
    const im = new InstancedMesh(geo, M.toprak, ADET); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; S.add(im);
    const cukur = ekle(new CircleGeometry(1, 11), M.cukur, S, cx, 0.012 + h * 0.002, 0.2, false); cukur.rotation.x = -Math.PI / 2;
    const p = Array.from({ length: ADET }, (_, i) => {
      const n = h * 1000 + i * 7, a = rast(n) * 6.283, r = Math.sqrt(rast(n + 1)), en = h === 1 ? 1.5 : 2.5, yan = rast(n + 2) < 0.5 ? -1 : 1;
      return { x0: cx + Math.cos(a) * r * en, z0: 0.2 + Math.sin(a) * r * 1.5, y0: (1 - r * r) * 1.0 * rast(n + 3), x1: cx + (rast(n + 4) - 0.5) * en * 2.3, z1: yan < 0 ? -1.7 - rast(n + 5) * 2 : 1.5 + rast(n + 5) * 1.1, b: 0.13 + rast(n + 6) * 0.27, t: rast(n + 7) * 0.55, h: 1.6 + rast(n + 8) * 2.8, d: 3 + rast(n + 9) * 8 };
    });
    return { im, cukur, p, en: h === 1 ? 1.35 : 2.5 };
  });
  function topragiCiz(y, t) {
    y.p.forEach((p, i) => {
      const u = ara(t, p.t, p.t + 0.42), w = yum(u);
      v.set(kar(p.x0, p.x1, w), Math.max(p.b * 0.35, kar(p.y0, 0, w) + Math.sin(u * Math.PI) * p.h), kar(p.z0, p.z1, w));
      q.setFromEuler(e.set(u * p.d + i, i * 2, u * p.d * 0.6)); s3.setScalar(p.b);
      y.im.setMatrixAt(i, mx.compose(v, q, s3));
    });
    y.im.instanceMatrix.needsUpdate = true;
    const c = yum(ara(t, 0.02, 0.5)); y.cukur.scale.set(Math.max(0.001, y.en * c), Math.max(0.001, 1.15 * c), 1);
  }

  // Ekskavatör (+x yönüne bakar, sonra çevrilir)
  const ex = new Group(); S.add(ex); ex.rotation.y = Math.PI; ex.scale.setScalar(0.95);
  const kutu = (w, h, z) => new BoxGeometry(w, h, z), tekerler = [];
  for (const z of [-1.05, 1.05]) {
    const s = new Shape(); s.absarc(-1.45, 0.48, 0.48, Math.PI / 2, Math.PI * 1.5, false); s.absarc(1.45, 0.48, 0.48, -Math.PI / 2, Math.PI / 2, false); s.closePath();
    ekle(new ExtrudeGeometry(s, { depth: 0.56, bevelEnabled: false, curveSegments: 12 }), M.koyu, ex, 0, 0, z - 0.28);
    for (let i = 0; i < 5; i++) { const t = ekle(new CylinderGeometry(0.27, 0.27, 0.62, 10), M.gri, ex, -1.4 + i * 0.7, 0.46, z); t.rotation.x = Math.PI / 2; tekerler.push(t); }
    for (let i = 0; i < 9; i++) ekle(kutu(0.12, 0.07, 0.6), M.obs, ex, -1.4 + i * 0.35, 0.97, z);
  }
  ekle(kutu(1.7, 0.4, 1.6), M.koyu, ex, 0, 0.85, 0);
  const T = new Group(); T.position.y = 1.08; ex.add(T);
  ekle(new CylinderGeometry(0.8, 0.8, 0.16, 24), M.gri, T, 0, 0.02, 0);
  ekle(kutu(3, 0.32, 2.1), M.koyu, T, -0.25, 0.26, 0); ekle(kutu(1.5, 1.05, 2.1), M.inci, T, -1, 0.94, 0); ekle(kutu(0.5, 0.75, 2.12), M.obs, T, -1.72, 0.8, 0);
  ekle(kutu(1.25, 1.65, 0.95), M.inci, T, 0.55, 1.24, 0.56); ekle(kutu(0.85, 0.85, 1.0), M.cam, T, 0.62, 1.42, 0.56); ekle(kutu(0.06, 0.95, 0.78), M.cam, T, 1.18, 1.42, 0.56); ekle(kutu(1.35, 0.1, 1.05), M.obs, T, 0.55, 2.1, 0.56);
  const boru = ekle(new CylinderGeometry(0.07, 0.07, 0.6, 10), M.obs, T, -1.1, 1.7, -0.6);
  const L1 = 3.7, L2 = 2.7, P0 = [0.75, 0.75];
  const cubuk = (n, kal, m) => { const s = new Shape(); n.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); const k = ekle(new ExtrudeGeometry(s, { depth: kal, bevelEnabled: false }), m, T); k.geometry.translate(0, 0, -kal / 2); k.position.z = -0.35; return k; };
  const bom = cubuk([[-0.2, -0.22], [0.2, -0.24], [L1 * 0.48, 0.42], [L1 + 0.1, -0.17], [L1 + 0.1, 0.17], [L1 * 0.5, 0.95], [-0.2, 0.25]], 0.42, M.inci);
  const kol = cubuk([[-0.55, 0.05], [0, -0.22], [L2 + 0.08, -0.13], [L2 + 0.08, 0.13], [0, 0.32], [-0.5, 0.3]], 0.34, M.inci);
  const kova = cubuk([[-0.15, 0.2], [0.25, 0.18], [0.95, 0.05], [1.05, -0.12], [0.75, -0.75], [0.2, -0.9], [-0.28, -0.6]], 1.05, M.obs);
  for (let i = 0; i < 4; i++) ekle(kutu(0.3, 0.09, 0.12), M.gri, kova, 1.13, -0.03, -0.42 + i * 0.28);
  const silindir = ekle(new CylinderGeometry(0.08, 0.08, 1, 10), M.gri, T);
  // [zaman, ileri, yükseklik, kova açısı, kule dönüşü]
  const HAREKET = [[0, 4.6, 2.2, -0.5, 0], [0.13, 5.1, 0.2, -1.1, 0], [0.27, 3.7, -0.15, -2, 0], [0.38, 3.8, 2.4, -2.4, 0], [0.48, 4.4, 2.5, -0.9, -0.75], [0.6, 4.8, 2, -0.7, 0], [0.7, 5.1, 0.1, -1.1, 0], [0.83, 3.7, -0.2, -2, 0], [1, 3.6, 2.7, -2.4, -0.35]];
  const yukari = new Vector3(0, 1, 0);
  function kolCiz(t) {
    let i = 0; while (i < HAREKET.length - 2 && t > HAREKET[i + 1][0]) i++;
    const a = HAREKET[i], b = HAREKET[i + 1], w = yum(ara(t, a[0], b[0])), [, x, y, k, r] = a.map((n, j) => kar(n, b[j], w));
    let dx = x - P0[0], dy = y - P0[1] - 0.2, u = Math.hypot(dx, dy); const m = sinir(u, 1.4, L1 + L2 - 0.05); dx *= m / u; dy *= m / u;
    const b1 = Math.atan2(dy, dx) + Math.acos(sinir((L1 * L1 + m * m - L2 * L2) / (2 * L1 * m), -1, 1));
    const dir = [P0[0] + Math.cos(b1) * L1, P0[1] + Math.sin(b1) * L1], b2 = Math.atan2(P0[1] + dy - dir[1], P0[0] + dx - dir[0]);
    bom.position.set(P0[0], P0[1], -0.35); bom.rotation.z = b1; kol.position.set(dir[0], dir[1], -0.35); kol.rotation.z = b2;
    kova.position.set(P0[0] + dx, P0[1] + dy, -0.35); kova.rotation.z = k + 0.35;
    const A = new Vector3(1.05, 0.35, -0.35), B = new Vector3(P0[0] + Math.cos(b1) * 1.6 - Math.sin(b1) * 0.25, P0[1] + Math.sin(b1) * 1.6 + Math.cos(b1) * 0.25, -0.35);
    silindir.position.copy(A).lerp(B, 0.5); silindir.scale.y = A.distanceTo(B); silindir.quaternion.setFromUnitVectors(yukari, B.sub(A).normalize());
    T.rotation.y = r;
  }

  // Zaman çizelgesi: giriş, üç harf, kapanış
  const BAS = [0.09, 0.36, 0.62], SON = [0.36, 0.62, 0.88], DUR = merkez.map((x) => x + 5.1);
  let son = -1;
  function kur(P) {
    let gx = kar(17, DUR[0], yum(ara(P, 0, BAS[0] + 0.03))), kaz = 0;
    harf.forEach((h, i) => {
      const s = ara(P, BAS[i], SON[i]);
      if (i && s > 0) gx = kar(DUR[i - 1], DUR[i], yum(ara(s, 0, 0.2)));
      if (s > 0) kaz = ara(s, i ? 0.18 : 0.08, 0.72);
      const cik = ara(s, 0.38, 0.8), ye = 1 - Math.pow(1 - cik, 3);
      h.position.y = kar(-5.8, 0, ye); h.rotation.z = (1 - ye) * (i === 1 ? 0 : i ? -0.05 : 0.05);
      h.visible = cik > 0;
      const parlak = yum(ara(s, 0.38, 0.55)) * (1 - yum(ara(P, SON[i] - 0.015, SON[i] + 0.05))) ;
      h.material.color.copy(h.userData.a).lerp(h.userData.b, i === 2 ? yum(ara(s, 0.38, 0.55)) * (1 - ara(P, 0.93, 0.99)) : parlak);
      topragiCiz(yigin[i], ara(s, i ? 0.24 : 0.14, 0.85));
    });
    gx = kar(gx, 24, Math.pow(ara(P, 0.88, 1), 1.6));
    ex.position.set(gx, 0, 2.3 + yum(ara(P, 0.88, 0.95)) * 0.6); tekerler.forEach((t) => { t.rotation.y = gx * 3; });
    boru.position.y = 1.7 + Math.sin(P * 900) * 0.008; kolCiz(kaz);
    // kamera
    const mob = telefon.matches, oran = K.aspect, uzak = mob ? Math.max(1, 1.02 / oran) : Math.max(1.2, 1.9 / oran);
    const kare = [[0, 1.5, 2.2, 0.62, 25, 9], [0.12, merkez[0] + 2.3, 1.9, 0.42, 17, 5.2], [0.33, merkez[0] + 1.3, 1.9, -0.12, 15.5, 3.4], [0.46, merkez[1] + 2.2, 1.7, 0.36, 15.5, 4.6], [0.6, merkez[1] + 1.2, 1.8, -0.1, 14.5, 2.8], [0.72, merkez[2] + 2.2, 1.9, 0.4, 16, 5.4], [0.86, merkez[2] + 0.8, 1.9, 0.02, 16, 3.2], [1, 0, 2, -0.22, 21, 4.2]];
    let i = 0; while (i < kare.length - 2 && P > kare[i + 1][0]) i++;
    const w = yum(ara(P, kare[i][0], kare[i + 1][0])), [, tx, ty, aci, uz, yk] = kare[i].map((n, j) => kar(n, kare[i + 1][j], w));
    const U = uz * uzak; S.fog.near = U + 8; S.fog.far = U + 46; K.position.set(tx + Math.sin(aci) * U, yk * (mob ? 1.35 : 1), Math.cos(aci) * U); K.lookAt(tx, ty, 0);
    const W = tuval.clientWidth, H = tuval.clientHeight;
    K.setViewOffset(W, H, 0, -H * (mob ? 0.15 : 0.18), W, H);
    // yazılar
    yazilar.forEach((y, n) => y.classList.toggle('on', P > BAS[n] + (n ? 0.045 : 0.02) && P < SON[n] + (n < 2 ? 0.02 : 0.03)));
    baslik.classList.toggle('on', P < BAS[0] || P > 0.93);
  }
  let kademe = 0, yavas = 0, sayac = 0;
  const KADEME = [[2048, 1.75], [1024, 1], [1024, 0.8], [512, 0.65], [0, 0.6]];
  function boyut() { const W = tuval.clientWidth, H = tuval.clientHeight; R.setPixelRatio(Math.min(devicePixelRatio, telefon.matches ? 1.5 : 1.75, kademe ? KADEME[kademe][1] : 9)); R.setSize(W, H, false); K.aspect = W / H; K.updateProjectionMatrix(); son = -1; }
  new ResizeObserver(boyut).observe(tuval); boyut();
  const hedef = () => { const r = bolum.getBoundingClientRect(); return sinir((74 - r.top) / (r.height - tuval.clientHeight)); };
  // Yavaş ekran kartında kalite kademe kademe düşer: küçük gölge, az piksel, gölgesiz
  function kalite(n) {
    kademe = n; const [golge] = KADEME[n];
    if (golge) { g.shadow.mapSize.set(golge, golge); if (g.shadow.map) { g.shadow.map.dispose(); g.shadow.map = null; } } else g.castShadow = false;
    boyut();
  }
  const zorla = new URLSearchParams(location.search).get('kalite');
  if (zorla) kalite(sinir(+zorla | 0, 0, 4));
  let gorunur = false, P = hedef(), once = 0;
  const dongu = (z) => {
    if (!gorunur) return;
    const ham = z - once, dt = Math.min(0.05, ham / 1000); once = z;
    if (P !== hedef() && ham < 400 && !zorla && document.hasFocus()) { yavas += ham; if (++sayac === 10) { if (yavas / 10 > 27 && kademe < 4) kalite(kademe + 1); yavas = sayac = 0; } }
    P += (hedef() - P) * (1 - Math.exp(-dt * 9)); if (Math.abs(hedef() - P) < 0.0002) P = hedef();
    if (P !== son) { son = P; kur(P); R.render(S, K); }
    requestAnimationFrame(dongu);
  };
  new IntersectionObserver(([x]) => { const y = gorunur; gorunur = x.isIntersecting; if (gorunur && !y) { once = performance.now(); requestAnimationFrame(dongu); } }).observe(bolum);
  kur(P); R.render(S, K);
}
