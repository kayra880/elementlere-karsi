"use strict";
// =====================================================================
//   ÇEKİRDEK: oyunun her yerinde kullanılan küçük yardımcılar
// =====================================================================
const TAU = Math.PI * 2;
const uzunluk = (x, y) => Math.sqrt(x * x + y * y);
const radyan = a => a * Math.PI / 180;
const derece = a => a * 180 / Math.PI;

/** her zaman bölenin işaretini taşıyan kalan */
function mod(a, b) {
  const k = a % b;
  return k !== 0 && (k < 0) !== (b < 0) ? k + b : k;
}

/** çift sayıya yuvarlar (.5 durumunda) */
function yuvarla(x, n) {
  if (n) { const k = 10 ** n; return yuvarla(x * k) / k; }
  const t = Math.floor(x), f = x - t;
  return f < 0.5 ? t : f > 0.5 ? t + 1 : t % 2 ? t + 1 : t;
}

/** boş dizi, boş sözlük, 0 ve "" yanlış sayılır */
function dolu(x) {
  if (!x) return false;
  if (typeof x !== "object") return true;
  if (Array.isArray(x)) return x.length > 0;
  if (x instanceof Set || x instanceof Map) return x.size > 0;
  if (Object.getPrototypeOf(x) === Object.prototype) { for (const _ in x) return true; return false; }
  return true;
}
const doluysa = x => dolu(x) ? x : null;

/** sözlükten değer; yoksa d */
function al(o, k, d = null) {
  const v = o[k];
  return v === undefined ? d : v;
}

function al_cikar(o, k, d = null) {
  if (Array.isArray(o)) return o.splice(k < 0 ? o.length + k : k, 1)[0];
  const v = k in o ? o[k] : d;
  delete o[k];
  return v;
}

/** eksi sıra numarası sondan sayar */
const eleman = (a, i) => i < 0 ? a[a.length + i] : a[i];

/** nesnenin özelliği; işlevse nesneye bağlı döner */
function ozellik(o, k, d) {
  const v = o[k];
  if (v === undefined) return d;
  return typeof v === "function" ? v.bind(o) : v;
}

function esit(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return a == b;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => esit(v, b[i]));
  return Number(a) === Number(b) && typeof a !== "object" && typeof b !== "object" && typeof a !== "string" && typeof b !== "string";
}

function icinde(x, c) {
  if (c == null) return false;
  if (typeof c === "string") return c.includes(x);
  if (Array.isArray(c)) return Array.isArray(x) ? c.some(v => esit(v, x)) : c.includes(x);
  if (c instanceof Set || c instanceof Map) return c.has(x);
  return x in c;
}

function cikar(L, x) {
  const i = Array.isArray(x) ? L.findIndex(v => v === x || esit(v, x)) : L.indexOf(x);
  if (i >= 0) L.splice(i, 1);
}

function bosalt(o) {
  if (Array.isArray(o)) o.length = 0;
  else if (o.clear) o.clear();
  else for (const k in o) delete o[k];
}

const dilim_ata = (L, a, b, yeni) => { L.splice(a, b - a, ...yeni); };
const topla2 = (a, b) => Array.isArray(a) ? [...a, ...b] : a + b;

function tekrar(a, n) {
  if (typeof a === "string") return a.repeat(Math.max(0, n));
  if (!Array.isArray(a)) return a * n;
  const c = [];
  for (let i = 0; i < n; i++) c.push(...a);
  return c;
}

function aralik(a, b, s = 1) {
  if (b === undefined) { b = a; a = 0; }
  const c = [];
  if (s > 0) for (let i = a; i < b; i += s) c.push(i);
  else for (let i = a; i > b; i += s) c.push(i);
  return c;
}

/** gezilebilen her şeyi diziye çevirir */
function dizi(x) {
  if (Array.isArray(x)) return x;
  if (x == null) return [];
  if (typeof x[Symbol.iterator] === "function") return [...x];
  return Object.keys(x);
}
const sirali = (L, b = 0) => L.map((v, i) => [i + b, v]);

function esle(...L) {
  const n = Math.min(...L.map(l => l.length)), c = [];
  for (let i = 0; i < n; i++) c.push(L.map(l => l[i]));
  return c;
}

function karsilastir(a, b) {
  if (Array.isArray(a)) {
    for (let i = 0; i < a.length && i < b.length; i++) { const k = karsilastir(a[i], b[i]); if (k) return k; }
    return a.length - b.length;
  }
  return a < b ? -1 : a > b ? 1 : 0;
}
const sirala = (L, f = v => v, ters = false) => L.slice().sort((a, b) => ters ? karsilastir(f(b), f(a)) : karsilastir(f(a), f(b)));

function en_kucuk(L, f, d) {
  let en = d, k = Infinity;
  for (const v of L) { const q = f(v); if (q < k) { k = q; en = v; } }
  return en;
}
const en_buyuk = (L, f, d) => en_kucuk(L, v => -f(v), d);

function toplam(L) {
  let t = 0;
  for (const v of L) t += +v;
  return t;
}

function tekil(L) {
  const g = new Map();
  for (const v of L) g.set(Array.isArray(v) ? v.join("|") : v, v);
  return [...g.values()];
}

/** sayı biçimi: .0f  .1f  02d  +d */
function bicim(v, b) {
  const m = /^(\+?)(0?)(\d*)(?:\.(\d+))?([fd%]?)$/.exec(b);
  if (!m) return String(v);
  if (m[5] === "%") v *= 100;
  let s = m[4] !== undefined ? Number(v).toFixed(+m[4]) : String(v);
  if (m[1] && v >= 0) s = "+" + s;
  if (m[3]) s = s.padStart(+m[3], m[2] ? "0" : " ");
  return m[5] === "%" ? s + "%" : s;
}

const _kimlikler = new WeakMap();
let _kimlik_son = 0;
/** her nesneye özel sayı */
function kimlik(o) {
  let k = _kimlikler.get(o);
  if (!k) _kimlikler.set(o, k = ++_kimlik_son);
  return k;
}

/** sınıf düzeyinde veri: hem Sinif.X hem this.X olarak okunur */
function sinif_verisi(S, veri) {
  Object.assign(S, veri);
  for (const k in veri) {
    Object.defineProperty(S.prototype, k, {
      configurable: true,
      get() { return S[k]; },
      set(v) { Object.defineProperty(this, k, { value: v, writable: true, enumerable: true, configurable: true }); },
    });
  }
}

// ---------------- rastgele ----------------
class Rastgele {
  constructor(tohum) {
    let a = (tohum * 2654435761) >>> 0;
    this.random = tohum === undefined ? Math.random : () => {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  uniform(a, b) { return a + (b - a) * this.random(); }
  randint(a, b) { return a + Math.floor(this.random() * (b - a + 1)); }
  randrange(a, b) { return b === undefined ? Math.floor(this.random() * a) : a + Math.floor(this.random() * (b - a)); }
  choice(L) { return L[Math.floor(this.random() * L.length)]; }
  shuffle(L) {
    for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(this.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; }
  }
  sample(L, n) { const c = dizi(L).slice(); this.shuffle(c); return c.slice(0, n); }
  choices(L, agirlik) {
    let r = this.random() * toplam(agirlik);
    for (let i = 0; i < L.length; i++) { r -= agirlik[i]; if (r < 0) return [L[i]]; }
    return [L[L.length - 1]];
  }
  randbytes(n) { const b = new Uint8Array(n); for (let i = 0; i < n; i++) b[i] = this.random() * 256; return b; }
}
const rast = new Rastgele();

// ---------------- dikdörtgen (tam sayı köşeli) ----------------
class Rect {
  constructor(x, y, w, h) {
    if (y === undefined) [x, y, w, h] = x;
    this.x = Math.trunc(x); this.y = Math.trunc(y); this.w = Math.trunc(w); this.h = Math.trunc(h);
  }
  *[Symbol.iterator]() { yield this.x; yield this.y; yield this.w; yield this.h; }
  get width() { return this.w; }
  get height() { return this.h; }
  get left() { return this.x; }
  get top() { return this.y; }
  get right() { return this.x + this.w; }
  get bottom() { return this.y + this.h; }
  get centerx() { return this.x + Math.floor(this.w / 2); }
  get centery() { return this.y + Math.floor(this.h / 2); }
  get center() { return [this.centerx, this.centery]; }
  set center(p) { this.x = Math.trunc(p[0]) - Math.floor(this.w / 2); this.y = Math.trunc(p[1]) - Math.floor(this.h / 2); }
  collidepoint(p, y) {
    const [a, b] = y === undefined ? p : [p, y];
    return a >= this.x && a < this.x + this.w && b >= this.y && b < this.y + this.h;
  }
  colliderect(r) { return this.x < r.x + r.w && r.x < this.x + this.w && this.y < r.y + r.h && r.y < this.y + this.h; }
  move(a, b) { return new Rect(this.x + a, this.y + b, this.w, this.h); }
  inflate(a, b) { return new Rect(this.x - a / 2, this.y - b / 2, this.w + a, this.h + b); }
  /** çizgi kutuya değiyorsa dolu dizi */
  clipline(ax, ay, bx, by) {
    let t0 = 0, t1 = 1;
    const dx = bx - ax, dy = by - ay;
    for (const [p, q] of [[-dx, ax - this.x], [dx, this.x + this.w - 1 - ax], [-dy, ay - this.y], [dy, this.y + this.h - 1 - ay]]) {
      if (p === 0) { if (q < 0) return []; continue; }
      const r = q / p;
      if (p < 0) { if (r > t1) return []; if (r > t0) t0 = r; }
      else { if (r < t0) return []; if (r < t1) t1 = r; }
    }
    return [[ax + dx * t0, ay + dy * t0], [ax + dx * t1, ay + dy * t1]];
  }
}

/** renk çemberinden renk (açı 0-360, doygunluk ve parlaklık 0-100) */
class Renk {
  constructor() { this.r = this.g = this.b = 0; }
  set hsva([h, s, v]) {
    const f = n => {
      const k = (n + h / 60) % 6;
      return Math.round(255 * v / 100 * (1 - s / 100 * Math.max(0, Math.min(k, 4 - k, 1))));
    };
    this.r = f(5); this.g = f(3); this.b = f(1);
  }
}