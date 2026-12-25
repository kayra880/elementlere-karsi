"use strict";
// =====================================================================
//   3D MODEL ÜRETİCİSİ: iskelet, gövde, kumaş, zırh, silah
//   Koordinat: x sağa, y aşağı (0-300, ayak 280), z izleyene doğru
// =====================================================================
const K = { KOK: 0, GOVDE: 1, BAS: 2, AGIZ: 3, UKS: 4, OKS: 5, ELS: 6, UKL: 7, OKL: 8, ELL: 9, UBS: 10, ABS: 11, AYS: 12, UBL: 13, ABL: 14, AYL: 15,
  ETEK: 16, PEL: 17, SIL0: 18, SIL1: 19, SOL0: 20, SOL1: 21 };
const KEMIK_SAYI = 22;
const _hip = Math.hypot;

/** basit çokgeni üçgenlere böler (kulak kesme); sıra numaraları döner */
function ucgenle(n) {
  let alan = 0;
  for (let i = 0, o = n.length - 1; i < n.length; o = i++) alan += n[o][0] * n[i][1] - n[i][0] * n[o][1];
  const k = n.map((_, i) => i), c = [];
  if (alan < 0) k.reverse();
  const yon = (a, b, d) => (b[0] - a[0]) * (d[1] - a[1]) - (b[1] - a[1]) * (d[0] - a[0]);
  let son = 0;
  while (k.length > 3 && son++ < 400) {
    let kesildi = false;
    for (let i = 0; i < k.length; i++) {
      const a = n[k[(i + k.length - 1) % k.length]], b = n[k[i]], d = n[k[(i + 1) % k.length]];
      if (yon(a, b, d) <= 1e-6) continue;
      if (k.some(q => { const z = n[q]; return z !== a && z !== b && z !== d && yon(a, b, z) > 1e-6 && yon(b, d, z) > 1e-6 && yon(d, a, z) > 1e-6; })) continue;
      c.push([k[(i + k.length - 1) % k.length], k[i], k[(i + 1) % k.length]]);
      k.splice(i, 1);
      kesildi = true;
      break;
    }
    if (!kesildi) k.splice(0, 1);
  }
  if (k.length === 3) c.push([k[0], k[1], k[2]]);
  return c;
}

/** ön yüzeyin derinlik haritası: süsler gövdenin üstüne oturur */
class Yukseklik {
  constructor() { this.h = new Float32Array(110 * 110).fill(NaN); }
  _i(x, y) { const a = Math.round(x / 3) + 5, b = Math.round(y / 3) + 5; return a < 0 || b < 0 || a >= 110 || b >= 110 ? -1 : b * 110 + a; }
  al(x, y) { const i = this._i(x, y); return i < 0 ? NaN : this.h[i]; }
  yaz(x0, y0, x1, y1, f) {
    for (let y = Math.floor(y0 / 3) * 3; y <= y1; y += 3) for (let x = Math.floor(x0 / 3) * 3; x <= x1; x += 3) {
      const z = f(x, y);
      if (z !== z) continue;
      const i = this._i(x, y);
      if (i >= 0 && !(this.h[i] > z)) this.h[i] = z;
    }
  }
}

/** köşeleri toplar: yer, yön, renk, malzeme, kemik */
class Orgu {
  constructor() {
    this.p = []; this.n = []; this.c = []; this.b = []; this.i = []; this.vur = []; this.hb = 0;
    this.rk = [200, 200, 200]; this.mal = 0; this.kem = 0; this.kemf = null; this.flex = null; this.kayit = true;
  }
  renk(c, mal = 0) { this.rk = c; this.mal = mal; return this; }
  nokta(x, y, z, nx, ny, nz) {
    const u = _hip(nx, ny, nz) || 1, c = this.rk;
    this.p.push(x, y, z);
    this.n.push(nx / u, ny / u, nz / u, this.flex ? this.flex(x, y, z) : 0);
    this.c.push(Math.min(255, c[0]), Math.min(255, c[1]), Math.min(255, c[2]), this.mal);
    this.b.push(this.kemf ? this.kemf(x, y) : this.kem);
    return this.p.length / 3 - 1;
  }
  /** son parçanın köşelerini isabet kaydına ekler */
  hit() { const n = this.p.length / 3; if (this.kayit && n > this.hb) this.vur.push([this.hb, n]); this.hb = n; }

  /** f(u, v) -> [x, y, z] yüzeyi; yönleri komşulardan bulur. boya(u, v) rengi değiştirebilir */
  yuzey(nu, nv, f, kapali = true, boya = null) {
    const P = [], w = nu + 1;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(f(i / nu, j / nv));
    const N = [];
    let yon = 0, mx = 0, my = 0, mz = 0;
    for (const p of P) { mx += p[0] / P.length; my += p[1] / P.length; mz += p[2] / P.length; }
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const a = P[j * w + (i > 0 ? i - 1 : kapali ? nu - 1 : 0)], b = P[j * w + (i < nu ? i + 1 : kapali ? 1 : nu)];
      let c = P[Math.max(0, j - 1) * w + i], d = P[Math.min(nv, j + 1) * w + i];
      let ax = b[0] - a[0], ay = b[1] - a[1], az = b[2] - a[2];
      if (_hip(ax, ay, az) < 1e-3) {                        // kutup: komşu halkanın yönünü kullan
        const o = j === 0 ? 1 : j - 1, e = P[o * w + (i > 0 ? i - 1 : nu - 1)], g = P[o * w + (i < nu ? i + 1 : 1)];
        ax = g[0] - e[0]; ay = g[1] - e[1]; az = g[2] - e[2];
      }
      const bx = d[0] - c[0], by = d[1] - c[1], bz = d[2] - c[2], n = [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx], q = P[j * w + i];
      N.push(n);
      yon += (q[0] - mx) * n[0] + (q[1] - my) * n[1] + (q[2] - mz) * n[2];
    }
    const s = yon < 0 ? -1 : 1, bas = this.p.length / 3, rk = this.rk;
    for (let k = 0; k < P.length; k++) {
      if (boya) this.rk = boya(k % w / nu, Math.floor(k / w) / nv) || rk;
      this.nokta(P[k][0], P[k][1], P[k][2], N[k][0] * s, N[k][1] * s, N[k][2] * s);
    }
    this.rk = rk;
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
      const a = bas + j * w + i;
      this.i.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
    }
  }

  /** halkalar: [y, yarı en, yarı derinlik, orta x, orta z]; üst üste gövde kesitleri */
  govde(H, seg = 16, us = 2.4, kapak = true, boya = null) {
    const L = kapak ? [[H[0][0] - 0.2, 0.01, 0.01, H[0][3], H[0][4]], ...H, [H.at(-1)[0] + 0.2, 0.01, 0.01, H.at(-1)[3], H.at(-1)[4]]] : H, nv = L.length - 1;
    this.yuzey(seg, nv, (u, v) => {
      const [y, rx, rz, cx = 150, cz = 0] = L[Math.round(v * nv)], a = u * TAU, c = Math.cos(a), s = Math.sin(a), e = 2 / us;
      return [cx + Math.sign(c) * Math.abs(c) ** e * rx, y, cz + Math.sign(s) * Math.abs(s) ** e * rz];
    }, true, boya);
    const h = H.map(([y, rx, , cx = 150]) => [y, rx, cx]);
    this.hit("cok", [...h.map(([y, rx, cx]) => [cx - rx, y]), ...h.reverse().map(([y, rx, cx]) => [cx + rx, y])].flat());
  }

  elipsoid(x, y, z, a, b, d, seg = 12) {
    const nv = Math.max(4, Math.round(seg * 0.6)), w = seg + 1, bas = this.p.length / 3;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= seg; i++) {
      const t = j / nv * Math.PI, u = i / seg * TAU, X = Math.sin(t) * Math.cos(u), Y = -Math.cos(t), Z = Math.sin(t) * Math.sin(u);
      this.nokta(x + X * a, y + Y * b, z + Z * d, X / a, Y / b, Z / d);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < seg; i++) { const q = bas + j * w + i; this.i.push(q, q + 1, q + w, q + 1, q + w + 1, q + w); }
    this.hit("elips", [x, y, a, b]);
  }

  /** iki ucu yuvarlak, incelen boru */
  kapsul(a, b, ra, rb = ra, seg = 9) {
    let dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
    const u = _hip(dx, dy, dz) || 1e-3;
    dx /= u; dy /= u; dz /= u;
    let ex = Math.abs(dz) < 0.9 ? [dy, -dx, 0] : [0, dz, -dy];
    const q = _hip(...ex) || 1;
    ex = ex.map(v => v / q);
    const ey = [dy * ex[2] - dz * ex[1], dz * ex[0] - dx * ex[2], dx * ex[1] - dy * ex[0]];
    const R = [[-ra, 0.01], [-ra * 0.7, ra * 0.71], [0, ra], [u, rb], [u + rb * 0.7, rb * 0.71], [u + rb, 0.01]], w = seg + 1, bas = this.p.length / 3, D = [-1, -0.7, 0, 0, 0.7, 1];
    R.forEach(([t, r], j) => {
      for (let i = 0; i <= seg; i++) {
        const g = i / seg * TAU, c = Math.cos(g), s = Math.sin(g), nx = ex[0] * c + ey[0] * s, ny = ex[1] * c + ey[1] * s, nz = ex[2] * c + ey[2] * s, k = Math.sqrt(1 - D[j] * D[j]);
        this.nokta(a[0] + dx * t + nx * r, a[1] + dy * t + ny * r, a[2] + dz * t + nz * r, nx * k + dx * D[j], ny * k + dy * D[j], nz * k + dz * D[j]);
      }
    });
    for (let j = 0; j < 5; j++) for (let i = 0; i < seg; i++) { const g = bas + j * w + i; this.i.push(g, g + 1, g + w, g + 1, g + w + 1, g + w); }
    this.hit("kapsul", [a[0], a[1], b[0], b[1], Math.max(ra, rb)]);
  }

  /** ekrana bakan halka */
  halka(x, y, z, r, t, a = 1, seg = 28) {
    this.yuzey(seg, 6, (u, v) => { const g = u * TAU, h = v * TAU, q = r + Math.cos(h) * t; return [x + Math.cos(g) * q, y + Math.sin(g) * q * a, z + Math.sin(h) * t]; });
    if (r < 60) this.hit("elips", [x, y, r, r * a]);
  }

  kutu3(x0, y0, z0, x1, y1, z1) {
    for (const [n, a, b, c, d] of [[[0, 0, 1], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [[0, 0, -1], [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]],
      [[-1, 0, 0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], [[1, 0, 0], [x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]],
      [[0, -1, 0], [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [[0, 1, 0], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]]) {
      const k = [a, b, c, d].map(p => this.nokta(...p, ...n));
      this.i.push(k[0], k[1], k[2], k[0], k[2], k[3]);
    }
    this.hit("cok", [x0, y0, x1, y0, x1, y1, x0, y1]);
  }

  /** köşeli kaya: bozulmuş küre, düz yüzlü */
  kaya(x, y, z, a, b, d, tohum = 1, seg = 7, sert = 0.28) {
    const r = new Rastgele(tohum), nv = Math.max(3, Math.round(seg * 0.65)), P = [], rk = this.rk;
    for (let j = 0; j <= nv; j++) {
      const s = [];
      for (let i = 0; i < seg; i++) {
        const t = j / nv * Math.PI, u = (i + (j % 2) * 0.5) / seg * TAU, k = j === 0 || j === nv ? 0.9 : 1 - sert + r.random() * sert * 1.5;
        s.push([x + Math.sin(t) * Math.cos(u) * a * k, y - Math.cos(t) * b * k, z + Math.sin(t) * Math.sin(u) * d * k]);
      }
      P.push(s);
    }
    const uc = (p, q, g) => {
      const ux = q[0] - p[0], uy = q[1] - p[1], uz = q[2] - p[2], vx = g[0] - p[0], vy = g[1] - p[1], vz = g[2] - p[2];
      let n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
      if (_hip(...n) < 0.01) return;
      if (n[0] * (p[0] + q[0] + g[0] - 3 * x) + n[1] * (p[1] + q[1] + g[1] - 3 * y) + n[2] * (p[2] + q[2] + g[2] - 3 * z) < 0) n = n.map(v => -v);
      const k = 0.9 + r.random() * 0.2;
      this.rk = [rk[0] * k, rk[1] * k, rk[2] * k];
      // yüz yönü ile küre yönü karışımı: köşeli ama yumuşak
      const m = [p, q, g].map(w => { const h = _hip(...n), e = [(w[0] - x) / a, (w[1] - y) / b, (w[2] - z) / d], f = _hip(...e) || 1; return this.nokta(...w, n[0] / h + e[0] / f * 0.35, n[1] / h + e[1] / f * 0.35, n[2] / h + e[2] / f * 0.35); });
      this.i.push(...m);
    };
    for (let j = 0; j < nv; j++) for (let i = 0; i < seg; i++) {
      const i2 = (i + 1) % seg, A = P[j][i], B = P[j][i2], C = P[j + 1][i], D = P[j + 1][i2];
      if (j % 2) { uc(A, B, D); uc(A, D, C); } else { uc(A, B, C); uc(B, D, C); }
    }
    this.rk = rk;
    this.hit("elips", [x, y, a * 0.95, b * 0.95]);
  }

  /** yaprak kümesi: koyu bir çekirdeğin çevresinde dışa bakan küçük yapraklar */
  yaprak(x, y, z, a, b, d, adet, boy, tohum = 1) {
    const r = new Rastgele(tohum * 7 + 3), c = this.rk;
    this.rk = c.map(v => v * 0.52);
    this.elipsoid(x, y, z, a * 0.84, b * 0.84, d * 0.84, 9);
    for (let i = 0; i < adet; i++) {
      const Y = 1 - 2 * (i + 0.5) / adet, u = i * 2.39996 + r.uniform(-0.3, 0.3), q = Math.sqrt(1 - Y * Y), X = q * Math.cos(u), Z = q * Math.sin(u), k = r.uniform(0.84, 1.1);
      const px = x + X * a * k, py = y - Y * b * k, pz = z + Z * d * k, w = boy * r.uniform(0.7, 1.25), t = r.uniform(0, TAU);
      // yüzeye yatık iki eksen; ucu dışa ve aşağı doğru kıvrılır
      let e1 = [-Z, 0, X], m = _hip(...e1) || 1; e1 = m < 0.05 ? [1, 0, 0] : e1.map(v => v / m);
      const N = [X, -Y, Z], e2 = [N[1] * e1[2] - N[2] * e1[1], N[2] * e1[0] - N[0] * e1[2], N[0] * e1[1] - N[1] * e1[0]], C = Math.cos(t), S = Math.sin(t);
      const A = e1.map((v, j) => v * C + e2[j] * S), B = e1.map((v, j) => e2[j] * C - v * S), f = r.uniform(0.78, 1.18) * (0.8 + 0.28 * Y) * (0.75 + 0.25 * k);
      this.rk = [c[0] * f * r.uniform(0.92, 1.12), c[1] * f, c[2] * f * r.uniform(0.85, 1.05)];
      const nk = (p, s, h) => this.nokta(px + A[0] * p + B[0] * s + N[0] * h, py + A[1] * p + B[1] * s + N[1] * h + Math.max(0, p) * 0.25, pz + A[2] * p + B[2] * s + N[2] * h, X / a * 60 + A[0] * 0.25, -Y / b * 60 + A[1] * 0.25 - 0.15, Z / d * 60 + A[2] * 0.25);
      const n0 = nk(-w * 0.8, 0, -w * 0.15), n1 = nk(0, w * 0.5, w * 0.12), n2 = nk(w, 0, w * 0.4), n3 = nk(0, -w * 0.5, w * 0.12);
      this.i.push(n0, n1, n2, n0, n2, n3);
    }
    this.rk = c;
  }

  /** çam dalının ucu: aşağı sarkan sivri dallar */
  igne(x, y0, z, y1, w, adet, tohum = 1) {
    const r = new Rastgele(tohum * 5 + 1), c = this.rk;
    for (const [k, n] of [[1, adet], [0.66, Math.round(adet * 0.7)], [0.36, Math.round(adet * 0.45)]]) for (let i = 0; i < n; i++) {
      const a = (i + r.uniform(-0.3, 0.3)) / n * TAU, X = Math.cos(a), Z = Math.sin(a), R = w * k, y = y0 + (y1 - y0) * (1 - k), L = w * r.uniform(0.24, 0.42), g = Math.max(2, TAU * R / n * 0.75), f = r.uniform(0.75, 1.25);
      this.rk = c.map(v => v * f);
      const n0 = this.nokta(x + X * R * 0.82 - Z * g * 0.5, y - L * 0.45, z + Z * R * 0.82 + X * g * 0.5, X, -0.9, Z), n1 = this.nokta(x + X * R * 0.82 + Z * g * 0.5, y - L * 0.45, z + Z * R * 0.82 - X * g * 0.5, X, -0.9, Z), n2 = this.nokta(x + X * (R + L * 0.75), y + L * 0.4, z + Z * (R + L * 0.75), X, -0.35, Z);
      this.i.push(n0, n1, n2);
    }
    this.rk = c;
  }

  koni(x, y0, z, y1, r0, r1, seg = 7, ex = 0, ez = 0) {
    this.yuzey(seg, 1, (u, v) => { const a = u * TAU, r = r0 + (r1 - r0) * v; return [x + ex * v + Math.cos(a) * r, y0 + (y1 - y0) * v, z + ez * v + Math.sin(a) * r]; });
  }

  /** kalınlaştırılmış çokgen. taban(x,y): ön kenarın derinliği, duv: yan duvar, kal: şişkinlik */
  cokgen(n, taban, duv, kal, L = 15, arka = true) {
    n = n.filter((p, i) => { const q = n[(i + 1) % n.length]; return _hip(p[0] - q[0], p[1] - q[1]) > 0.3; });
    if (n.length < 3) return;
    const V = n.map(p => [p[0], p[1]]);
    let U = ucgenle(n);
    for (let tur = 0; tur < 3; tur++) {                     // uzun kenarları ortadan böl
      const orta = new Map(), Y = [];
      const m = (a, b) => {
        const p = V[a], q = V[b];
        if (_hip(p[0] - q[0], p[1] - q[1]) <= L) return -1;
        const k = a < b ? a * 8192 + b : b * 8192 + a;
        let i = orta.get(k);
        if (i === undefined) { i = V.length; V.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]); orta.set(k, i); }
        return i;
      };
      for (const [a, b, c] of U) {
        const x = m(a, b), y = m(b, c), z = m(c, a);
        if (x < 0 && y < 0 && z < 0) Y.push([a, b, c]);
        else if (x >= 0 && y >= 0 && z >= 0) Y.push([a, x, z], [x, b, y], [z, y, c], [x, y, z]);
        else if (x >= 0 && y >= 0) Y.push([a, x, c], [x, y, c], [x, b, y]);
        else if (y >= 0 && z >= 0) Y.push([b, y, a], [y, z, a], [y, c, z]);
        else if (z >= 0 && x >= 0) Y.push([c, z, b], [z, x, b], [z, a, x]);
        else if (x >= 0) Y.push([a, x, c], [x, b, c]);
        else if (y >= 0) Y.push([b, y, a], [y, c, a]);
        else Y.push([c, z, b], [z, a, b]);
      }
      if (!orta.size) break;
      U = Y;
    }
    const kenarda = p => {                                  // en yakın kenar: uzaklık ve dışa yön
      let en = 1e9, nx = 0, ny = 0;
      for (let i = 0, o = n.length - 1; i < n.length; o = i++) {
        const a = n[o], b = n[i], ux = b[0] - a[0], uy = b[1] - a[1], t = Math.max(0, Math.min(1, ((p[0] - a[0]) * ux + (p[1] - a[1]) * uy) / (ux * ux + uy * uy || 1))), dx = a[0] + ux * t - p[0], dy = a[1] + uy * t - p[1], d = _hip(dx, dy);
        if (d < en) { en = d; const u = _hip(ux, uy) || 1; if (d > 0.4) { nx = dx / d; ny = dy / d; } else { nx = uy / u; ny = -ux / u; } }
      }
      return [en, nx, ny];
    };
    let alan = 0, icR = 0;
    for (let i = 0, o = n.length - 1; i < n.length; o = i++) alan += n[o][0] * n[i][1] - n[i][0] * n[o][1];
    const isaret = alan > 0 ? 1 : -1, KN = V.map(kenarda);
    for (const k of KN) icR = Math.max(icR, k[0]);
    const R = Math.max(1, Math.min(kal * 1.3, icR || 1)), T = V.map(p => taban(p[0], p[1]));
    const yan = (on) => V.map((p, i) => {
      let [d, nx, ny] = KN[i];
      if (d <= 0.4) { nx *= isaret; ny *= isaret; }
      const s = 1 - Math.min(1, d / R), h = kal * Math.sqrt(1 - s * s), g = s * 0.85;
      return this.nokta(p[0], p[1], on ? T[i] + h : T[i] - duv - h, nx * g, ny * g, (on ? 1 : -1) * Math.sqrt(1 - g * g));
    });
    const on = yan(true);
    for (const [a, b, c] of U) this.i.push(on[a], on[b], on[c]);
    const say = new Map();
    for (const [a, b, c] of U) for (const [p, q] of [[a, b], [b, c], [c, a]]) { const k = Math.min(p, q) * 8192 + Math.max(p, q); say.set(k, say.has(k) ? null : [p, q]); }
    if (arka) { const ar = yan(false); for (const [a, b, c] of U) this.i.push(ar[a], ar[c], ar[b]); }
    if (duv > 0.5) for (const e of say.values()) {
      if (!e) continue;
      const [a, b] = e, p = V[a], q = V[b], u = _hip(q[0] - p[0], q[1] - p[1]) || 1, nx = (q[1] - p[1]) / u, ny = -(q[0] - p[0]) / u;
      const k = [this.nokta(p[0], p[1], T[a], nx, ny, 0), this.nokta(q[0], q[1], T[b], nx, ny, 0), this.nokta(q[0], q[1], T[b] - duv, nx, ny, 0), this.nokta(p[0], p[1], T[a] - duv, nx, ny, 0)];
      this.i.push(k[0], k[1], k[2], k[0], k[2], k[3]);
    }
    this.hit("cok", n.flat());
    return (x, y) => {                                      // derinlik haritası için ön yüz
      let ic = false;
      for (let i = 0, o = n.length - 1; i < n.length; o = i++) if ((n[i][1] > y) !== (n[o][1] > y) && x < (n[o][0] - n[i][0]) * (y - n[i][1]) / (n[o][1] - n[i][1]) + n[i][0]) ic = !ic;
      if (!ic) return NaN;
      const s = 1 - Math.min(1, kenarda([x, y])[0] / R);
      return taban(x, y) + kal * Math.sqrt(1 - s * s);
    };
  }

  /** ekran kartına gidecek veri: köşe başına 24 bayt */
  paket() {
    const n = this.p.length / 3, a = new ArrayBuffer(n * 24), f = new Float32Array(a), s = new Int8Array(a), u = new Uint8Array(a);
    for (let i = 0; i < n; i++) {
      f[i * 6] = this.p[i * 3]; f[i * 6 + 1] = this.p[i * 3 + 1]; f[i * 6 + 2] = this.p[i * 3 + 2];
      for (let k = 0; k < 4; k++) { s[i * 24 + 12 + k] = Math.max(-127, Math.min(127, this.n[i * 4 + k] * 127)); u[i * 24 + 16 + k] = Math.max(0, Math.min(255, this.c[i * 4 + k])); }
      u[i * 24 + 20] = this.b[i];
    }
    return { a, i: n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), n: this.i.length };
  }
}

// ---------------- malzeme: 0-120 metal parlaklığı, 128-255 kendi ışığı ----------------
const METAL = 105, ISIK = 215;
function malzeme(c, ctx) {
  const mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]), doy = (mx - mn) / (mx || 1);
  if (mx >= 250 && doy > 0.55 && ctx !== "sac") return c[2] > 230 || c[0] > 230 && c[1] < 235 ? 190 : 165;
  if (ctx === "arka" && mx > 235) return 160;
  if (ctx !== "deri" && ctx !== "sac") {
    if (doy < 0.24 && mx > 90 && mx < 242) return METAL;                       // çelik
    if (c[0] > 180 && c[1] > 125 && c[1] < 222 && c[2] < 125 && c[0] > c[1]) return METAL;   // altın, tunç
  }
  return ctx === "silah" ? 40 : 0;
}

/** 2B çizim komutlarını 3D parçaya çevirir: her yeni parça öncekinin önüne oturur */
class Tuval3 {
  constructor(o) { this.o = o; this.k = 1; this.don = null; this.ctx("govde", K.GOVDE); }
  ctx(ad, kem, { z0 = 0, H = null } = {}) {
    this.ad = ad; this.z0 = z0; this.H = H || new Yukseklik(); this.sira = 0; this.bas_no = 0;
    if (typeof kem === "function") { this.o.kemf = kem; } else { this.o.kemf = null; this.o.kem = kem; }
    return this;
  }
  _z(x, y) { const z = this.H.al(x, y); return z === z ? z : null; }
  _bos(x) { this.sira++; return this.ad === "arka" ? this.z0 + Math.min(16, this.sira * 1.1) - Math.max(0, Math.abs(x - 150) - 34) * 0.28 : this.z0 + Math.min(4, this.sira * 0.2); }
  _renk(c) { this.o.renk(c, malzeme(c, this.ad)); }

  cok(c, ...n) {
    if (c.length > 3 && c[3] === 0) return;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, alan = 0, cev = 0, mx = 0, my = 0;
    n.forEach((p, i) => { const q = n[(i + 1) % n.length]; x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); alan += p[0] * q[1] - q[0] * p[1]; cev += _hip(p[0] - q[0], p[1] - q[1]); mx += p[0] / n.length; my += p[1] / n.length; });
    const inr = Math.abs(alan) / (cev || 1), w = x1 - x0;
    this._renk(c);
    if (this.ad === "arka") n = n.map(p => [150 + (p[0] - 150) * 0.84, p[1]]);
    let f;
    const orta = this._z(mx, my);
    if (["ust", "bas", "sac"].includes(this.ad) && w >= 46 && Math.abs((x0 + x1) / 2 - 150) < 16 && (y1 - y0 > 26 || my < 56)) {   // başı saran miğfer, saç, taç
      const k = this.bas_no++;
      let tepe = 0;
      n.forEach((p, i) => { const a = n[(i + n.length - 1) % n.length], b = n[(i + 1) % n.length]; if (p[1] < a[1] - 5 && p[1] < b[1] - 5) tepe++; });
      if (tepe >= 3 && my < 60) return this._tac(n, w / 2);   // taç: başı çepeçevre sarar
      const kuc = Math.min(1, w / 62), kal = Math.min(22, inr * 1.7 + 6) * kuc + 1;
      f = this.o.cokgen(n, () => 13 + k * 1.6, 24 + k, kal, 13);
    } else if (orta !== null) {                             // yüzeye oturan süs
      const kal = Math.max(0.8, Math.min(this.ad === "silah" ? 4 : 3.2, inr * 0.3)), H = this.H, taban = (x, y) => { const z = H.al(x, y); return (z === z ? z : Math.min(orta, orta * 0.35)) + 0.6; };
      f = this.o.cokgen(n, taban, 5, kal, 11, this.ad !== "govde");
    } else {
      const ince = cev > 0 && inr / cev < 0.035, buyuk = this.ad === "silah" || this.ad === "sol";
      const kal = Math.max(1, Math.min(buyuk ? 12 : 8, inr * (ince ? 0.35 : 0.8))), duv = buyuk ? (ince ? 0.8 : Math.min(14, inr * 0.8)) : Math.min(5, inr * 0.5), z = this._bos(mx), arka = this.ad === "arka";
      f = this.o.cokgen(n, arka ? (x => z - Math.max(0, Math.abs(x - 150) - 34) * 0.28) : (() => z + duv / 2), duv, kal);
    }
    if (f) this.H.yaz(x0, y0, x1, y1, f);
  }

  /** düz çizilmiş tacı halka olarak büker */
  _tac(n, R) {
    const o = this.o;
    for (const yon of [1, -1]) {
      const bas = o.p.length / 3;
      o.cokgen(n, () => 1.6, 3.2, 1, 9);
      for (let i = bas; i < o.p.length / 3; i++) {
        const f = sinirla((o.p[i * 3] - 150) / R, -1, 1) * Math.PI / 2, r = R * 0.94 + o.p[i * 3 + 2], c = Math.cos(f), s = Math.sin(f), nx = o.n[i * 4], nz = o.n[i * 4 + 2];
        o.p[i * 3] = 150 + r * s; o.p[i * 3 + 1] += 5; o.p[i * 3 + 2] = yon * r * c;
        o.n[i * 4] = nx * c + nz * s; o.n[i * 4 + 2] = yon * (nz * c - nx * s);
      }
      if (yon > 0) this.H.yaz(150 - R, Math.min(...n.map(p => p[1])) + 5, 150 + R, Math.max(...n.map(p => p[1])) + 5, (x) => R * Math.sqrt(Math.max(0, 1 - ((x - 150) / R) ** 2)) + 2);
    }
  }

  _elips(c, x, y, a, b, kalin = 0) {
    if (a < 0.8 || b < 0.8) return;
    this._renk(c);
    const z = this._z(x, y), r = Math.min(a, b), H = this.H;
    if (kalin) { const zz = z !== null ? z + 1 : this._bos(x); return this.o.halka(x, y, zz, a - kalin / 2, kalin / 2, b / a, a > 40 ? 40 : 20); }
    let rz, zc;
    if (["ust", "bas"].includes(this.ad) && a > 34 && a > b * 2.4) { rz = a * 0.8; b *= 0.45; zc = 0; }   // şapka kenarı
    else if (z !== null) { rz = Math.max(1, Math.min(r * 0.62, 9)); zc = z - rz * 0.3; }
    else { rz = this.ad === "arka" && r > 18 ? 4 : r > 29 && this.ad !== "bas" ? r * 0.24 : r * 0.92; zc = this._bos(x) + (this.ad === "arka" ? 0 : 0); }
    this.o.elipsoid(x, y, zc, a, b, rz, r < 4 ? 6 : r < 12 ? 9 : 16);
    H.yaz(x - a, y - b, x + a, y + b, (u, v) => { const q = 1 - ((u - x) / a) ** 2 - ((v - y) / b) ** 2; return q > 0 ? zc + rz * Math.sqrt(q) : NaN; });
  }
  daire(c, p, r, kalin = 0) { if (!(c.length > 3 && c[3] === 0)) this._elips(c, p[0], p[1], r, r, kalin); }
  elips(c, x, y, w, h, kalin = 0) { this._elips(c, x + w / 2, y + h / 2, w / 2, h / 2, kalin); }
  kutu(c, x, y, w, h) { this.cok(c, [x, y], [x + w, y], [x + w, y + h], [x, y + h]); }
  cizgi(c, a, b, g) { this.yol(c, [a, b], g); }

  yol(c, n, g) {
    this._renk(c);
    const r = Math.max(0.7, g / 2), P = [];
    const dolu_ = n.every(p => this._z(p[0], p[1]) !== null);
    if (dolu_) {                                            // yüzeyi izleyen şerit
      for (let i = 0; i < n.length; i++) {
        const a = n[i], b = n[i + 1];
        if (!b) { P.push([...a, this._z(...a)]); break; }
        const m = Math.max(1, Math.ceil(_hip(b[0] - a[0], b[1] - a[1]) / 12));
        for (let k = 0; k < m; k++) { const x = a[0] + (b[0] - a[0]) * k / m, y = a[1] + (b[1] - a[1]) * k / m; P.push([x, y, this._z(x, y) ?? this._z(...a)]); }
      }
      for (const p of P) p[2] -= r * 0.35;
    } else {
      const z = this._bos((n[0][0] + n.at(-1)[0]) / 2);
      for (const p of n) P.push([p[0], p[1], this.ad === "arka" ? z - Math.max(0, Math.abs(p[0] - 150) - 34) * 0.28 : z]);
    }
    for (let i = 1; i < P.length; i++) this.o.kapsul(P[i - 1], P[i], r, r, g < 4 ? 5 : g < 9 ? 7 : 10);
    if (g >= 5) for (let i = 1; i < P.length; i++) {
      const a = P[i - 1], b = P[i], dx = b[0] - a[0], dy = b[1] - a[1], u = dx * dx + dy * dy || 1;
      this.H.yaz(Math.min(a[0], b[0]) - r, Math.min(a[1], b[1]) - r, Math.max(a[0], b[0]) + r, Math.max(a[1], b[1]) + r, (x, y) => {
        const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / u)), d = _hip(x - a[0] - dx * t, y - a[1] - dy * t);
        return d < r ? a[2] + (b[2] - a[2]) * t + Math.sqrt(r * r - d * d) : NaN;
      });
    }
  }
}

// ---------------- ortak insan ----------------
const _tekrar = (o, T, f) => { const e = o.kayit; f(); o.kayit = e; };

/** bir kemik boyunca kesitlerden kol / bacak: kesit [oran, yarıçap, öne kayma] */
function uzuv(o, kem, boy, kesit, seg = 11) {
  o.kemf = null; o.kem = kem;
  const nv = kesit.length - 1;
  o.yuzey(seg, nv, (u, v) => { const [t, r, k = 0] = kesit[Math.round(v * nv)], a = u * TAU; return [Math.cos(a) * r + k, t * boy, Math.sin(a) * r]; });
  o.hit("kapsul", [0, 0, 0, boy, Math.max(...kesit.map(q => q[1]))]);
}

function insan3(T, ten = [255, 205, 160], goz = [30, 30, 50], govde = [90, 90, 160], kol = null, bacak = [50, 45, 70], cizme = [60, 40, 30], kemer = [90, 60, 30], pelerin = null, sac = null, sac_tip = "kisa", sakal = null, sakal_tip = null, kas = "ofke", agiz = "duz", en = 38, etek = null, cuppe = null, arka = null, bas = null, ust = null, silah = null, sol = null, gogus = null, biyik = null) {
  const o = T.o, cx = 150;
  kol = doluysa(kol) || govde;
  o.rig = { etek: cuppe?.length > 0 ? 0.5 : etek?.length > 0 ? 0.75 : 1, omuz: en - 3, omuzY: 136, kalca: 14, uz: en + 50, ku: 34, ka: 29, en, L: [34, 31, 38, 35] };
  const deri = c => c === ten || esit(c, ten) || esit(c, bacak) && esit(kol, bacak);
  const giysi = c => { o.renk(c, deri(c) ? 0 : malzeme(c, "zirh") >= 128 ? 0 : malzeme(c, "zirh")); };
  const ed = en / 38, W_ = en;

  // ---- gövde ----
  T.ctx("govde", (x, y) => y > 206 ? K.ETEK : K.GOVDE);
  const GH = [[112, W_ * 0.42, 11], [116, W_ * 0.74, 15], [123, W_ * 0.97, 18.5 * ed], [134, W_, 21 * ed], [148, W_ * 0.95, 22 * ed], [164, W_ * 0.83, 19.5 * ed], [180, W_ * 0.7, 17 * ed], [194, W_ * 0.67, 16.5 * ed], [206, W_ * 0.7, 17.5 * ed]];
  giysi(govde);
  const gk = o.kemf; o.kemf = null; o.kem = K.GOVDE;
  o.govde(GH, 18, 2.35);
  if (deri(govde) || deri(kol)) {                           // çıplak ya da dar giysi: göğüs ve karın kasları
    o.renk(acik(govde, 0.05), 0);
    for (const y of [-1, 1]) o.elipsoid(cx + y * W_ * 0.42, 140, 13 * ed, W_ * 0.42, 14, 10.5 * ed, 12);
    for (const [y, r] of [[164, 7], [177, 6.5], [190, 6]]) for (const q of [-1, 1]) o.elipsoid(cx + q * 7, y, 12.5 * ed, 7.5, r, 6, 8);
  }
  o.kemf = gk;
  const on = (H) => (x, y) => {                             // gövdenin ön yüzü
    let i = H.findIndex(h => h[0] >= y);
    if (i < 1) return NaN;
    const a = H[i - 1], b = H[i], t = (y - a[0]) / (b[0] - a[0]), rx = a[1] + (b[1] - a[1]) * t, rz = a[2] + (b[2] - a[2]) * t, q = 1 - Math.abs((x - cx) / rx) ** 2.35;
    return q > 0 ? rz * q ** (1 / 2.35) : NaN;
  };
  T.H.yaz(cx - W_, 112, cx + W_, 206, on(GH));
  if (cuppe?.length > 0) {
    const CH = [[118, W_ * 0.8, 17], [124, W_ + 1, 20.5 * ed], [140, W_ + 1.5, 23.5 * ed], [165, W_ * 0.92, 22 * ed], [198, W_ * 0.86, 20.5 * ed], [222, W_ + 3, 33 * ed], [248, W_ + 9, 45 * ed], [271, W_ + 14, 54 * ed]];
    o.renk(cuppe, 0);
    o.flex = (x, y) => Math.max(0, (y - 205) / 65) * 0.5;
    const nv = CH.length - 1;
    o.yuzey(40, nv, (u, v) => { const [y, rx, rz] = CH[Math.round(v * nv)], a = u * TAU, k = 1 + Math.max(0, y - 198) / 70 * 0.09 * Math.cos(a * 9), c = Math.cos(a), s = Math.sin(a), e = 2 / 2.35; return [cx + Math.sign(c) * Math.abs(c) ** e * rx * k, y, Math.sign(s) * Math.abs(s) ** e * rz * k]; }, true, (u, v) => karistir(koyu(cuppe, 0.28), acik(cuppe, 0.06), 0.5 + 0.5 * Math.cos(u * TAU * 9)));
    o.hit("cok", [cx - W_, 122, cx + W_, 122, cx + W_ + 14, 268, cx - W_ - 14, 268]);
    // ön açıklık: içteki giysi görünür
    o.renk(govde, malzeme(govde, "zirh") >= 128 ? 0 : malzeme(govde, "zirh"));
    T.H.yaz(cx - W_ - 16, 118, cx + W_ + 16, 268, on(CH));
    o.flex = null;
    if (gogus === null || malzeme(govde, "zirh") > 0) T.cok(govde, [cx - 15, 120], [cx + 15, 120], [cx + 11, 192], [cx - 11, 192]);
  }
  T.ad = "govde";
  if (etek?.length > 0) {
    const EH = [[196, en * 0.74, 19 * ed], [210, en * 0.82, 22 * ed], [228, en * 0.92, 33 * ed], [246, en * 1.02, 45 * ed]];
    o.flex = (x, y) => Math.max(0, (y - 200) / 50) * 0.4;
    o.renk(etek, 0);
    o.yuzey(48, 3, (u, v) => { const [y, rx, rz] = EH[Math.round(v * 3)], a = u * TAU, k = 1 + (y - 196) / 50 * 0.07 * Math.cos(a * 12); return [cx + Math.cos(a) * rx * k, y, Math.sin(a) * rz * k]; }, true, u => karistir(koyu(etek, 0.32), etek, 0.5 + 0.5 * Math.cos(u * TAU * 12)));
    o.hit("cok", [cx - en * 0.74, 196, cx + en * 0.74, 196, cx + en, 244, cx - en, 244]);
    T.H.yaz(cx - en, 196, cx + en, 246, on(EH));
    o.flex = null;
  }
  // kemer
  o.kemf = null; o.kem = K.GOVDE;
  o.renk(kemer, malzeme(kemer, "zirh") >= 128 ? METAL : malzeme(kemer, "zirh"));
  const kr = cuppe || etek ? 1.16 : 1.05;
  o.govde([[192, en * 0.69 * kr, 17.2 * ed * kr], [194, en * 0.73 * kr, 18.6 * ed * kr], [204, en * 0.74 * kr, 19 * ed * kr], [206, en * 0.7 * kr, 18 * ed * kr]], 18, 2.35);
  o.renk(acik(kemer, 0.4), METAL);
  o.elipsoid(cx, 199, 19 * ed * kr, 8, 7.5, 3.5, 10);
  T.H.yaz(cx - en * 0.7, 192, cx + en * 0.7, 206, () => 20 * ed * kr);
  o.kemf = (x, y) => y > 208 ? K.ETEK : K.GOVDE;
  if (gogus) gogus(T);
  // ---- sırt ----
  if (pelerin?.length > 0) {
    o.kemf = null; o.kem = K.PEL;
    const nx = 14, ny = 8;
    o.flex = (x, y) => ((y - 118) / 140) ** 1.3;
    o.renk(pelerin, 0);
    o.yuzey(nx, ny, (u, v) => { const g = (en * 0.96 + v * 32) * (u * 2 - 1), k = Math.cos(u * Math.PI * 6) * (2 + v * 6); return [cx + g, 118 + v * 142 - Math.abs(u * 2 - 1) * v * 8, -21 * ed - v * 16 + k + Math.abs(u * 2 - 1) ** 3 * 14 * (1 - v * 0.7)]; }, false, (u, v) => karistir(koyu(pelerin, 0.35), acik(pelerin, 0.05), 0.5 + 0.5 * Math.cos(u * Math.PI * 6)));
    o.flex = null;
    o.hit("cok", [cx - en, 120, cx + en, 120, cx + en + 26, 250, cx - en - 26, 250]);
    o.renk(acik(pelerin, 0.12), 0);
    for (const y of [-1, 1]) o.elipsoid(cx + y * en * 0.72, 121, 3, 17, 7, 19 * ed, 10);
  }
  if (arka) {
    T.ctx("arka", K.GOVDE, { z0: -30 * ed });
    o.flex = (x) => Math.max(0, Math.abs(x - 150) - 40) / 100 * 0.55;
    arka(T);
    o.flex = null;
  }

  // ---- baş ----
  T.ctx("bas", K.BAS);
  o.renk(koyu(bas ? ten : ten, 0.12), 0);
  o.kapsul([cx, 104, -1], [cx, 122, -2], 10.5, 13, 12);
  if (sac?.length > 0 && sac_tip === "uzun") {              // sırta dökülen saç
    o.renk(koyu(sac, 0.1), 20);
    o.flex = (x, y) => Math.max(0, (y - 92) / 80) * 0.5;
    o.yuzey(20, 7, (u, v) => { const a = u * TAU, y = 66 + v * 104, r = [31, 35, 35.5, 36, 37, 36, 29, 6][Math.round(v * 7)], d = [16, 18, 17, 15, 14, 12, 9, 3][Math.round(v * 7)], k = 1 + 0.06 * Math.cos(a * 11); return [cx + Math.cos(a) * r * k, y, -15 - v * 9 + Math.sin(a) * d * k]; }, true, u => karistir(koyu(sac, 0.32), acik(sac, 0.08), 0.5 + 0.5 * Math.cos(u * TAU * 11)));
    o.hit("cok", [cx - 34, 74, cx + 34, 74, cx + 36, 160, cx - 36, 160]);
    o.flex = null;
  }
  if (bas) {
    bas(T);
  } else {
    o.renk(ten, 0);
    const nv = 12;
    o.yuzey(18, nv, (u, v) => { const t = v * Math.PI, a = u * TAU, y = -Math.cos(t), cene = y > 0.1 ? 1 - 0.3 * ((y - 0.1) / 0.9) ** 1.6 : 1, q = Math.sin(t); return [cx + Math.cos(a) * q * 30 * cene, 83 + y * 33.5, Math.sin(a) * q * (Math.sin(a) > 0 ? 27.5 : 29) * (0.86 + 0.14 * cene)]; });
    o.hit("elips", [cx, 83, 30, 33]);
    T.H.yaz(cx - 30, 50, cx + 30, 116, (x, y) => { const v = (y - 83) / 33.5, cene = v > 0.1 ? 1 - 0.3 * ((v - 0.1) / 0.9) ** 1.6 : 1, q = 1 - v * v - ((x - cx) / (30 * cene)) ** 2; return q > 0 ? 27.5 * Math.sqrt(q) : NaN; });
    for (const y of [-1, 1]) { o.elipsoid(cx + y * 30, 86, -2, 5, 8, 6, 8); }
    o.renk(acik(ten, 0.06), 0);
    o.elipsoid(cx, 90, 27.5, 4.2, 6.5, 5, 8);
    for (const y of [-1, 1]) {
      const gx = cx + y * 12.5, z = T._z(gx, 83) ?? 23;
      o.renk([250, 250, 252], 70); o.elipsoid(gx, 82.5, z - 2.2, 8, 6.2, 4.6, 10);
      const gp = Math.max(...goz) > 235 && Math.min(...goz) < 120;
      o.renk(goz, gp ? 190 : 60); o.elipsoid(gx + 0.5, 82.8, z + 1, 4.5, 4.9, 2.4, 9);
      o.renk(gp ? [255, 255, 235] : [14, 10, 18], gp ? 200 : 90); o.elipsoid(gx + 0.8, 82.8, z + 2.7, 2.1, 2.6, 1.2, 7);
      o.renk([255, 255, 255], 190); o.elipsoid(gx + 2.2, 80.7, z + 3.3, 1.1, 1.1, 0.7, 5);
      o.renk(koyu(ten, 0.1), 0); o.kapsul([gx - 7, 78.2, z - 0.5], [gx + 7, 78.2, z - 0.5], 2, 2, 6);
      const e = kas === "ofke" ? 5 : 0;
      o.renk(koyu(doluysa(sac) || [90, 60, 40], 0.25), 0);
      o.kapsul([cx + y * 22, 74 - e, (T._z(cx + y * 22, 74) ?? 17) - 0.5], [cx + y * 5.5, 74.5 + (e ? 1 : 0), (T._z(cx + y * 6, 74) ?? 26)], 2, 2.6, 6);
    }
    // ağız: konuşurken açılan kemik
    const zm = (T._z(cx, 101) ?? 22) + 0.4;
    o.kemf = null; o.kem = K.AGIZ;
    o.renk([70, 14, 22], 60);
    o.elipsoid(cx, 0, zm - 2.4, agiz === "sirit" ? 10.5 : 7.5, 3.4, 3.4, 10);
    o.renk([246, 244, 240], 70);
    o.elipsoid(cx, -1.3, zm - 1.9, agiz === "sirit" ? 9 : 5.4, 1, 3.2, 8);
    o.kem = K.BAS;
    o.renk(koyu(karistir(ten, [190, 70, 70], 0.4), 0.08), 30);
    const ke = agiz === "duz" ? 0 : agiz === "sirit" ? 4 : 2.6;
    o.kapsul([cx - (ke ? 10 : 8), 100.4 - ke, zm - 2.4], [cx, 99.4, zm + 0.3], 1.3, 1.7, 6);
    o.kapsul([cx, 99.4, zm + 0.3], [cx + (ke ? 10 : 8), 100.4 - ke, zm - 2.4], 1.7, 1.3, 6);
    if (sac?.length > 0 && sac_tip !== "yok") {
      T.ad = "sac";
      const sm = 24;
      const kafa = (yy, r, d) => { o.renk(sac, sm); o.yuzey(18, 6, (u, v) => { const a = u * TAU, t = v * Math.PI * (0.5 + 0.13 * Math.max(0, -Math.sin(a))), q = Math.sin(t); return [cx + Math.cos(a) * q * r, yy - Math.cos(t) * d, -2 + Math.sin(a) * q * (Math.sin(a) > 0 ? 28 : 33)]; }, true, (u, v) => karistir(koyu(sac, 0.18), acik(sac, 0.14), 0.5 + 0.5 * Math.cos(u * TAU * 9 + v * 3))); o.hit("elips", [cx, yy - d / 2, r, d / 2]); };
      const tel = (a, b, r, r2 = 0.6) => { o.renk(karistir(koyu(sac, 0.12), acik(sac, 0.1), (Math.abs(a[0] * 7 + b[1] * 3) % 10) / 10), sm); o.kapsul(a, b, r, r2, 7); };
      if (["kisa", "uzun"].includes(sac_tip)) {
        kafa(76, 33.5, 34);
        for (const [x, u, r] of [[-26, 10, 8], [-17, 13, 9], [-6, 11, 9.5], [6, 8, 9.5], [17, 12, 9], [26, 15, 8]]) { const z = Math.sqrt(Math.max(0, 1 - (x / 34) ** 2)); tel([cx + x * 0.72, 52, 12 + z * 7], [cx + x * 1.12, 56 + u, 6 + z * 22], r, 2); }
        for (const y of [-1, 1]) tel([cx + y * 28, 62, 4], [cx + y * 33, 88, 4], 7, 3);
      } else if (sac_tip === "diken") {
        kafa(74, 32.5, 31);
        for (const [x, y, z, dx, dy, dz] of [[-24, 60, 4, -24, -14, 2], [-16, 50, 8, -9, -28, 6], [-4, 46, 6, 2, -32, 8], [9, 47, 6, 9, -29, 4], [21, 55, 4, 22, -20, 0], [0, 48, -12, -4, -26, -14], [-16, 54, -14, -16, -18, -14], [17, 54, -14, 15, -20, -14], [-14, 58, 20, -8, 8, 9], [3, 56, 23, 5, 9, 8], [18, 58, 18, 10, 8, 6]]) tel([cx + x, y, z], [cx + x + dx, y + dy, z + dz], 9.5, 0.8);
      } else if (sac_tip === "bukle") {
        const r = new Rastgele(5);
        for (let i = 0; i < 40; i++) { const a = r.random() * TAU, t = r.random() * 1.75, q = Math.sin(t); const z = Math.sin(a) * q * 30; if (t > 1.05 && z > 6) continue; o.renk(karistir(koyu(sac, 0.14), acik(sac, 0.12), r.random()), sm); o.elipsoid(cx + Math.cos(a) * q * 31, 78 - Math.cos(t) * 32, z - 1, 9.5, 9, 9.5, 8); }
      }
      T.bas_no = 1;
    }
  }
  if (sakal?.length > 0) {
    const SB = sakal_tip === "uzun" ? 64 : sakal_tip === "dolgun" ? 32 : 20, SR = sakal_tip === "sivri" ? 13 : 25;
    o.renk(sakal, 20); o.kemf = null; o.kem = K.BAS;
    o.flex = (x, y) => Math.max(0, (y - 120) / 60) * 0.3;
    o.yuzey(20, 7, (u, v) => { const a = u * TAU, g = Math.sin(Math.min(1, v * 1.25 + 0.12) * Math.PI * 0.5) * (1 - Math.max(0, v - 0.45) ** 1.5 * 2.3), k = 1 + 0.07 * Math.cos(a * 9); return [cx + Math.cos(a) * SR * Math.max(0.03, g) * k, 103 + v * SB, 14 + (sakal_tip === "sivri" ? 6 : 0) + Math.sin(a) * 12 * Math.max(0.03, g) * k + (1 - v) * 1]; }, true, u => karistir(koyu(sakal, 0.25), acik(sakal, 0.08), 0.5 + 0.5 * Math.cos(u * TAU * 9)));
    o.flex = null;
    o.hit("cok", [cx - SR, 103, cx + SR, 103, cx + SR * 0.6, 103 + SB * 0.7, cx, 103 + SB, cx - SR * 0.6, 103 + SB * 0.7]);
    if (sakal_tip !== "sivri") for (const y of [-1, 1]) o.kapsul([cx + y * 27, 84, 6], [cx + y * 22, 108, 13], 5, 8, 8);
    for (const y of [-1, 1]) o.kapsul([cx + y * 2, 96.5, 27], [cx + y * 14, 101, 21], 3.4, 1.6, 7);
  }
  if (biyik?.length > 0) for (const y of [-1, 1]) { o.renk(biyik, 20); o.kem = K.BAS; let p = [cx, 97, 28]; for (const q of [[cx + y * 18, 101, 24], [cx + y * 34, 94, 18], [cx + y * 38, 80, 16]]) { o.kapsul(p, q, 3.2, 2.4, 7); p = q; } }
  if (ust) {
    T.ad = "ust"; T.z0 = 0;
    o.kemf = (x, y) => y > 104 && Math.abs(x - 150) > 38 || y > 118 ? K.GOVDE : K.BAS;
    ust(T);
  }

  // ---- kollar ----
  const [LU, LO, LB, LA] = o.rig.L, kg = 0.86 + ed * 0.14, elR = ten;
  for (const [u, on_, e] of [[K.UKL, K.OKL, K.ELL], [K.UKS, K.OKS, K.ELS]]) {
    const ciplak = deri(kol);
    giysi(kol);
    uzuv(o, u, LU, [[-0.26, 0.5], [-0.2, 7 * kg], [-0.06, 11.4 * kg], [0.14, 12 * kg], [0.42, 11.6 * kg, 0.8], [0.7, 9.6 * kg, 0.4], [1, 8.8 * kg], [1.16, 6 * kg], [1.22, 0.5]]);
    uzuv(o, on_, LO, [[-0.24, 0.5], [-0.14, 6.4 * kg], [0.02, 9 * kg], [0.28, 9.8 * kg, 0.5], [0.6, 8.2 * kg], [0.92, 6.8 * kg], [1.02, 0.5]]);
    if (!ciplak) {                                          // kol ağzı
      o.renk(acik(kemer, 0.15), malzeme(kemer, "zirh") >= 128 ? METAL : malzeme(kemer, "zirh")); o.kem = on_; o.kemf = null; const kr_ = o.kayit; o.kayit = false;
      o.yuzey(12, 3, (a, v) => [Math.cos(a * TAU) * (9.4 + (v > 0.3 && v < 0.7 ? 0.8 : -0.4)) * kg, LO * (0.62 + v * 0.34), Math.sin(a * TAU) * (9.4 + (v > 0.3 && v < 0.7 ? 0.8 : -0.4)) * kg]);
      o.kayit = kr_;
    }
    o.renk(elR, 0); o.kem = e;
    o.elipsoid(0, 2, 0, 8.4, 9.4, 8, 10);
    o.kapsul([-5, 5, 4], [-1, 8, 7], 3, 2.6, 6);
  }
  // omuzluk
  o.kemf = null;
  for (const u of [K.UKL, K.UKS]) { o.kem = u; o.renk(acik(kol, 0.12), deri(kol) ? 0 : Math.min(120, malzeme(kol, "zirh"))); o.elipsoid(0, 0.5, 0, 13.2 * kg, 11.5 * kg, 13 * kg, 12); }

  // ---- bacaklar ----
  for (const [u, a, f] of [[K.UBL, K.ABL, K.AYL], [K.UBS, K.ABS, K.AYS]]) {
    giysi(bacak);
    uzuv(o, u, LB, [[-0.22, 0.5], [-0.12, 10], [0.08, 14.2], [0.35, 13.8, 0.8], [0.7, 11.4, 0.6], [1, 10], [1.12, 7], [1.18, 0.5]], 12);
    uzuv(o, a, LA, [[-0.2, 0.5], [-0.1, 7.4], [0.04, 10.2, 0.6], [0.3, 10.6, -1.6], [0.62, 8.6, -0.6], [0.95, 7.4], [1.05, 0.5]], 12);
    o.renk(cizme, deri(cizme) ? 0 : malzeme(cizme, "zirh") >= 128 ? METAL : malzeme(cizme, "zirh")); o.kem = a; o.kayit = false;
    o.yuzey(13, 5, (q, v) => { const t = [0.34, 0.36, 0.42, 0.7, 0.92, 1.12][Math.round(v * 5)], r = [9.5, 12.4, 11.6, 10.2, 9.4, 8.4][Math.round(v * 5)]; return [Math.cos(q * TAU) * r - (t < 0.6 ? 1.2 : 0), LA * t, Math.sin(q * TAU) * r]; });
    o.kayit = true;
    o.kem = f;
    o.elipsoid(6, 1.5, 0, 15.5, 7.6, 8.6, 12);
    o.elipsoid(-2, -1, 0, 9.4, 8.4, 8.6, 10);
    o.renk(koyu(cizme, 0.5), 0); o.elipsoid(5.5, 6.6, 0, 16, 2.6, 9, 10);
  }
  if (cizme && malzeme(cizme, "zirh") === METAL) for (const a of [K.ABL, K.ABS]) { o.kem = a; o.renk(acik(cizme, 0.15), METAL); o.elipsoid(6, 0, 0, 7, 8.5, 9, 9); }

  // ---- elde taşınanlar: bekleme ve saldırı hali ayrı kemikte ----
  const esag = [[cx + en + 17, 198], [cx + en + 56, 116]], esol = [[cx - en - 17, 199], [cx - en - 8, 186]];
  const elde = (f, E, kemler, ad) => {
    for (const s of [0, 1]) {
      const e = E[s], once = o.p.length / 3;
      T.ctx(ad, (x, y) => _hip(x - e[0], y - e[1]) < 190 ? kemler[s] : K.KOK);
      o.kayit = true;
      // yerdeki ya da omuzdaki hayvanlar elden bağımsız durur
      const asil = { cok: T.cok, _elips: T._elips, yol: T.yol };
      const sec = (x, y) => { const el = kemler[s], uzak_ = ad === "sol" && (y > 205 && x < 104 && e[1] - y < -28 || Math.abs(y - 118) < 38 && x > 70 && x < 114 && e[1] - y > 45); o.kemf = null; o.kem = uzak_ ? (y > 205 ? K.KOK : K.GOVDE) : el; return !(uzak_ && s); };
      T.cok = function (c, ...n) { if (sec(n.reduce((a, p) => a + p[0], 0) / n.length, n.reduce((a, p) => a + p[1], 0) / n.length)) asil.cok.call(this, c, ...n); };
      T._elips = function (c, x, y, ...r) { if (sec(x, y)) asil._elips.call(this, c, x, y, ...r); };
      T.yol = function (c, n, g) { if (sec((n[0][0] + n.at(-1)[0]) / 2, (n[0][1] + n.at(-1)[1]) / 2)) asil.yol.call(this, c, n, g); };
      f(T, e, !!s);
      delete T.cok; delete T._elips; delete T.yol;
      for (let i = once; i < o.p.length / 3; i++) if (o.b[i] === kemler[s]) { o.p[i * 3] -= e[0]; o.p[i * 3 + 1] -= e[1]; }
    }
  };
  if (silah) elde(silah, esag, [K.SIL0, K.SIL1], "silah");
  if (sol) elde(sol, esol, [K.SOL0, K.SOL1], "sol");
  o.kemf = null; o.flex = null; o.kayit = true;
}

/** Dağ Devi: kaya parçalarından dev */
function gorm3(T) {
  const o = T.o, tas = [140, 122, 105], tas_k = [100, 84, 72], yosun = [95, 165, 70], cx = 150;
  o.rig = { omuz: 68, omuzY: 124, kalca: 34, uz: 128, ku: 52, ka: 48, en: 70, L: [52, 48, 38, 34], dev: true };
  const kaya = (kem, c, x, y, z, a, b, d, t, seg = 8) => { o.kemf = null; o.kem = kem; o.renk(c, 0); o.kaya(x, y, z, a, b, d, t, seg, 0.24); };
  kaya(K.GOVDE, tas, cx, 140, 0, 72, 52, 46, 3, 11);
  kaya(K.GOVDE, tas_k, cx + 2, 186, 0, 52, 36, 38, 4, 10);
  kaya(K.GOVDE, tas, cx - 30, 116, 14, 40, 26, 34, 5, 9);
  kaya(K.GOVDE, tas_k, cx + 34, 118, 10, 40, 27, 34, 6, 9);
  T.ctx("govde", K.GOVDE);
  T.H.yaz(70, 90, 230, 216, (x, y) => { const q = 1 - ((x - cx) / 74) ** 2 - ((y - 148) / 66) ** 2; return q > 0 ? 48 * Math.sqrt(q) : NaN; });
  for (const n of [[[112, 130], [132, 148], [126, 180]], [[186, 122], [170, 150], [188, 178]], [[150, 176], [158, 210]], [[134, 154], [150, 168], [166, 152]]]) T.yol([255, 150, 40], n, 5);
  T.daire([255, 190, 60], [150, 150], 14);
  for (const [x, y, z, r] of [[84, 98, 4, 26], [216, 97, 2, 28], [106, 88, -12, 18], [194, 86, -10, 18], [150, 104, -26, 26]]) kaya(K.GOVDE, yosun, x, y, z, r, r * 0.55, r * 1.1, r, 9);
  kaya(K.BAS, tas, cx, 70, 4, 33, 32, 30, 9, 9);
  kaya(K.BAS, tas_k, cx, 61, 24, 32, 7, 12, 10, 8);
  kaya(K.BAS, tas_k, cx, 92, 18, 24, 11, 14, 11, 8);
  kaya(K.BAS, yosun, cx, 40, 0, 27, 9, 26, 12, 9);
  for (const x of [-14, 14]) { o.renk([255, 190, 40], 230); o.elipsoid(cx + x, 74, 32, 6.5, 5, 5, 9); }
  for (const x of [-16, -8, 0, 8, 16]) kaya(K.BAS, yosun, cx + x, 106 + (16 - Math.abs(x)) * 0.7, 20, 7, 18, 7, 20 + x, 6);
  o.kem = K.AGIZ; o.renk([50, 22, 14], 60); o.elipsoid(cx, 0, 31, 13, 4, 4, 9);
  for (const [u, a, e, t] of [[K.UKL, K.OKL, K.ELL, 30], [K.UKS, K.OKS, K.ELS, 40]]) {
    kaya(u, tas_k, 0, 2, 0, 27, 24, 27, t); kaya(u, tas, 0, 32, 0, 20, 25, 20, t + 1);
    kaya(a, tas_k, 0, 18, 0, 21, 27, 21, t + 2); kaya(a, tas, 0, 38, 0, 24, 18, 23, t + 3);
    kaya(e, tas, 4, 6, 0, 29, 26, 27, t + 4, 8); kaya(e, tas_k, 14, 18, 8, 13, 13, 12, t + 5, 6);
  }
  for (const [u, a, f, t] of [[K.UBL, K.ABL, K.AYL, 50], [K.UBS, K.ABS, K.AYS, 60]]) { kaya(u, tas_k, 0, 16, 0, 27, 28, 26, t); kaya(a, tas, 0, 14, 0, 26, 24, 26, t + 1); kaya(f, tas_k, 6, 0, 0, 32, 10, 26, t + 2); }
}

// ---------------- eşyalar: mermi, kasa, bomba, kapı, moloz ----------------
const ESYALAR = {
  kaya(o) { o.renk([215, 205, 195], 0); o.kaya(0, 0, 0, 11, 11, 11, 3, 8, 0.3); },
  kristal(o) { o.renk([235, 245, 255], 175); o.koni(0, 0, 0, 0, 0, 0, 3); for (const [x, y] of [[17, -14]]) { o.yuzey(6, 3, (u, v) => { const a = u * TAU, r = [0.2, 7.5, 7, 0.2][Math.round(v * 3)]; return [[x, 5, -8, y][Math.round(v * 3)], Math.cos(a) * r, Math.sin(a) * r]; }); } },
  damla(o) { o.renk([240, 250, 255], 150); o.yuzey(12, 8, (u, v) => { const a = u * TAU, t = v * Math.PI, r = Math.sin(t) * (t < Math.PI / 2 ? 10 : 10 * (1 - (v - 0.5) * 0.9)); return [Math.cos(t) * (t > Math.PI / 2 ? 21 : 10), Math.cos(a) * r, Math.sin(a) * r]; }); },
  alev(o) { o.renk([255, 235, 190], 235); o.elipsoid(1, 0, 0, 8.5, 7.5, 7.5, 10); },
  simsek(o) { o.renk([255, 255, 240], 240); o.cokgen([[17, -2], [1, -10], [3, -2], [-18, 2], [-1, 10], [-3, 2]], () => 1.5, 3, 1.5); },
  hilal(o) { o.renk([245, 250, 255], 190); const n = []; for (let i = 0; i < 10; i++) n.push([Math.cos(i * 0.45) * 13, Math.sin(i * 0.45) * 13]); for (let i = 9; i >= 0; i--) n.push([Math.cos(i * 0.45) * 6 + 2, Math.sin(i * 0.45) * 6]); o.cokgen(n, () => 1.5, 3, 1.6, 9); },
  cekic(o) { o.renk([140, 95, 55], 0); o.kapsul([0, 0, 0], [0, 17, 0], 2.2, 2.2, 8); o.renk([200, 208, 226], METAL); o.kutu3(-13, -12, -7, 13, 2, 7); o.renk([235, 190, 80], METAL); o.kutu3(-9, -12.6, -7.6, -6, 2.6, 7.6); o.kutu3(6, -12.6, -7.6, 9, 2.6, 7.6); },
  ok(o) { o.renk([200, 165, 100], 0); o.kapsul([-19, 0, 0], [8, 0, 0], 1.5, 1.5, 7); o.renk([245, 250, 255], 150); o.yuzey(6, 2, (u, v) => { const a = u * TAU, r = [0.2, 6, 0.2][Math.round(v * 2)]; return [[19, 4, 6][Math.round(v * 2)], Math.cos(a) * r, Math.sin(a) * r * 0.6]; }); o.renk([225, 235, 245], 0); o.kutu3(-23, -6, -0.6, -13, 6, 0.6); o.kutu3(-23, -0.6, -6, -13, 0.6, 6); },
  mizrak(o) { o.renk([200, 165, 100], 30); o.kapsul([-27, 0, 0], [8, 0, 0], 1.7, 1.7, 7); o.renk([245, 250, 255], 150); o.yuzey(6, 2, (u, v) => { const a = u * TAU, r = [0.2, 6.5, 0.2][Math.round(v * 2)]; return [[24, 7, 2][Math.round(v * 2)], Math.cos(a) * r, Math.sin(a) * r * 0.6]; }); },
  hancer(o) { o.renk([235, 245, 255], 130); o.cokgen([[19, 0], [2, -5], [-7, -4], [-7, 4], [2, 5]], () => 0.6, 1.2, 1.8, 9); o.renk([225, 185, 80], METAL); o.kapsul([-7, -8, 0], [-7, 8, 0], 1.8, 1.8, 7); o.renk([120, 84, 46], 0); o.kapsul([-8, 0, 0], [-16, 0, 0], 2, 2, 7); },
  kurukafa(o) { o.renk([236, 230, 218], 20); o.elipsoid(0, -2, 0, 10, 9.5, 10, 14); o.kutu3(-5.5, 4, 0, 5.5, 11, 8.5); o.renk([30, 14, 22], 0); for (const x of [-1, 1]) o.elipsoid(x * 4, -2, 8, 3, 3.2, 2.6, 8); o.elipsoid(0, 2.6, 9.4, 1.3, 2, 1, 6); for (let i = -1; i < 2; i++) o.kutu3(i * 3 - 0.4, 5, 8, i * 3 + 0.4, 11, 9); },
  gunes(o) { o.renk([255, 240, 180], 235); o.elipsoid(0, 0, 0, 7.5, 7.5, 7.5, 12); for (let i = 0; i < 9; i++) { const a = i * TAU / 9; o.kapsul([Math.cos(a) * 7, Math.sin(a) * 7, 0], [Math.cos(a) * 15, Math.sin(a) * 15, 0], 2.6, 0.3, 6); } },
  karga(o) { o.renk([46, 46, 66], 60); o.elipsoid(-2, 0, 0, 11, 4.5, 4.5, 10); o.elipsoid(9, -2, 0, 4, 3.6, 3.6, 8); o.renk([210, 160, 60], 0); o.kapsul([12, -2, 0], [17, -1, 0], 1.6, 0.4, 6); o.renk([255, 80, 60], 230); o.elipsoid(10, -3, 3, 1.2, 1.2, 1, 6); o.renk([36, 36, 56], 40); o.flex = (x, y) => Math.abs(y) / 18; for (const y of [-1, 1]) o.cokgen([[4, y * 2], [-1, y * 17], [-9, y * 15], [-7, y * 2]], () => 0.6, 1.2, 0.8, 8); o.flex = null; },
  kure(o) { o.renk([255, 255, 255], 90); o.elipsoid(0, 0, 0, 10, 10, 10, 18); },
  bomba(o) { o.renk([46, 44, 58], METAL); o.elipsoid(0, 0, 0, 10, 10, 10, 18); o.renk([120, 116, 136], METAL); o.koni(4.5, -7.5, 0, -11.5, 3.2, 3, 10, 2); o.renk([190, 150, 90], 0); o.kapsul([6.5, -11, 0], [9, -15, 0], 0.9, 0.9, 6); o.kapsul([9, -15, 0], [12.5, -15.6, 0], 0.9, 0.9, 6); },
  diken(o) { o.renk([215, 220, 235], 60); o.yuzey(6, 3, (u, v) => { const a = u * TAU + v, r = [5, 3.8, 2, 0.1][Math.round(v * 3)]; return [Math.cos(a) * r + v * 0.6, -v * 10, Math.sin(a) * r]; }); },
  moloz(o) { o.renk([235, 230, 225], 0); o.kaya(0, 0, 0, 0.62, 0.62, 0.62, 8, 6, 0.3); },
  kapi(o) {
    const r = new Rastgele(4), tas = [150, 143, 162];
    for (let i = 0; i < 15; i++) {                          // kemer taşları
      const a0 = Math.PI + i * Math.PI / 15, a1 = Math.PI + (i + 0.95) * Math.PI / 15, k = r.uniform(0.82, 1.08), n = [[a0, 98], [a1, 98], [a1, 70], [a0, 70]].map(([a, u]) => [Math.cos(a) * u, -140 + Math.sin(a) * u]);
      o.renk(tas.map(v => v * k), 0); o.cokgen(n, () => 20, 42, 3.5, 30);
    }
    for (const x of [-84, 84]) for (let i = 0; i < 6; i++) { const k = r.uniform(0.82, 1.08), g = i === 5 ? 20 : 14.5; o.renk(tas.map(v => v * k), 0); o.cokgen([[x - g, -140 + i * 24], [x + g, -140 + i * 24], [x + g, -140 + i * 24 + 22.6], [x - g, -140 + i * 24 + 22.6]], () => 20 + (i === 5 ? 6 : 0), 42 + (i === 5 ? 12 : 0), 3.5, 30); }
    for (const x of [-84, 84]) for (let i = 0; i < 3; i++) { o.renk([255, 255, 255], 240); o.elipsoid(x, -44 - i * 40, 25, 5, 7, 3, 8); }
    o.renk(tas.map(v => v * 0.8), 0); o.kutu3(-110, -3, -40, 110, 4, 44);
  },
};
for (let e = 0; e < 6; e++) for (let can = 1; can < 4; can++) ESYALAR[`kasa${e}${can}`] = o => {
  const rk = [[128, 72, 44], [92, 104, 104], [156, 108, 62], [146, 104, 60], [140, 168, 190], [96, 84, 112]][e], demir = [[190, 120, 60], [120, 200, 210], [210, 170, 90], [190, 170, 110], [220, 240, 255], [180, 160, 235]][e], r = new Rastgele(40 + e);
  const yuz = (f, ust) => {                                 // bir yüz: tahtalar, çerçeve, köşe demirleri
    const once = o.p.length / 3, nonce = o.n.length;
    for (let i = 0; i < 4; i++) { o.renk(karistir(rk, r.choice([[40, 24, 20], [230, 200, 160]]), r.uniform(0.03, 0.18)), 0); const k = (3 - can) * r.uniform(-0.5, 0.9); o.kutu3(-0.46, -0.45 + i * 0.226, 0.40 + k * 0.02, 0.46, -0.45 + i * 0.226 + 0.214, 0.455 + k * 0.02); }
    o.renk(koyu(rk, 0.34), 0);
    for (const [a, b, c, d] of [[-0.5, -0.5, 0.5, -0.38], [-0.5, 0.38, 0.5, 0.5], [-0.5, -0.38, -0.38, 0.38], [0.38, -0.38, 0.5, 0.38]]) o.kutu3(a, b, 0.44, c, d, 0.5);
    if (!ust) { o.kapsul([-0.36, 0.36, 0.47], [0.36, -0.36, 0.47], 0.055, 0.055, 6); o.renk(koyu(demir, 0.35), METAL); o.elipsoid(0, 0, 0.5, 0.19, 0.19, 0.05, 16); o.renk(acik(demir, 0.3), 200); for (const [a, b] of [[[-0.07, -0.05], [-0.03, -0.11]], [[-0.03, -0.11], [0.05, -0.1]], [[0.05, -0.1], [0.07, -0.04]], [[0.07, -0.04], [0, 0.03]], [[0, 0.03], [0, 0.06]], [[0, 0.115], [0, 0.12]]]) o.kapsul([...a, 0.545], [...b, 0.545], 0.017, 0.017, 5); }
    o.renk(koyu(demir, 0.1), METAL);
    for (const x of [-0.45, 0.45]) for (const y of [-0.45, 0.45]) o.kutu3(x - 0.075, y - 0.075, 0.45, x + 0.075, y + 0.075, 0.525);
    if (can < 3 && !ust) { o.renk([18, 10, 10], 0); let p = [r.uniform(-0.3, 0.1), -0.48]; for (let i = 0; i < 4; i++) { const q = [p[0] + r.uniform(-0.14, 0.2), p[1] + 0.24]; o.kapsul([...p, 0.485], [...q, 0.485], 0.018 * (4 - can), 0.012, 5); p = q; } }
    for (let i = once; i < o.p.length / 3; i++) { [o.p[i * 3], o.p[i * 3 + 1], o.p[i * 3 + 2]] = f(o.p[i * 3], o.p[i * 3 + 1], o.p[i * 3 + 2]); [o.n[i * 4], o.n[i * 4 + 1], o.n[i * 4 + 2]] = f(o.n[i * 4], o.n[i * 4 + 1], o.n[i * 4 + 2]); }
  };
  yuz((x, y, z) => [x, y, z]); yuz((x, y, z) => [z, y, -x]); yuz((x, y, z) => [-z, y, x]); yuz((x, y, z) => [x, -z, y], true);
  o.renk(koyu(rk, 0.5), 0); o.kutu3(-0.42, -0.42, -0.42, 0.42, 0.48, 0.42);
};
