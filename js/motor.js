"use strict";
// =====================================================================
//        HD GRAFİK MOTORU  (WebGL2; dış kütüphane kullanmaz)
// =====================================================================
let gl = null, tuval = null;
const TOPLA = 1, CIKAR = 2, CARP = 3, CARPA = 4;          // yüzey karıştırma türleri

// ---------------- 2B yüzey: dokular burada çizilir ----------------
class Yuzey {
  constructor(boyut) {
    this.c = document.createElement("canvas");
    this.c.width = Math.max(1, Math.trunc(boyut[0]));
    this.c.height = Math.max(1, Math.trunc(boyut[1]));
    this.x = this.c.getContext("2d", { willReadFrequently: true });
  }
  get_size() { return [this.c.width, this.c.height]; }
  get_width() { return this.c.width; }
  get_height() { return this.c.height; }
  get_rect(k) { const r = new Rect(0, 0, this.c.width, this.c.height); return Object.assign(r, k); }
  copy() { const y = new Yuzey(this.get_size()); y.x.drawImage(this.c, 0, 0); return y; }
  pikseller() { return this.x.getImageData(0, 0, this.c.width, this.c.height); }

  fill(rk, tur = 0) {
    if (!tur) {
      this.x.fillStyle = _css(rk);
      this.x.fillRect(0, 0, this.c.width, this.c.height);
      return;
    }
    const p = this.pikseller(), d = p.data;                // Uint8ClampedArray taşmaları kendisi keser
    for (let i = 0; i < d.length; i += 4) {
      for (let k = 0; k < 3; k++) d[i + k] = tur === TOPLA ? d[i + k] + rk[k] : d[i + k] * rk[k] / 255;
    }
    this.x.putImageData(p, 0, 0);
  }

  blit(s, yer, _alan, tur = 0) {
    const [x, y] = yer;
    if (!tur) return this.x.drawImage(s.c, Math.trunc(x), Math.trunc(y));
    const p = this.pikseller(), d = p.data, q = s.pikseller().data, w = this.c.width, h = this.c.height, sw = s.c.width, sh = s.c.height;
    for (let j = 0; j < Math.min(h, sh); j++) {
      for (let i = 0; i < Math.min(w, sw); i++) {
        const a = (j * w + i) * 4, b = (j * sw + i) * 4;
        for (let k = 0; k < (tur === CARPA ? 4 : 3); k++) d[a + k] = tur === TOPLA ? d[a + k] + q[b + k] : d[a + k] * q[b + k] / 255;
      }
    }
    this.x.putImageData(p, 0, 0);
  }
}

/** yüksek çözünürlüklü simge/doku çizmek için büyütülmüş yüzey */
class Olcekli {
  constructor(en, boy, k) {
    this.s = new Yuzey([en * k, boy * k]);
    this.k = k;
  }
}

const _sinir255 = v => v < 0 ? 0 : v > 255 ? 255 : v | 0;
const _css = c => `rgba(${_sinir255(c[0])},${_sinir255(c[1])},${_sinir255(c[2])},${c.length > 3 ? _sinir255(c[3]) / 255 : 1})`;

/** hazır yolu boyar; yarı saydam renk alttakinin yerine geçer */
function _boya(x, c, w) {
  const ciz_ = () => w ? x.stroke() : x.fill();
  if (w) x.lineWidth = w;
  if (c.length > 3 && c[3] < 255) {
    x.globalCompositeOperation = "destination-out";
    x.fillStyle = x.strokeStyle = "#000";
    ciz_();
    x.globalCompositeOperation = "source-over";
  }
  x.fillStyle = x.strokeStyle = _css(c);
  ciz_();
}

// ---------------- ekran kartı dokusu ----------------
const _doku_cop = [];
const _doku_izle = new FinalizationRegistry(t => _doku_cop.push(t));

class Doku {
  /** kaynak: Yuzey, {veri, en, boy} (çarpılmış RGBA) ya da null (boş hedef) */
  constructor(kaynak, mip = true, en = 0, boy = 0, hdr = false, ince = false) {
    ekran.bosalt();
    this.no = gl.createTexture();
    this.maskeler = {};
    this.kucuk = null;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.no);
    ekran.tex = null;
    if (kaynak instanceof Yuzey) {
      [this.en, this.boy] = kaynak.get_size();
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, kaynak.c);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    } else if (kaynak) {
      this.en = kaynak.en; this.boy = kaynak.boy;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, this.en, this.boy, 0, gl.RGBA, gl.UNSIGNED_BYTE, kaynak.veri);
    } else {
      this.en = en; this.boy = boy; mip = false;
      if (ince) gl.texImage2D(gl.TEXTURE_2D, 0, gl.R11F_G11F_B10F, en, boy, 0, gl.RGB, gl.HALF_FLOAT, null);
      else if (hdr) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, en, boy, 0, gl.RGBA, gl.HALF_FLOAT, null);
      else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, en, boy, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (mip) gl.generateMipmap(gl.TEXTURE_2D);
    if (kaynak) _doku_izle.register(this, this.no, this);
  }

  sil() {
    _doku_izle.unregister(this);
    gl.deleteTexture(this.no);
  }

  static temizle() {
    while (_doku_cop.length) gl.deleteTexture(_doku_cop.pop());
  }
}

/** mantıksal boyu (w, h) olan, kendisi çok daha yüksek çözünürlüklü resim */
class HD {
  constructor(doku, w, h, ters = false, hacim = 0, kenar = [0, 0, 0], net = false) {
    this.doku = doku; this.w = w; this.h = h; this.ters = ters; this.hacim = hacim; this.kenar = kenar; this.net = net;
    this.ton = [1, 1, 1]; this.ek = [0, 0, 0]; this.alfa = 1; this.alt = false;
  }
  copy() {
    const g = new HD(this.doku, this.w, this.h, this.ters, this.hacim, this.kenar, this.net);
    g.ton = this.ton; g.ek = this.ek; g.alfa = this.alfa; g.alt = this.alt;
    return g;
  }
  get_width() { return this.w; }
  get_height() { return this.h; }
  get_size() { return [this.w, this.h]; }
  get_rect(k) { return Object.assign(new Rect(0, 0, yuvarla(this.w), yuvarla(this.h)), k); }
  fill(rk, tur = 0) {
    if (tur === CARP) this.ton = this.ton.map((v, i) => v * rk[i] / 255);
    else this.ek = this.ek.map((v, i) => v + rk[i] / 255);
  }
  set_alpha(a) { this.alfa = a / 255; }
}

// ---------------- çizim hedefi ----------------
const _TOPLU = 6000;                                        // tek seferde yollanan en çok dörtgen
const _BOY = 48;                                            // dörtgen başına sayı (4 köşe x 12)

/** şekilleri toplar, tek seferde ekran kartına yollar */
class Ekran {
  constructor() {
    this.v = new Float32Array(_TOPLU * _BOY);
    this.n = 0;
    this.tex = null;
    this.gor = [1, 1, 0, 0];
    this.net_k = 1;
  }

  bosalt() {
    if (!this.n) return;
    const n = this.n;
    this.n = 0;
    M.kullan(M.p_sekil);
    gl.uniform4fv(M.p_sekil.yer("gor"), this.gor);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.bufferData(gl.ARRAY_BUFFER, this.v.subarray(0, n * _BOY), gl.STREAM_DRAW);
    gl.drawElements(gl.TRIANGLES, n * 6, gl.UNSIGNED_SHORT, 0);
  }

  gorunum(sx = 1, sy = 1, ox = 0, oy = 0) {
    this.bosalt();
    const eski = this.gor;
    this.gor = [sx, sy, ox, oy];
    return eski;
  }

  _kose(x, y, u, w, r, g, b, a, q0, q1, q2, q3, i) {
    const v = this.v;
    v[i] = x; v[i + 1] = y; v[i + 2] = u; v[i + 3] = w; v[i + 4] = r; v[i + 5] = g; v[i + 6] = b; v[i + 7] = a;
    v[i + 8] = q0; v[i + 9] = q1; v[i + 10] = q2; v[i + 11] = q3;
  }

  /** 4 köşe (x0,y0 .. x3,y3), 4 uv, renk (0-255, alfa 0-1), 4 parametre */
  dort(x0, y0, x1, y1, x2, y2, x3, y3, u0, w0, u1, w1, u2, w2, u3, w3, r, g, b, a, q0, q1, q2, q3) {
    if (this.n >= _TOPLU) this.bosalt();
    const i = this.n++ * _BOY;
    r /= 255; g /= 255; b /= 255;
    this._kose(x0, y0, u0, w0, r, g, b, a, q0, q1, q2, q3, i);
    this._kose(x1, y1, u1, w1, r, g, b, a, q0, q1, q2, q3, i + 12);
    this._kose(x2, y2, u2, w2, r, g, b, a, q0, q1, q2, q3, i + 24);
    this._kose(x3, y3, u3, w3, r, g, b, a, q0, q1, q2, q3, i + 36);
  }

  kutu(x0, y0, x1, y1, a, b, c, d, rk, alfa, q0, q1, q2, q3) {
    this.dort(x0, y0, x1, y0, x1, y1, x0, y1, a, b, c, b, c, d, a, d, rk[0], rk[1], rk[2], alfa, q0, q1, q2, q3);
  }

  get_size() { return [W, H]; }
  get_width() { return W; }

  fill(rk, tur = 0) { this.kutu(-W, -H, 2 * W, 2 * H, 0, 0, 1, 1, rk, _alfa(rk), tur ? 9 : 0, 0, 0, 0); }

  set_clip(r) {
    this.bosalt();
    if (r == null) return gl.disable(gl.SCISSOR_TEST);
    const [x, y, w, h] = r, [sx, sy, ox, oy] = this.gor, k = M.vk, [vx, vy, , vh] = M.vp;
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(vx + (x * sx + ox) * k, vy + vh - ((y + h) * sy + oy) * k, Math.max(0, w * sx * k), Math.max(0, h * sy * k));
  }

  blit(g, yer) {
    let x = yer[0], y = yer[1];
    if (g.hacim || g.ek[0] || g.ek[1] || g.ek[2]) return this.sprite(g, x + g.w / 2, y + g.h / 2);
    if (g.doku.no !== this.tex) { this.bosalt(); this.tex = g.doku.no; }
    if (g.net) {                                            // yazılar tam piksele oturur: keskin görünür
      const k = this.net_k;
      x = Math.round(x * k) / k; y = Math.round(y * k) / k;
    }
    const a = g.ters ? 1 : 0, b = g.alt ? 1 : 0, t = g.ton;
    this.dort(x, y, x + g.w, y, x + g.w, y + g.h, x, y + g.h, a, b, 1 - a, b, 1 - a, 1 - b, a, 1 - b, t[0] * 255, t[1] * 255, t[2] * 255, g.alfa, 1, 0, 0, 0);
  }

  /** hacimli, sahne ışıklarını alan resim; (x, y) merkez, aci derece */
  sprite(g, x, y, sx = 1, sy = 1, aci = 0, erit = 0) {
    this.bosalt();
    const p = M.p_sprite, r = radyan(aci), ca = Math.cos(r), sa = Math.sin(r), w = g.w * sx / 2, h = g.h * sy / 2, t = g.ton;
    M.kullan(p);
    gl.uniform4fv(p.yer("gor"), this.gor);
    gl.uniform2f(p.yer("boyut"), g.doku.en, g.doku.boy);
    gl.uniform3fv(p.yer("ek"), g.ek);
    gl.uniform3fv(p.yer("kenar"), g.kenar);
    gl.uniform4f(p.yer("don"), ca, sa, 0, 0);
    gl.uniform1f(p.yer("hacim"), g.hacim);
    gl.uniform1f(p.yer("erit"), erit);
    const a = g.ters ? 1 : 0, X = (px, py) => x + px * ca - py * sa, Y = (px, py) => y + px * sa + py * ca;
    this.dort(X(-w, -h), Y(-w, -h), X(w, -h), Y(w, -h), X(w, h), Y(w, h), X(-w, h), Y(-w, h), a, 0, 1 - a, 0, 1 - a, 1, a, 1,
      t[0] * 255, t[1] * 255, t[2] * 255, g.alfa, 1, g.ters ? -1 : 1, 0, 0);
    this.n = 0;
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, g.doku.no);
    this.tex = null;
    gl.bufferData(gl.ARRAY_BUFFER, this.v.subarray(0, _BOY), gl.STREAM_DRAW);
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
  }
}

const _alfa = c => c.length > 3 ? c[3] / 255 : 1;
const _SIFIR = [0, 0, 0, 0];

/** şekiller; hedef Ekran ise ekran kartında, yüzey ise 2B tuvalde çizilir */
const Ciz = {
  circle(s, c, p, r, w = 0) {
    if (s === ekran) {
      if (r <= 0) return;
      const R = r + 2;
      s.kutu(p[0] - R, p[1] - R, p[0] + R, p[1] + R, -R, -R, R, R, c, _alfa(c), 2, r, r, w);
      return;
    }
    const k = s.k || 1, x = (s.k ? s.s : s).x;
    r *= k; w *= k;
    x.beginPath();
    x.arc(p[0] * k, p[1] * k, Math.max(0, w ? r - w / 2 : r), 0, TAU);
    _boya(x, c, w);
  },

  ellipse(s, c, d, w = 0) {
    let [x, y, en, boy] = d;
    if (en <= 0 || boy <= 0) return;
    const a = en / 2, b = boy / 2;
    x += a; y += b;
    if (s === ekran) {
      s.kutu(x - a - 2, y - b - 2, x + a + 2, y + b + 2, -a - 2, -b - 2, a + 2, b + 2, c, _alfa(c), 2, a, b, Math.min(w, b));
      return;
    }
    const k = s.k || 1, t = (s.k ? s.s : s).x;
    t.beginPath();
    t.ellipse(x * k, y * k, Math.max(0, (a - w / 2) * k), Math.max(0, (b - w / 2) * k), 0, 0, TAU);
    _boya(t, c, w * k);
  },

  rect(s, c, d, w = 0, yuvarlak = 0, solUst = 0, sagUst = 0) {
    let [x, y, en, boy] = d;
    if (en <= 0 || boy <= 0) return;
    if (s === ekran) {
      const a = en / 2, b = boy / 2, yv = Math.max(yuvarlak, solUst * 0.6, sagUst * 0.6, 0);
      x += a; y += b;
      s.kutu(x - a - 1, y - b - 1, x + a + 1, y + b + 1, -a - 1, -b - 1, a + 1, b + 1, c, _alfa(c), 4, a, b, Math.trunc(w) * 1000 + Math.min(yv, 900));
      return;
    }
    const k = s.k || 1, t = (s.k ? s.s : s).x, i = w / 2;
    t.beginPath();
    t.roundRect((x + i) * k, (y + i) * k, Math.max(0, en - w) * k, Math.max(0, boy - w) * k, Math.max(0, Math.min(yuvarlak - i, en / 2, boy / 2)) * k);
    _boya(t, c, w * k);
  },

  line(s, c, a, b, w = 1) {
    if (s === ekran) {
      const dx = b[0] - a[0], dy = b[1] - a[1], u = uzunluk(dx, dy) || 0.001;
      w = Math.max(0.5, w / 2);
      const R = w + 1.5, ex = dx / u * R, ey = dy / u * R, nx = -ey, ny = ex, h = u / 2;
      s.dort(a[0] - ex + nx, a[1] - ey + ny, b[0] + ex + nx, b[1] + ey + ny, b[0] + ex - nx, b[1] + ey - ny, a[0] - ex - nx, a[1] - ey - ny,
        -h - R, R, h + R, R, h + R, -R, -h - R, -R, c[0], c[1], c[2], _alfa(c), 3, h, w, 0);
      return;
    }
    Ciz.lines(s, c, false, [a, b], w);
  },

  lines(s, c, kapali, n, w = 1) {
    if (s === ekran) {
      for (let i = 1; i < n.length; i++) Ciz.line(s, c, n[i - 1], n[i], w);
      if (kapali) Ciz.line(s, c, n[n.length - 1], n[0], w);
      return;
    }
    const k = s.k || 1, x = (s.k ? s.s : s).x;
    x.beginPath();
    n.forEach((p, i) => i ? x.lineTo(p[0] * k, p[1] * k) : x.moveTo(p[0] * k, p[1] * k));
    if (kapali) x.closePath();
    x.lineJoin = "round";
    _boya(x, c, Math.max(1, w * k));
  },

  arc(s, c, d, a0, a1, w = 1) {
    let [x, y, en, boy] = d;
    const n = Math.max(s === ekran ? 4 : 24, Math.trunc((a1 - a0) * 4));
    x += en / 2; y += boy / 2;
    Ciz.lines(s, c, false, aralik(n + 1).map(i => [x + Math.cos(a0 + (a1 - a0) * i / n) * en / 2, y - Math.sin(a0 + (a1 - a0) * i / n) * boy / 2]), w);
  },

  polygon(s, c, n, w = 0) {
    if (s !== ekran) {
      const k = s.k || 1, x = (s.k ? s.s : s).x;
      x.beginPath();
      n.forEach((p, i) => i ? x.lineTo(p[0] * k, p[1] * k) : x.moveTo(p[0] * k, p[1] * k));
      x.closePath();
      x.lineJoin = "round";
      _boya(x, c, w * k);
      return;
    }
    if (w) return Ciz.lines(s, c, true, n, w);
    const u = n.length, r = c[0], g = c[1], b = c[2], a = _alfa(c);
    const D = (p, q, t, z) => s.dort(p[0], p[1], q[0], q[1], t[0], t[1], z[0], z[1], 0, 0, 0, 0, 0, 0, 0, 0, r, g, b, a, 0, 0, 0, 0);
    if (u === 3) return D(n[0], n[1], n[2], n[2]);
    // ağırlık merkezinden bakınca bütün kenarlar aynı yöndeyse yelpaze yeter (dışbükey, yıldız)
    let mx = 0, my = 0, arti = false, eksi = false, alan = 0;
    for (const p of n) { mx += p[0] / u; my += p[1] / u; }
    for (let i = 0, o = u - 1; i < u; o = i++) {
      const k = (n[o][0] - mx) * (n[i][1] - my) - (n[o][1] - my) * (n[i][0] - mx);
      if (k > 0.01) arti = true;
      if (k < -0.01) eksi = true;
      alan += n[o][0] * n[i][1] - n[i][0] * n[o][1];
    }
    if (!(arti && eksi)) {
      const m = [mx, my];
      for (let i = 0; i < u; i += 2) D(m, n[i], n[(i + 1) % u], i + 1 < u ? n[(i + 2) % u] : n[(i + 1) % u]);
      return;
    }
    const k = alan > 0 ? n.slice() : n.slice().reverse();  // kulak kesme
    const yon = (p, q, t) => (q[0] - p[0]) * (t[1] - p[1]) - (q[1] - p[1]) * (t[0] - p[0]);
    const ic = k.filter((p, i) => yon(k[(i + u - 1) % u], p, k[(i + 1) % u]) <= 0);
    let kesildi = true;
    while (k.length > 3 && kesildi) {
      kesildi = false;
      for (let i = 0; i < k.length; i++) {
        const p = k[(i + k.length - 1) % k.length], q = k[i], t = k[(i + 1) % k.length];
        if (yon(p, q, t) <= 0) continue;
        if (ic.some(z => z !== p && z !== q && z !== t && yon(p, q, z) >= 0 && yon(q, t, z) >= 0 && yon(t, p, z) >= 0)) continue;
        D(p, q, t, t);
        k.splice(i, 1);
        kesildi = true;
        break;
      }
    }
    for (let i = 1; i < k.length - 1; i++) D(k[0], k[i], k[i + 1], k[i + 1]);
  },

  /** yumuşak kenarlı gölge / leke */
  golge(s, x, y, a, b, alfa = 0.5, rk = _SIFIR) {
    s.kutu(x - a, y - b, x + a, y + b, -1, -1, 1, 1, rk, alfa, 8, 0, 0, 0);
  },
};

/** toplamalı yumuşak parlama */
function isik(x, y, r, rk, _s) {
  if (r > 1) ekran.kutu(x - r, y - r, x + r, y + r, -1, -1, 1, 1, rk, 0.5, 6, 0, 0, 0);
}

/** toplamalı parlayan çizgi (iz, ışın, şimşek) */
function isik_cizgi(a, b, w, rk, guc = 0.8, iz = 0) {
  const dx = b[0] - a[0], dy = b[1] - a[1], u = uzunluk(dx, dy) || 0.001, tx = dx / u * w, ty = dy / u * w, h = u / 2;
  ekran.dort(a[0] - tx - ty, a[1] - ty + tx, b[0] + tx - ty, b[1] + ty + tx, b[0] + tx + ty, b[1] + ty - tx, a[0] - tx + ty, a[1] - ty - tx,
    -h - w, w, h + w, w, h + w, -w, -h - w, -w, rk[0], rk[1], rk[2], guc, 7, h, w, iz);
}

// ---------------- gölgelendirici ----------------
class Program {
  constructor(vs, fs, ad) {
    this.no = gl.createProgram();
    this.k = new Map();
    this.ad = ad;
    this.g = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([tur, kaynak]) => {
      const s = gl.createShader(tur);
      gl.shaderSource(s, kaynak);
      gl.compileShader(s);
      gl.attachShader(this.no, s);
      return s;
    });
    gl.linkProgram(this.no);
  }
  /** derleme bitti mi (sürücü arka planda derler, sayfa donmaz) */
  hazir(ek) { return !ek || gl.getProgramParameter(this.no, ek.COMPLETION_STATUS_KHR); }
  denetle() {
    if (gl.isContextLost() || gl.getProgramParameter(this.no, gl.LINK_STATUS)) return;
    throw new Error(`${this.ad} gölgelendiricisi: ` + this.g.map(s => gl.getShaderInfoLog(s) || "").join(" ") + gl.getProgramInfoLog(this.no));
  }
  yer(ad) {
    let v = this.k.get(ad);
    if (v === undefined) this.k.set(ad, v = gl.getUniformLocation(this.no, ad));
    return v;
  }
}

/** kareler, arka plan, parıltı ve son işlem */
class Motor {
  constructor() {
    this.ayar = null; this.p = null; this.boy_ = "";
    this.bloom = this.huzme = this.yansima = this.bukul = true;
    this.vp = [0, 0, 1000, 600]; this.vk = 1; this.t = 0; this.sahnede = false;
    this.arenalar = {}; this.kart = "";
    this.oran = 1; this.uyarla = true; this.cizildi = false; this.sure_ = []; this.son_ = 0; this.kilit = false; this.ilk_sure = 0;
    this.sinir = [0, 0];                                    // görüntünün en büyük boyu (0: pencereyi doldur)
    this.fbolar = []; this.dokular = []; this.rb = null;
    this._L = new Float32Array(64); this._LR = new Float32Array(48); this._plat = new Float32Array(32);
  }

  /** WebGL bağlamını açar, gölgelendiricileri derler */
  async pencere() {
    tuval = document.getElementById("oyun");
    gl = tuval.getContext("webgl2", { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: "high-performance", preserveDrawingBuffer: false });
    if (!gl) throw new Error("WebGL2 açılamadı");
    this.ince = !!gl.getExtension("EXT_color_buffer_float");
    if (!this.ince && !gl.getExtension("EXT_color_buffer_half_float")) throw new Error("HDR çizim hedefi desteklenmiyor");
    this.ayar = { ...KALITE[2][1] };
    const kb = gl.getExtension("WEBGL_debug_renderer_info");
    const kart = String(kb ? gl.getParameter(kb.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    const m = /ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D| OpenGL|,|\))/.exec(kart);
    this.kart = m ? m[1] : kart;
    const ek = this.derleyici = gl.getExtension("KHR_parallel_shader_compile");
    const P = { p_sekil: [VS_SEKIL, FS_SEKIL], p_sprite: [VS_SEKIL, FS_SPRITE], p_kopya: [VS_TAM, FS_KOPYA], p_parlak: [VS_TAM, FS_PARLAK],
      p_buyut: [VS_TAM, FS_BUYUT], p_huzme: [VS_TAM, FS_HUZME], p_son: [VS_TAM, FS_SON], p_doku: [VS_TAM, FS_DOKU] };
    for (const k in P) this[k] = new Program(P[k][0], P[k][1], k.slice(2));
    this.arkalar = {};
    this.istenen = new Set();                               // derlenmeyi bekleyen arenalar
    this.arka_programi(5, 7);
    while (!Object.keys(P).every(k => this[k].hazir(ek)) || !this.arkalar["5,7"].hazir(ek)) await new Promise(r => setTimeout(r, 15));
    for (const k in P) this[k].denetle();
    gl.bindVertexArray(gl.createVertexArray());
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, 1024, gl.STREAM_DRAW);
    [[2, 0], [2, 8], [4, 16], [4, 32]].forEach(([n, k], a) => {
      gl.enableVertexAttribArray(a);
      gl.vertexAttribPointer(a, n, gl.FLOAT, false, 48, k);
    });
    const d = new Uint16Array(_TOPLU * 6);
    for (let k = 0; k < _TOPLU; k++) d.set([k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3], k * 6);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, d, gl.STATIC_DRAW);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    const ham = new Rastgele(12).randbytes(256 * 256), v = new Uint8Array(256 * 256 * 4);
    for (let i = 0; i < ham.length; i++) { v[i * 4] = v[i * 4 + 1] = v[i * 4 + 2] = ham[i]; v[i * 4 + 3] = 255; }
    this.gurultu = new Doku({ veri: v, en: 256, boy: 256 }, false);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    this.boyutla();
  }

  /** bu arenanın gök/zemin gölgelendiricisi; hazır değilse sıraya alır ve null döner */
  arka_programi(e, tur, bekle = false) {
    const k = e + "," + tur;
    let p = this.arkalar[k];
    if (p?.tamam) return p;
    if (!p) {
      const suren = Object.values(this.arkalar).some(q => !q.tamam);
      if (suren && !bekle) { this.istenen.add(k); return null; }           // aynı anda tek derleme: kart yorulmasın
      const sabit = FS_ARKA.replace("uniform int e,tur,kalite,pn,ln;", `uniform int kalite,pn,ln; const int e=${e}; const int tur=${tur};`);
      p = this.arkalar[k] = new Program(VS_TAM, sabit, "arka " + k);
    }
    if (!bekle && !p.hazir(this.derleyici)) return null;
    p.denetle();
    p.tamam = true;
    this.istenen.delete(k);
    return p;
  }

  /** sıradaki arenayı arka planda hazırlar (oyun akarken) */
  arka_planda_derle() {
    if (!this.derleyici) return;
    for (const k in this.arkalar) if (!this.arkalar[k].tamam) { this.arka_programi(...k.split(",").map(Number)); return; }
    for (const k of this.istenen) { this.arka_programi(...k.split(",").map(Number)); return; }
  }

  kullan(p) {
    if (this.p !== p) { this.p = p; gl.useProgram(p.no); }
  }

  // ---- çerçeveler ----
  _fbo(doku) {
    const f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, doku.no, 0);
    return f;
  }

  /** tuvalin boyunu pencereye uydurur */
  tuval_boyu() {
    const o = window.devicePixelRatio || 1;
    let en = Math.max(200, Math.round(innerWidth * o)), boy = Math.max(120, Math.round(innerHeight * o));
    if (this.sinir[0] && !document.fullscreenElement) { en = Math.min(en, this.sinir[0]); boy = Math.min(boy, this.sinir[1]); }
    if (tuval.width !== en || tuval.height !== boy) {
      tuval.width = en; tuval.height = boy;
      tuval.style.width = en / o + "px"; tuval.style.height = boy / o + "px";
    }
    return [en, boy];
  }

  boyutla() {
    const [en, boy] = this.sabit_boy || this.tuval_boyu();
    const k = Math.max(0.2, Math.min(en / W, boy / H)), vw = Math.trunc(W * k), vh = Math.trunc(H * k), A = this.ayar;
    const taban = [en, boy, A.olcek, A.arka, A.msaa].join();
    if (this.boy_ && taban !== this.boy_taban) { this.oran = 1; this.kilit = false; this.sure_.length = 0; }   // yeni pencere ya da kalite: tam çözünürlükten başla
    if (this.boy_ === taban + this.oran) return;
    ekran.bosalt();
    this.fbolar.forEach(f => gl.deleteFramebuffer(f));
    this.dokular.forEach(d => gl.deleteTexture(d.no));
    if (this.rb) gl.deleteRenderbuffer(this.rb);
    this.rb = null; this.boy_taban = taban; this.boy_ = taban + this.oran;
    this.vp = [Math.floor((en - vw) / 2), Math.floor((boy - vh) / 2), vw, vh]; this.vk = k;
    const s = A.olcek * this.oran, a = A.arka * this.oran;
    this.sw = Math.max(64, Math.trunc(vw * s)); this.sh = Math.max(64, Math.trunc(vh * s));
    this.aw = Math.max(32, Math.trunc(vw * a)); this.ah = Math.max(32, Math.trunc(vh * a));
    const hedef = (w, h, ince = false) => { const d = new Doku(null, false, w, h, true, ince && this.ince); this.dokular.push(d); const f = this._fbo(d); this.fbolar.push(f); return [d, f, w, h]; };
    this.dokular = []; this.fbolar = [];
    [this.d_sahne, this.f_sahne] = hedef(this.sw, this.sh);
    [this.d_arka, this.f_arka] = hedef(this.aw, this.ah);
    this.f_ms = this.f_sahne;
    if (A.msaa) {
      this.rb = gl.createRenderbuffer();
      gl.bindRenderbuffer(gl.RENDERBUFFER, this.rb);
      const ornek = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES);
      const n = ornek && [...ornek].find(v => v <= A.msaa) || 0;
      if (n) {
        gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, gl.RGBA16F, this.sw, this.sh);
        const f = gl.createFramebuffer();
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, this.rb);
        if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) this.f_ms = f;
        this.fbolar.push(f);
      }
    }
    this.seviye = [];
    let w = this.sw, h = this.sh;
    for (let i = 0; i < 6; i++) {
      w = Math.max(4, w >> 1); h = Math.max(4, h >> 1);
      this.seviye.push(hedef(w, h, true));
    }
    this.huz = hedef(this.sw >> 2, this.sh >> 2, true);
    this.ui();
  }

  /** her karenin başında: pencere boyu değişmişse uyar, ekranı temizle */
  kare_basla(t) {
    const simdi = performance.now();
    if (this.uyarla && this.cizildi && simdi - this.son_ < 60) {   // tek seferlik takılmalar sayılmaz
      this.sure_.push(simdi - this.son_);
      if (this.sure_.length >= 90) {                        // 1,5 sn boyunca kasıyorsa çizim çözünürlüğünü düşür
        const orta = this.sure_.slice().sort((a, b) => a - b).slice(0, 80).reduce((a, b) => a + b, 0) / 80;   // en yavaş 10 kare sayılmaz
        if (orta > 18.5 && !this.kilit) {
          if (this.oran === 1) this.ilk_sure = orta;
          if (this.oran > 0.62) this.oran = yuvarla(this.oran - 0.1, 2);
          else if (orta > this.ilk_sure * 0.93) { this.oran = 1; this.kilit = true; }   // çözünürlük çare değil: keskin kalsın
        }
        this.sure_.length = 0;
      }
    }
    this.son_ = simdi;
    this.arka_planda_derle();
    this.t = t % 3600; this.sahnede = this.cizildi = false;
    this.boyutla();
    Doku.temizle();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.disable(gl.SCISSOR_TEST);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    this.ui();
  }

  /** çizimi pencereye, menü koordinatlarına yöneltir */
  ui() {
    ekran.bosalt();
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(...this.vp);
    ekran.gor = [1, 1, 0, 0]; ekran.net_k = this.vk;
    this.isik_ver(this.p_sprite, [], [1, 1, 1]);
  }

  isik_ver(p, isiklar, ortam = null) {
    this.kullan(p);
    const guc = q => q[2] * Math.max(q[3][0], q[3][1], q[3][2]);
    const L = isiklar.length > 1 ? isiklar.slice().sort((a, b) => guc(b) - guc(a)) : isiklar, n = Math.min(L.length, this.ayar.detay === 0 ? 6 : 16);
    gl.uniform1i(p.yer("ln"), n);
    if (n) {
      for (let i = 0; i < n; i++) {
        const [x, y, r, c] = L[i];
        this._L[i * 4] = x; this._L[i * 4 + 1] = y; this._L[i * 4 + 2] = r;
        for (let k = 0; k < 3; k++) this._LR[i * 3 + k] = c[k] / 255;
      }
      gl.uniform4fv(p.yer("L"), this._L.subarray(0, n * 4));
      gl.uniform3fv(p.yer("LR"), this._LR.subarray(0, n * 3));
    }
    if (ortam) gl.uniform3fv(p.yer("ortam"), ortam);
  }

  /** canlı arka plan: gök, bulut, dağ, orman/deniz/tapınak, zemin, platformlar */
  arka_ciz(e, tur, kam = 0, kay = 0, gor = [1, 1, 0, 0], plat = [], isiklar = [], flas = 0, sahne = 0.9, ozel = [1, 0.85, 0.5]) {
    const hazir = this.arka_programi(tur === 7 ? 5 : e, tur >= 5 ? tur : 0, !this.derleyici || !!window.TEST_BEKLE);
    const p = hazir || this.arka_programi(5, 7, true);      // derlenene kadar menü manzarası bu arenanın renkleriyle çizilir
    this.isik_ver(p, isiklar);
    let [ust, orta, ufuk, dag, yer, gun] = TEMA[e];
    if (tur === 5) {
      [ust, orta, ufuk] = [[ust, 0.15], [orta, 0.4], [ufuk, 1]].map(([r, k]) => r.map((a, i) => a * 0.62 + ozel[i] * 0.2 * k));
    } else if (tur === 6) {
      [ust, orta, ufuk, dag, gun] = [[0.008, 0.004, 0.04], [0.05, 0.025, 0.15], [0.3, 0.14, 0.46], [0.16, 0.1, 0.32], [0.8, 0.6, 1]];
    } else if (tur === 7) {
      [ust, orta, ufuk, dag, yer, gun] = [[0.02, 0.014, 0.075], [0.11, 0.06, 0.24], [0.52, 0.2, 0.4], [0.2, 0.13, 0.34], [0.13, 0.09, 0.2], [0.95, 0.88, 1]];
    }
    const V = { ust, orta, ufuk, dag, yer, gunr: gun, ozel, gun: [tur !== 7 ? 800 : 820, 130, e !== 0 && e !== 2 ? 40 : 46] };
    for (const k in V) gl.uniform3fv(p.yer(k), V[k]);
    const F = { t: this.t, kam, kay, flas, sahne };
    for (const k in F) gl.uniform1f(p.yer(k), F[k]);
    const pn = Math.min(8, plat.length), I = { kalite: this.ayar.detay, pn, gur: 0 };
    for (const k in I) gl.uniform1i(p.yer(k), I[k]);
    gl.uniform4fv(p.yer("gor"), gor);
    if (pn) {
      for (let i = 0; i < pn; i++) this._plat.set([...plat[i]].slice(0, 4), i * 4);
      gl.uniform4fv(p.yer("plat"), this._plat.subarray(0, pn * 4));
    }
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.gurultu.no);
    ekran.tex = null;
    gl.disable(gl.BLEND);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.BLEND);
    return !!hazir;
  }

  _tam(p, doku) {
    this.kullan(p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, doku.no);
    ekran.tex = null;
  }

  /** HDR sahneyi açar; e null ise düz renkle başlar */
  sahne_basla(e = null, tur = 0, kam = 0, kay = 0, gor = [1, 1, 0, 0], plat = [], isiklar = [], flas = 0, sahne = 0.9, ozel = [1, 0.85, 0.5], renk = [0, 0, 0], ortam = [1, 1, 1]) {
    ekran.bosalt();
    this.sahnede = this.cizildi = true;
    if (e != null) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.f_arka);
      gl.viewport(0, 0, this.aw, this.ah);
      this.arka_ciz(e, tur, kam, kay, gor, plat, isiklar.map(([x, y, r, c]) => [x - kam, y, r, c]), flas, sahne, ozel);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.f_ms);
    gl.viewport(0, 0, this.sw, this.sh);
    if (e == null) {
      gl.clearColor(renk[0] / 255, renk[1] / 255, renk[2] / 255, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
    } else {
      this._tam(this.p_kopya, this.d_arka);
      gl.disable(gl.BLEND);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.BLEND);
    }
    ekran.gor = gor; ekran.net_k = this.vk * this.ayar.olcek;
    this.isik_ver(this.p_sprite, isiklar, ortam);
    gl.uniform1f(this.p_sprite.yer("t"), this.t);
  }

  /** parıltı, ışık huzmesi, yansıma, bükülme; sonucu pencereye yazar */
  sahne_bitir(gun = null, zemin = null, yansi = 0, isi = 0, soklar = [], renkkay = 0, ek = [0, 0, 0], perde = null, vinyet = 0.5, doyum = 1.08, bulanik = 0, bloom = 0.85) {
    ekran.bosalt();
    this.sahnede = false;
    const A = this.ayar, S = this.seviye;
    if (this.f_ms !== this.f_sahne) {
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, this.f_ms);
      gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, this.f_sahne);
      gl.blitFramebuffer(0, 0, this.sw, this.sh, 0, 0, this.sw, this.sh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null);
    }
    gl.disable(gl.BLEND);
    const parla = this.bloom && A.bloom, huzme = this.huzme && A.huzme && gun != null;
    if (parla || huzme) {
      let once = this.d_sahne, w0 = this.sw, h0 = this.sh;
      S.forEach(([d, f, w, h], i) => {
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.viewport(0, 0, w, h);
        this._tam(this.p_parlak, once);
        const k = i === 0 ? 0.5 : 1;
        gl.uniform2f(this.p_parlak.yer("px"), k / w0, k / h0);
        gl.uniform1f(this.p_parlak.yer("esik"), i === 0 ? 0.82 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        once = d; w0 = w; h0 = h;
      });
    }
    if (huzme) {
      const [, f, w, h] = this.huz;
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.viewport(0, 0, w, h);
      this._tam(this.p_huzme, S[1][0]);
      gl.uniform2f(this.p_huzme.yer("gun"), gun[0] / W, 1 - gun[1] / H);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    if (parla) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      for (let i = S.length - 1; i > 0; i--) {
        const [d, , w, h] = S[i], [, f, w2, h2] = S[i - 1];
        gl.bindFramebuffer(gl.FRAMEBUFFER, f);
        gl.viewport(0, 0, w2, h2);
        this._tam(this.p_buyut, d);
        gl.uniform2f(this.p_buyut.yer("px"), 1 / w, 1 / h);
        gl.uniform1f(this.p_buyut.yer("guc"), 0.72);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.disable(gl.BLEND);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(...this.vp);
    const p = this.p_son;
    this.kullan(p);
    [["tex", this.d_sahne], ["parla", S[0][0]], ["huz", this.huz[0]]].forEach(([ad, d], i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, d.no);
      gl.uniform1i(p.yer(ad), i);
    });
    const F = { t: this.t, bloom: parla ? bloom * 0.42 : 0, huzme: huzme ? 0.5 : 0, zy: (zemin || H) / H, yansi: this.yansima && A.yansima ? yansi : 0,
      isi: this.bukul ? isi : 0, renkkay, vinyet, doyum, keskin: A.olcek <= 1 ? 0.12 : 0, bulanik };
    for (const k in F) gl.uniform1f(p.yer(k), F[k]);
    const a = new Float32Array(16);
    if (this.bukul) dizi(soklar).slice(0, 4).forEach((q, i) => a.set(q, i * 4));
    gl.uniform4fv(p.yer("sok"), a);
    gl.uniform3fv(p.yer("ek"), ek);
    gl.uniform2f(p.yer("px"), 1 / this.sw, 1 / this.sh);
    const [x, y, r, c] = perde || [0, 0, 0, [0, 0, 0]];
    gl.uniform4f(p.yer("perde"), x / W, y / H, r / H, perde ? 1 : 0);
    gl.uniform3f(p.yer("perde_r"), c[0] / 255, c[1] / 255, c[2] / 255);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    for (const i of [2, 1]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, null); }   // hedef dokular boşta kalsın
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, null);
    ekran.tex = null;
    gl.enable(gl.BLEND);
    this.ui();
  }

  /** menülerdeki küçük arena resimleri */
  arena_resmi(e, tur = 0) {
    const k = e + "," + tur;
    let g = this.arenalar[k];
    if (!g || !g.tamam) {
      ekran.bosalt();
      const d = g ? g.doku : new Doku(null, false, 720, 432), f = this._fbo(d), gor = ekran.gor;
      gl.viewport(0, 0, 720, 432);
      const tamam = this.arka_ciz(e, tur, 0, 0, [1, 1, 0, 0], PLATFORM[e].map(q => [...q, 0]), [], 0, 1);
      gl.deleteFramebuffer(f);
      this.ui();
      ekran.gor = gor;
      g = this.arenalar[k] = new HD(d, W, H);
      g.alt = true; g.tamam = tamam;
    }
    return g;
  }

  goster() { ekran.bosalt(); }

  pencere_boyu(en, boy) { this.sinir = [en, boy]; }

  tam_ekran(ac) {
    if (ac) {
      const k = document.documentElement;
      if (!document.fullscreenElement && k.requestFullscreen) {
        k.requestFullscreen({ navigationUI: "hide" })
          .then(() => navigator.keyboard?.lock?.())                   // tam ekranda Ctrl+W sekmeyi kapatmasın
          .catch(() => { this.tam_bekliyor = true; });                // tarayıcı ilk tıklamayı bekler
      }
    } else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  }
}

const ekran = new Ekran(), M = new Motor();
const ekranBoyu = () => [Math.round(screen.width * devicePixelRatio), Math.round(screen.height * devicePixelRatio)];

// ---------------- yazı ----------------
const _AILE = { false: ["600", '"Segoe UI", "Trebuchet MS", Verdana, "DejaVu Sans", sans-serif'], true: ["700", '"Segoe UI", "Trebuchet MS", Verdana, "DejaVu Sans", sans-serif'],
  baslik: ["700", 'Georgia, Cambria, "DejaVu Serif", serif'] };
const _yazi_tuval = document.createElement("canvas"), _yazi_x = _yazi_tuval.getContext("2d", { willReadFrequently: true });
const _fontlar = {}, _olcu = new Map();
let _yazilar = new Map();

class YaziTipi {
  constructor(boy, kalin) {
    const [k, aile] = _AILE[kalin];
    this.css = `${k} ${boy}px ${aile}`;
    this.boy = boy;
    _yazi_x.font = this.css;
    const m = _yazi_x.measureText("Ağ");
    this.ust = m.fontBoundingBoxAscent ?? boy * 1.08;
    this.alt = m.fontBoundingBoxDescent ?? boy * 0.25;
  }
  size(metin) {
    const k = this.css + metin;
    let w = _olcu.get(k);
    if (w === undefined) {
      _yazi_x.font = this.css;
      w = _yazi_x.measureText(metin).width;
      if (_olcu.size > 4000) _olcu.clear();
      _olcu.set(k, w);
    }
    return [w, this.ust + this.alt];
  }
  _ciz(x, metin, rk) {
    x.font = this.css;
    x.textBaseline = "alphabetic";
    x.fillStyle = _css(rk);
    x.fillText(metin, 1, this.ust);
  }
  render(metin, _y, rk) {
    const [w, h] = this.size(metin), y = new Yuzey([Math.ceil(w) + 2, Math.ceil(h)]);
    this._ciz(y.x, metin, rk);
    return y;
  }
}
const font = (boy, kalin = false) => _fontlar[boy + "," + kalin] ??= new YaziTipi(boy, kalin);
const yaziTipi = (boy, kalin) => new YaziTipi(boy, kalin);
const _YOL = { baslik: "baslik", false: false, true: true };

/** yazıyı ekranın gerçek çözünürlüğünde hazırlar; rengi çizerken verilir */
function yazi_yuzeyi(metin, boy, rk, kalin = false, en = null) {
  const k = ekran.net_k, anahtar = `${metin}|${boy}|${kalin}|${en}|${k.toFixed(3)}`;
  let g = _yazilar.get(anahtar);
  if (!g) {
    while (en && boy > 8 && font(boy, kalin).size(metin)[0] > en) boy--;
    const f = font(Math.max(7, Math.round(boy * k)), kalin), [w, h] = f.size(metin || " ");
    _yazi_tuval.width = Math.ceil(w) + 2; _yazi_tuval.height = Math.ceil(h);      // boyut atamak tuvali temizler
    f._ciz(_yazi_x, metin, [255, 255, 255]);
    if (_yazilar.size > 900) {
      ekran.bosalt();
      for (const v of _yazilar.values()) v.doku.sil();
      _yazilar = new Map();
    }
    const gw = _yazi_tuval.width / k;
    g = new HD(new Doku(Object.assign(Object.create(Yuzey.prototype), { c: _yazi_tuval, x: _yazi_x }), false), en ? Math.min(gw, en) : gw, _yazi_tuval.height / k, false, 0, [0, 0, 0], true);
    _yazilar.set(anahtar, g);
  }
  g = g.copy();
  g.ton = [rk[0] / 255, rk[1] / 255, rk[2] / 255];
  return g;
}

function yaz(metin, x, y, rk = [255, 255, 255], boy = 16, orta = true, kalin = false, en = null, golge = true, s = null) {
  metin = String(metin);
  if (s instanceof Olcekli) {
    const g = font(Math.trunc(boy * s.k), kalin).render(metin, true, rk);
    s.s.x.drawImage(g.c, x * s.k - g.c.width / 2, y * s.k - g.c.height / 2);
    return null;
  }
  const g = yazi_yuzeyi(metin, Math.trunc(boy), rk, kalin, en);
  if (orta) { x -= g.w / 2; y -= g.h / 2; }
  if (golge) {
    const ton = g.ton, d = 1 + boy * 0.03;
    g.ton = [0, 0, 0]; g.alfa = 0.8;
    ekran.blit(g, [x + d, y + d]);
    g.ton = ton; g.alfa = 1;
  }
  ekran.blit(g, [x, y]);
  return new Rect(x, y, g.w, g.h);
}

// ---------------- dokular ----------------
/** [(oran, renk), ...] -> dikey renk geçişli yüzey */
function degrade(noktalar, boyut = [W, H]) {
  const y = new Yuzey(boyut), g = y.x.createLinearGradient(0, 0, 0, y.c.height);
  for (const [o, c] of noktalar) g.addColorStop(o, _css(c));
  y.x.fillStyle = g;
  y.x.fillRect(0, 0, y.c.width, y.c.height);
  return y;
}

const _gurultuler = new Map();
/** çok katmanlı gri gürültü (0-255) */
function _gurultu_ham(en, boy, hucre, tohum, oktav) {
  const anahtar = [en, boy, hucre, tohum, oktav].join();
  let g = _gurultuler.get(anahtar);
  if (g) return g;
  const r = new Rastgele(tohum);
  g = new Float32Array(en * boy);
  for (let o = 0, pay = 0.5; o < oktav; o++, pay /= 2) {
    const c = Math.max(2, hucre >> o), a = Math.floor(en / c) + 2, ham = r.randbytes(a * (Math.floor(boy / c) + 2));
    for (let y = 0; y < boy; y++) {
      const j = Math.floor(y / c), fy = y / c - j;
      for (let x = 0; x < en; x++) {
        const i = Math.floor(x / c), fx = x / c - i, q = j * a + i;
        const u = ham[q] + (ham[q + 1] - ham[q]) * fx, v = ham[q + a] + (ham[q + a + 1] - ham[q + a]) * fx;
        g[y * en + x] += (u + (v - u) * fy) * pay;
      }
    }
  }
  if (_gurultuler.size > 12) _gurultuler.clear();
  _gurultuler.set(anahtar, g);
  return g;
}

function gurultu(en, boy, hucre = 64, tohum = 1, oktav = 5) {
  const h = _gurultu_ham(en, boy, hucre, tohum, oktav), y = new Yuzey([en, boy]), p = y.x.createImageData(en, boy);
  for (let i = 0; i < h.length; i++) { p.data[i * 4] = p.data[i * 4 + 1] = p.data[i * 4 + 2] = h[i]; p.data[i * 4 + 3] = 255; }
  y.x.putImageData(p, 0, 0);
  return y;
}

/** alfa kanalını yeniden boyutlar (alan ortalaması) */
function _alfa_olcekle(a, w, h, W2, H2, adim = 1, kay = 0) {
  const c = new Uint8Array(W2 * H2), kx = w / W2, ky = h / H2;
  for (let y = 0; y < H2; y++) {
    const y0 = Math.floor(y * ky), y1 = Math.min(h, Math.max(y0 + 1, Math.ceil((y + 1) * ky)));
    for (let x = 0; x < W2; x++) {
      const x0 = Math.floor(x * kx), x1 = Math.min(w, Math.max(x0 + 1, Math.ceil((x + 1) * kx)));
      let t = 0;
      for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) t += a[(j * w + i) * adim + kay];
      c[y * W2 + x] = t / ((y1 - y0) * (x1 - x0));
    }
  }
  return c;
}

let _buyuk = null, _kucuk = null;                           // yeniden kullanılan çizim yüzeyleri
const _kumaslar = {};

/** kumaş dokusunun gürültüsü (her boy için bir kez üretilir) */
function _kumas(res) {
  if (!_kumaslar[res]) {
    const d = _gurultu_ham(res, res, Math.max(6, Math.floor(res / 26)), 77, 3), v = new Uint8Array(res * res * 4);
    for (let i = 0; i < d.length; i++) v[i * 4] = d[i];
    _kumaslar[res] = new Doku({ veri: v, en: res, boy: res }, false);
  }
  return _kumaslar[res];
}

/** isabet maskesi için 240x240 alfa; dış çizgi kadar (1 nokta) genişletilir */
function _kucuk_alfa(tuval_) {
  _kucuk ??= new Yuzey([240, 240]);
  const x = _kucuk.x;
  x.clearRect(0, 0, 240, 240);
  x.imageSmoothingQuality = "high";
  x.drawImage(tuval_, 0, 0, 240, 240);
  const g = _kucuk.pikseller().data, c = new Uint8Array(240 * 240), dolu_ = (u, v) => u >= 0 && v >= 0 && u < 240 && v < 240 && g[(v * 240 + u) * 4 + 3] > 110;
  for (let y = 0, i = 0; y < 240; y++) {
    for (let q = 0; q < 240; q++, i++) {
      const a = g[i * 4 + 3];
      c[i] = a >= 250 ? a : dolu_(q + 1, y) || dolu_(q - 1, y) || dolu_(q, y + 1) || dolu_(q, y - 1) || dolu_(q + 1, y + 1) || dolu_(q - 1, y - 1) || dolu_(q + 1, y - 1) || dolu_(q - 1, y + 1) ? 250 : a;
    }
  }
  return c;
}

/** vektör çizimi büyük boyda çizer; kumaş dokusunu ve ince dış çizgiyi ekran kartı ekler */
function sprite_doku(cizici, poz, res) {
  const ss = res <= 460 ? 2 : res <= 860 ? 1.5 : 1.25, n = Math.trunc(res * ss);
  _buyuk ??= new Yuzey([n, n]);
  _buyuk.c.width = _buyuk.c.height = n;
  cizici(new Tuval(_buyuk, n / TH), poz);
  const kumas = _kumas(res), ham = new Doku(_buyuk, false), t = new Doku(null, false, res, res);
  const fbo = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), gor = gl.getParameter(gl.VIEWPORT), f = M._fbo(t), kesik = gl.isEnabled(gl.SCISSOR_TEST), p = M.p_doku;
  gl.viewport(0, 0, res, res);
  gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST);
  M._tam(p, ham);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, kumas.no);
  gl.uniform1i(p.yer("gur"), 1);
  gl.uniform1f(p.yer("res"), res);
  gl.uniform1f(p.yer("k"), Math.max(1, Math.round(res / 260)));
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindTexture(gl.TEXTURE_2D, null);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, t.no);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.enable(gl.BLEND);
  if (kesik) gl.enable(gl.SCISSOR_TEST);
  gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
  gl.viewport(...gor);
  gl.deleteFramebuffer(f);
  ham.sil();
  ekran.tex = null;
  _doku_izle.register(t, t.no, t);
  t.kucuk = _kucuk_alfa(_buyuk.c);
  return t;
}

// ---------------- piksel piksel isabet maskeleri ----------------
class Maske {
  constructor(w, h, dolu_ = false) { this.w = w; this.h = h; this.b = new Uint8Array(w * h); if (dolu_) this.b.fill(1); }
  get_at(p) { return this.b[p[1] * this.w + p[0]]; }
  overlap_area(m, yer, ilk = false) {
    const [dx, dy] = yer;
    let n = 0;
    for (let y = Math.max(0, -dy); y < m.h && y + dy < this.h; y++) {
      for (let x = Math.max(0, -dx); x < m.w && x + dx < this.w; x++) {
        if (m.b[y * m.w + x] && this.b[(y + dy) * this.w + x + dx]) { if (ilk) return 1; n++; }
      }
    }
    return n;
  }
  overlap(m, yer) { return this.overlap_area(m, yer, true) > 0; }
  /** kenar noktaları (her 'adim' noktada bir) */
  outline(adim = 1) {
    const dol = (x, y) => x >= 0 && y >= 0 && x < this.w && y < this.h && this.b[y * this.w + x];
    const bas = this.b.indexOf(1);
    if (bas < 0) return [];
    const Y = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]], x0 = bas % this.w, y0 = Math.floor(bas / this.w), c = [];
    let x = x0, y = y0, d = 0;
    for (let n = 0; n < 6000; n++) {
      c.push([x, y]);
      let k = 0;
      for (; k < 8; k++) {
        const q = (d + 6 + k) % 8;
        if (dol(x + Y[q][0], y + Y[q][1])) { x += Y[q][0]; y += Y[q][1]; d = q; break; }
      }
      if (k === 8 || (x === x0 && y === y0)) break;
    }
    return c.filter((_, i) => i % adim === 0);
  }
}

function sprite_maskesi(g) {
  const w = Math.trunc(g.w), h = Math.trunc(g.h), k = `${w},${h},${g.ters}`;
  let m = g.doku.maskeler[k];
  if (!m) {
    m = g.doku.maskeler[k] = new Maske(w, h);
    const a = _alfa_olcekle(g.doku.kucuk, 240, 240, w, h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) m.b[y * w + x] = a[y * w + (g.ters ? w - 1 - x : x)] > 120 ? 1 : 0;
  }
  return m;
}

const _daireler = {};
function daire_maskesi(r) {
  if (!_daireler[r]) {
    const m = _daireler[r] = new Maske(r * 2 + 1, r * 2 + 1);
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) m.b[(y + r) * m.w + x + r] = 1;
  }
  return _daireler[r];
}
