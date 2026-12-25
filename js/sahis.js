"use strict";
// =====================================================================
//   1. ŞAHIS SAVAŞI: hareket, eller, rün büyüleri, boss saldırıları, HUD
// =====================================================================
const OK_AD = ["→", "↓", "←", "↑"], OK_YON = [[1, 0], [0, 1], [-1, 0], [0, -1]];

/** her yeteneğin rünü: normal 3, ulti 4 çizgi; hiçbir normal rün bir ultinin başlangıcı değildir */
const RUN = (() => {
  const L = [];
  for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) for (let c = 0; c < 4; c++) if (a !== b && b !== c) L.push([a, b, c]);
  const ters = r => (Math.abs(r[0] - r[1]) === 2) + (Math.abs(r[1] - r[2]) === 2), q = new Rastgele(77);
  L.sort((a, b) => ters(a) - ters(b) || q.random() - 0.5);
  const normal = L.slice(0, ULTI), ulti = [];
  for (const r of L.slice(ULTI)) for (let d = 0; d < 4; d++) if (d !== r[2]) ulti.push([...r, d]);
  return YET.map((_, j) => j < ULTI ? normal[j] : ulti[(j - ULTI) * 5 % ulti.length]);
})();

const MERMI3 = ["alev", "damla", "kaya", "hilal", "kristal", "simsek"];
const S3SOZ = { can: "CAN", bomba: "BOMBA!", enerji: "RÜNLER HAZIR", guc: "2 KAT HASAR", hiz: "HIZLANDIN", yildiz: "+60 TECRÜBE" };

class Sahis {
  /** b: boss numaraları; a: arena; ek: {cadi: 0-2, kayra} */
  constructor(o, b, a, ek = {}) {
    Object.assign(this, { o, A: S3.arena(a), ek, ana: b[0], t: 0, zaman: 1, dur: 0, salla: 0, fov: 0.64, tekme_: 0 });
    // oyuncu
    Object.assign(this, { x: 0, y: 0, z: 760, vx: 0, vy: 0, vz: 0, yon: Math.PI, egim: 0.02, yat: 0, yerde: true, zip: 0, egik: 0, kay: 0, kac: 0, kac_b: 0, koru: 1.2, ucus: 1.6, adim: 0, inis: 0, yurume: 0 });
    Object.assign(this, { ates_b: 0, geri: [0, 0], el: 0, vur_t: [9, 9], vur_n: 0, vur_b: 0, tekme_t: 9, at_t: 9, at_el: 0, kizar: 0, yonler: [], imlec: 0, kafa_t: 0, can_g: 1, kombo: 0, kombo_t: 0, sars: [0, 0] });
    Object.assign(this, { bs: [0, 0, 0, 0], guc_b: 0, buff: {}, run: null, odak: 1, hazir_: null, yazi: null, ipucu: 0, etki: { yan: 0, yavas: 0, don: 0 } });
    Object.assign(this, { atis: [], mermi: [], tehlike: [], P: [], R: [], sayi: [], yet: [], isler: [], iz: [], ganimet: [], kasa: [], portal: null, bitti: 0, yok: false, arkadas: [] });
    this.tavan = CAN + 3 * (o.sv() - 1); this.can = o.can = this.tavan;
    this.carpan = 1 + 0.05 * (o.sv() - 1);
    this.zorluk = ZORLUK[o.zorluk]; this.hasar_k = BOSS_HASAR * this.zorluk[2] * (1 - GUC[o.kostum][7]) * (ek.sert || 1) * (b[0] < 14 ? 0.62 + b[0] * 0.027 : 1); this.mermi_k = b[0] < 12 ? 0.76 + b[0] * 0.02 : 1;
    this.renk = renk(KARAKTER[o.kostum][4]); this.isik = r1(acik(this.renk, 0.25));
    this.kanat = /kanat/.test(KARAKTER[o.kostum][5]);
    this.engel = this.A.engel.slice();
    this.boslar = b.map((n, i) => this.dusman(n, (i - (b.length - 1) / 2) * 260, -620, ek));
    const r = new Rastgele(ana_tohum(this.ana));
    for (let i = 0; i < 6; i++) for (let k = 0; k < 30; k++) { const x = r.uniform(-900, 900), z = r.uniform(-700, 900); if (Math.hypot(x, z - 760) > 230 && Math.hypot(x, z + 620) > 240 && !this.dolu(x, z, 90)) { this.kasa_koy(x, z); break; } }
    if (this.ana === 46 && ek.cadi === 1) this.A.lamba.forEach(l => { l.r *= 1; });
    girdi.dx = girdi.dy = 0; girdi.fareler.fill(0);
    this.kamera();
  }

  static kilitle() {
    if (window.TEST || Kol.aktif || document.pointerLockElement === tuval || typeof Dokun !== "undefined" && Dokun.aktif) return;
    try { const p = tuval.requestPointerLock?.({ unadjustedMovement: false }); p?.catch?.(() => {}); } catch { /* kilit yoksa fare yine de çalışır */ }
    if (document.fullscreenElement) navigator.keyboard?.lock?.(["KeyW", "Escape"]).catch?.(() => {});
  }

  dusman(n, x, z, ek = {}) {
    const B = BOSLAR[n], tur = B.tur, boy = tur === 7 ? 270 : [215, 245, 240, 275, 330, 330, 340][tur], uc = ucan3(n), big = tur >= 4;
    let hp = n === 45 ? 30000 : n === 46 ? (ek.cadi === 2 ? 26000 : 9500) : (1350 + n * 250) * (n % 5 === 4 ? 1.9 : 1);
    hp = Math.trunc(hp * this.zorluk[1]);
    return { n, B, g: boss_sprite(n, 100), boy, x, y: uc ? -90 : 0, z, vx: 0, vz: 0, vy: 0, yon: 0, poz: 0, can: hp, maks: hp, renk: B.renk, ucan: uc, r: boy * (n === 14 ? 0.26 : 0.17), lvl: Math.min(n, 34), ofke: 0, sersem: 0, saldiri: null, bekle: 1.7, sira: rast.randint(0, 5), tarz: n === 46 ? 1 : [1, 0, 2, 0, 1, 1, 1][tur], yan: 1, yan_t: 1, parla: 0, sal: 0, adim: 0, temas: 0, yakin_b: 0, big, yuk: 0, hedefY: uc ? -90 : 0, sakla: 0, kenar: boss_sprite(n, 100).kenar, liste: SALDIRI_LISTE(n) };
  }

  // ---------------- çarpışma ----------------
  dolu(x, z, r) { return this.engel.some(e => e.r ? Math.hypot(e.x - x, e.z - z) < e.r + r : Math.abs(e.x - x) < e.hx + r && Math.abs(e.z - z) < e.hz + r); }
  /** gövdeyi engellerden ve duvarlardan dışarı iter; döndürdüğü: bastığı yükseklik */
  coz(q, r, boy, basamak = 24) {
    let zemin = 0; const X = this.A.X - r - 70, Z = this.A.Z - r - 70;
    q.x = sinirla(q.x, -X, X); q.z = sinirla(q.z, -Z, Z);
    for (let tur = 0, itti = true; itti && tur < 4; tur++) { itti = false; for (const e of this.engel) {   // yan yana eşyalar: tam dışarı çıkana dek
      if (q.y - boy > 0) break;
      const ust = -e.h;
      if (e.r) {
        const dx = q.x - e.x, dz = q.z - e.z, u = Math.hypot(dx, dz), R = e.r + r;
        if (u >= R) continue;
        if (q.y <= ust + basamak) { if (u < e.r + r * 0.4) zemin = Math.min(zemin, ust); continue; }
        itti ||= R - u > 0.01; const k = u || 1; q.x = e.x + (u ? dx / k : 1) * R; q.z = e.z + (u ? dz / k : 0) * R;
      } else {
        const dx = q.x - e.x, dz = q.z - e.z, ax = e.hx + r - Math.abs(dx), az = e.hz + r - Math.abs(dz);
        if (ax <= 0 || az <= 0) continue;
        if (q.y <= ust + basamak) { if (ax > r * 0.6 && az > r * 0.6) zemin = Math.min(zemin, ust); continue; }
        itti ||= Math.min(ax, az) > 0.01; if (ax < az) q.x += dx < 0 ? -ax : ax; else q.z += dz < 0 ? -az : az;
      }
    } q.x = sinirla(q.x, -X, X); q.z = sinirla(q.z, -Z, Z); }
    q.x = sinirla(q.x, -X, X); q.z = sinirla(q.z, -Z, Z);
    return zemin;
  }
  /** mermi yolu: a noktasından d yönünde L boyunca ilk engel (yoksa L) */
  yol_kes(a, d, L, r = 4) {
    let en = L, kim = null;
    if (d[1] > 1e-6) { const t = (-1 - a[1]) / d[1]; if (t >= 0 && t < en) { en = t; kim = "yer"; } }
    for (const [i, s] of [[0, this.A.X - 30], [2, this.A.Z - 30]]) if (Math.abs(d[i]) > 1e-6) { const t = ((d[i] > 0 ? s : -s) - a[i]) / d[i]; if (t >= 0 && t < en) { en = t; kim = "duvar"; } }
    for (const e of this.engel) {
      let t0 = 0, t1 = en;
      if (e.r) {
        const R = e.r + r, ox = a[0] - e.x, oz = a[2] - e.z, A = d[0] * d[0] + d[2] * d[2], B = ox * d[0] + oz * d[2], C = ox * ox + oz * oz - R * R;
        if (A < 1e-9) { if (C > 0) continue; } else { const D = B * B - A * C; if (D < 0) continue; const q = Math.sqrt(D); t0 = Math.max(t0, (-B - q) / A); t1 = Math.min(t1, (-B + q) / A); }
      } else for (const [i, c, h] of [[0, e.x, e.hx + r], [2, e.z, e.hz + r]]) {
        if (Math.abs(d[i]) < 1e-9) { if (Math.abs(a[i] - c) > h) t1 = -1; } else { let u = (c - h - a[i]) / d[i], v = (c + h - a[i]) / d[i]; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); }
      }
      if (t0 > t1) continue;
      const ust = -e.h - r;                                  // üstünden geçiyorsa
      if (Math.abs(d[1]) < 1e-9) { if (a[1] < ust) continue; } else { const u = (ust - a[1]) / d[1]; if (d[1] > 0) t0 = Math.max(t0, u); else t1 = Math.min(t1, u); }
      if (t0 <= t1 && t0 < en) { en = t0; kim = e; }
    }
    return [en, kim];
  }

  // ---------------- nişan ----------------
  goz() { return [this.x, this.y - (165 - 72 * this.egik) + this.inis * 14, this.z]; }
  bakis() { const c = Math.cos(this.egim); return [Math.sin(this.yon) * c, -Math.sin(this.egim), Math.cos(this.yon) * c]; }
  /** ekrandaki nişangâhın dünyada gösterdiği nokta */
  nisan(uz = 2600, r = 26) {
    const a = this.goz(), d = this.bakis(); let [L, kim] = this.yol_kes(a, d, uz), b = null;
    for (const q of this.boslar) { if (q.sakla > 0) continue; const v = S3.isabet(q, a, d, L, r); if (v && v[0] < L) { L = v[0]; b = q; } }
    return { x: a[0] + d[0] * L, y: a[1] + d[1] * L, z: a[2] + d[2] * L, b, kim };
  }
  /** elin dünyadaki yeri: sağ 1, sol -1 */
  el_yeri(s = 1) { const g = this.goz(), d = this.bakis(), c = Math.cos(this.yon), n = Math.sin(this.yon); return [g[0] - c * 20 * s + d[0] * 46, g[1] + 15 + d[1] * 46, g[2] + n * 20 * s + d[2] * 46]; }

  // ---------------- ana döngü ----------------
  guncelle(dt0) {
    const o = this.o; if (o.durum !== "sahis") return;
    this.t += dt0; this.bak(dt0);
    let h = this.run && this.odak > 0 ? 0.2 : 1;
    if (this.bitti > 0 && this.bitti < 1.3) h = 0.25;
    this.zaman += (h - this.zaman) * Math.min(1, dt0 * 14);
    if (this.dur > 0) { this.dur -= dt0; }
    const dt = dt0 * (this.dur > 0 ? 0.06 : this.zaman), doy = dt0 * (this.run ? 0.42 : this.dur > 0 ? 0.3 : 1);
    this.odak = this.run ? Math.max(0, this.odak - dt0 / 3.4) : Math.min(1, this.odak + dt0 / 5);
    for (let i = 0; i < 4; i++) { const once = this.bs[i]; this.bs[i] = Math.max(0, once - dt); if (once > 0 && !this.bs[i]) efekt_sesi("al", o.ses * 0.4); }
    this.guc_b = Math.max(0, this.guc_b - dt);
    for (const k in this.buff) if ((this.buff[k] -= dt) <= 0) delete this.buff[k];
    for (const k of ["koru", "kac_b", "ates_b", "vur_b", "kizar", "imlec", "kafa_t", "salla"]) this[k] = Math.max(0, this[k] - dt0);
    this.kombo_t -= dt; if (this.kombo_t <= 0) this.kombo = 0;
    this.vur_t[0] += dt0; this.vur_t[1] += dt0; this.tekme_t += dt0; this.at_t += dt0;
    if (this.yazi && (this.yazi[1] -= dt0) <= 0) this.yazi = null;
    this.yuru(doy); this.kamera(dt0);
    if (this.run) this.run_guncelle(dt0);
    if (!this.run && Kumanda.basili3("ates") && !this.bitti && (document.pointerLockElement === tuval || Kol.aktif || window.TEST || this.kilitsiz)) this.ates();
    for (const i of this.isler.slice()) if ((i.t -= dt) <= 0) { cikar(this.isler, i); i.f(); }
    for (const b of this.boslar.slice()) this.boss(b, dt);
    this.atis_guncelle(dt); this.mermi_guncelle(dt); this.tehlike_guncelle(dt); this.kasa_guncelle(dt0);
    this.yet = this.yet.filter(y => y.guncelle(dt) !== false);
    this.etkiler(dt); this.parcalar(dt); this.arkadaslar(dt);
    if (this.bitti) this.son(dt0);
    else if (this.can <= 0) this.oldu();
    o.can = this.can;
    Konus.laf_t -= 0; if (!this.bitti) Konus.laf(dt0, { boslar: this.boslar, kostum: o.kostum });
  }

  bak(dt) {
    const k = 0.0021 * this.o.hassas / 100 * (this.run ? 0.0 : 1) * (this.fov / 0.64);
    if (this.run) { this.run.dx += girdi.dx; this.run.dy += girdi.dy; } else if (document.pointerLockElement === tuval || window.TEST || this.kilitsiz) { this.yon -= girdi.dx * k; this.egim -= girdi.dy * k; }
    girdi.dx = girdi.dy = 0;
    if (Kol.aktif) {
      const o = this.o, [x, y, u] = Kol.bakis3(dt);
      if (this.run) [this.run.kx, this.run.ky] = Kol.sag; else {
        const T = o.kol_yardim ? this.nisan_hedefi() : null, h = o.kol_hiz / 100, yavas = T && T.f < T.ic ? 0.5 : 1;   // hedefin üstünde çubuk yavaşlar
        this.yon -= x * 3.5 * dt * yavas * h; this.egim -= y * 2.4 * dt * yavas * h * (o.kol_ters ? -1 : 1);
        if (T && T.f < T.dis && (u || Kumanda.basili3("ates") || Math.hypot(this.vx, this.vz) > 90)) {                  // hafif çekim: hedefi bırakmadan takip
          const g = Math.min(1, dt * 2.6 * (1 - T.f / T.dis)); this.yon += T.y * g; this.egim += T.e * g * 0.8;
        }
      }
      this.kol();
    }
    if (this.donus > 0) {                                     // "bossa dön": kamera yumuşakça hedefe çevrilir
      this.donus -= dt; const T = this.nisan_hedefi(true); if (T) { const g = Math.min(1, dt * 15); this.yon += T.y * g; this.egim += T.e * g; }
    }
    this.egim = sinirla(this.egim, -1.35, 1.35);
  }

  /** bakışa en yakın boss (yoksa kapı): açı farkları ve görünen büyüklüğü */
  nisan_hedefi(kapi = false) {
    const a = this.goz(); let en = null; const L = this.boslar.filter(b => !(b.sakla > 0)).map(b => [b.x, b.y - b.boy * 0.52, b.z, b.r + b.boy * 0.12]);
    if (kapi && !L.length && this.portal) L.push([0, -170, this.portal.z, 60]);
    for (const [x, y, z, r] of L) {
      const v = v_fark([x, y, z], a), l = v_boy(v); let q = Math.atan2(v[0], v[2]) - this.yon; q = Math.atan2(Math.sin(q), Math.cos(q));
      const e = Math.asin(-v[1] / l) - this.egim, f = Math.hypot(q, e); if (!en || f < en.f) en = { y: q, e, f, ic: 0.05 + r / l, dis: 0.12 + r * 1.5 / l };
    }
    return en;
  }

  kol() {
    const cizim = !!this.run;                                 // rün çizerken yön tuşları ok olur
    if (cizim) for (const [k, d] of [[15, 0], [13, 1], [14, 2], [12, 3]]) if (Kol.yeni(k)) this.run_ciz(d);
    for (const e in EYLEM_S) if (this.o.kol_s[e].some(k => Kol.yeni(k) && !(cizim && k > 11 && k < 16))) this.eylem(e);
    if (this.run && !Kumanda.basili3("run")) this.run_birak();
  }

  olay(e) {
    if (e.type === OLAY.KEYDOWN || e.type === OLAY.MOUSEBUTTONDOWN) {
      const fare = e.type === OLAY.MOUSEBUTTONDOWN;
      if (fare && document.pointerLockElement !== tuval) { Sahis.kilitle(); this.kilitsiz = !tuval.requestPointerLock; }
      if (this.run && [300, 301, 302, 303].includes(e.key)) return this.run_ciz({ 300: 3, 301: 1, 302: 2, 303: 0 }[e.key]);
      const ey = Kumanda.bul3(fare ? 330 + e.button : e.key);
      if (ey) this.eylem(ey);
    } else if (e.type === OLAY.MOUSEBUTTONUP && this.run && this.o.tuslar_s.run.includes(330 + e.button) || e.type === OLAY.KEYUP && this.run && this.o.tuslar_s.run.includes(e.key)) this.run_birak();
  }

  eylem(e) {
    if (e === "duraklat") { this.o.durum = "duraklat"; document.exitPointerLock?.(); return; }
    if (this.can <= 0 || this.portal?.cik) return;
    if (e === "zipla") this.zipla(); else if (e === "siyril") this.siyril(); else if (e === "yumruk") this.yumruk(); else if (e === "tekme") this.tekme();
    else if (e === "hedef") this.donus = 0.32;
    else if (e === "guc") this.guc(); else if (e === "run" && !this.run && !this.bitti) this.run_basla();
    else if (e === "egil" && this.yerde && Math.hypot(this.vx, this.vz) > 420 && this.kay <= 0) { this.kay = 0.55; const u = Math.hypot(this.vx, this.vz); this.kay_y = [this.vx / u, this.vz / u]; efekt_sesi("kac", this.o.ses); }
  }

  // ---------------- hareket ----------------
  yuru(dt) {
    const K = e => Kumanda.basili3(e) ? 1 : 0; let ile = K("ileri") - K("geri"), yan = K("sag") - K("sol"), u = Math.hypot(ile, yan);
    if (Kol.aktif && Kol.p) { const [lx = 0, ly = 0] = Kol.p.axes; if (Math.hypot(lx, ly) > 0.2) { yan = lx; ile = -ly; u = Math.max(1, Math.hypot(lx, ly)); } }
    if (this.portal?.cik || this.can <= 0) ile = yan = 0;
    if (u > 1) { ile /= u; yan /= u; }
    const s = Math.sin(this.yon), c = Math.cos(this.yon), egil = (K("egil") || this.kay > 0) && this.yerde || this.kay > 0;
    this.egik += ((egil ? 1 : 0) - this.egik) * Math.min(1, dt * 13);
    const hiz = 590 * GUC[this.o.kostum][3] ** 0.55 * (egil && this.kay <= 0 ? 0.5 : 1) * (this.etki.yavas > 0 ? 0.6 : 1) * (this.etki.don > 0 ? 0.12 : 1) * (this.buff.hiz ? 1.35 : 1);
    let hx = (s * ile - c * yan) * hiz, hz = (c * ile + s * yan) * hiz, iv = this.yerde ? 11 : 4.5;
    if (this.kac > 0) { this.kac -= dt; hx = this.kac_y[0] * 1750; hz = this.kac_y[1] * 1750; iv = 40; } else if (this.kay > 0) { this.kay -= dt; hx = this.kay_y[0] * 980; hz = this.kay_y[1] * 980; iv = 14; }
    this.vx += (hx - this.vx) * Math.min(1, iv * dt); this.vz += (hz - this.vz) * Math.min(1, iv * dt);
    if (this.kanat && !this.yerde && this.vy > -40 && K("zipla") && this.ucus > 0) { this.ucus -= dt; this.vy += (-120 - this.vy) * Math.min(1, dt * 9); } else this.vy = Math.min(1700, this.vy + 2050 * dt);
    this.x += this.vx * dt; this.z += this.vz * dt; this.y += this.vy * dt;
    if (this.y < -this.A.h + 210) { this.y = -this.A.h + 210; this.vy = Math.max(0, this.vy); }
    for (const b of this.boslar) {                            // bossun içinden geçilmez
      if (b.sakla > 0 || this.kac > 0 || b.y < this.y - 165) continue;
      const dx = this.x - b.x, dz = this.z - b.z, m = Math.hypot(dx, dz), R = b.r + 30; if (m < R && this.y > b.y - b.boy) { this.x += (dx / (m || 1)) * (R - m); this.z += (dz / (m || 1)) * (R - m); }
    }
    const once = this.vy; this.coz(this, 26, 175); const z = this.coz(this, 26, 175);
    if (this.guvenli && this.engel.some(e => this.y > -e.h + 26 && (e.r ? Math.hypot(this.x - e.x, this.z - e.z) < e.r : Math.abs(this.x - e.x) < e.hx && Math.abs(this.z - e.z) < e.hz))) [this.x, this.z] = this.guvenli; else this.guvenli = [this.x, this.z];
    if (this.y >= z && this.vy >= 0) {
      if (!this.yerde && once > 500) { this.inis = Math.min(1.6, once / 900); efekt_sesi("inis", this.o.ses * 0.7); Kol.titre(Math.min(0.5, once / 3200), 0.09); this.toz(this.x, z, this.z, 6); }
      this.y = z; this.vy = 0; this.yerde = true; this.zip = 0; this.ucus = 1.6;
    } else if (this.y < z - 3) { if (this.yerde) this.zip = 1; this.yerde = false; }
    this.inis *= Math.exp(-dt * 9);
    const g = Math.hypot(this.vx, this.vz); this.yurume = this.yerde && this.kay <= 0 ? Math.min(1, g / 500) : 0;
    const a0 = Math.trunc(this.adim); this.adim += g * dt / 150 * (this.yerde ? 1 : 0); if (Math.trunc(this.adim) !== a0 && this.yurume > 0.3) efekt_sesi("adim", this.o.ses * 0.35);
    this.yat += ((this.kac > 0 ? -this.kac_yan * 0.07 : -yan * 0.016) - this.yat) * Math.min(1, dt * 10);
    this.fov += ((this.run ? 0.58 : this.kac > 0 ? 0.74 : g > 640 ? 0.69 : 0.64) - this.fov) * Math.min(1, dt * 9);
    if (this.portal && !this.portal.cik && this.portal.t > 1 && Math.hypot(this.x, this.z - this.portal.z) < 120) { this.portal.cik = 0.001; efekt_sesi("kapi", this.o.ses); }
  }
  zipla() {
    if (this.yerde) { this.vy = -790; this.yerde = false; this.zip = 1; this.kay = 0; efekt_sesi("zipla", this.o.ses); } else if (this.zip < 2) { this.vy = -720; this.zip = 2; efekt_sesi("takla", this.o.ses); this.halka(this.x, this.z, 90, this.isik, 0.35, this.y - 4); }
  }
  siyril() {
    if (this.kac_b > 0) return;
    const K = e => Kumanda.basili3(e) ? 1 : 0; let ile = K("ileri") - K("geri"), yan = K("sag") - K("sol");
    if (Kol.aktif && Kol.p) { yan = Kol.p.axes[0] || 0; ile = -(Kol.p.axes[1] || 0); if (Math.hypot(yan, ile) < 0.3) yan = ile = 0; }
    if (!ile && !yan) ile = 1;
    const s = Math.sin(this.yon), c = Math.cos(this.yon), x = s * ile - c * yan, z = c * ile + s * yan, u = Math.hypot(x, z);
    this.kac = 0.2; this.kac_y = [x / u, z / u]; this.kac_yan = yan; this.kac_b = 0.72; this.koru = Math.max(this.koru, 0.27); efekt_sesi("kac", this.o.ses);
    for (let i = 0; i < 12; i++) this.parca(this.x + rast.uniform(-60, 60), this.y - rast.uniform(30, 180), this.z + rast.uniform(-60, 60), -x / u * 900, 0, -z / u * 900, 0.25, 4, this.isik, 3);
  }
  kamera(dt = 0) {
    const g = this.goz(), b = this.yurume, a = this.adim * Math.PI, sl = this.o.sarsinti ? Math.min(1, this.salla) : 0;
    this.sars = [Math.sin(this.t * 61) * sl * 0.018 + this.geri[1], Math.sin(this.t * 47 + 1) * sl * 0.02 + this.geri[0]];
    this.geri = this.geri.map(v => v * Math.exp(-dt * 12));
    let yat = this.yat + Math.sin(a) * 0.004 * b; if (this.can <= 0) yat += 0.5;
    S3.kamera(g[0] + Math.cos(this.yon) * Math.sin(a) * 2.6 * b, g[1] + Math.abs(Math.sin(a)) * -4.5 * b, g[2] - Math.sin(this.yon) * Math.sin(a) * 2.6 * b, this.yon + this.sars[0], this.egim + this.sars[1], yat, this.fov);
  }

  // ---------------- saldırı ----------------
  ates() {
    if (this.ates_b > 0 || this.can <= 0) return;
    const g = GUC[this.o.kostum], h = this.nisan(), hiz = this.buff[7] ? 0.09 : g[4];
    this.ates_b = hiz; this.el = 1 - this.el; this.vur_n = 0;
    const a = this.el_yeri(this.el ? 1 : -1), D = v_bir(v_fark([h.x, h.y, h.z], a)), n = g[6], say = this.buff[15] ? 3 : 1;
    this.at_el = this.el; this.at_t = 0; this.geri[0] += 0.0035 * Math.min(2, g[5] / 9);
    const hs = g[5] * ATIS_CARPANI * (this.buff[7] ? 0.9 : 1);
    for (let s = 0; s < say; s++) for (let i = 0; i < n; i++) {
      const y = (i - (n - 1) / 2) * 0.035, p = s ? this.kardes_yeri(s) : a, E = s ? v_bir(v_fark([h.x, h.y, h.z], p)) : D, d = v_bir([E[0] - Math.cos(this.yon) * y, E[1] + rast.uniform(-0.004, 0.004), E[2] + Math.sin(this.yon) * y]);
      this.atis.push({ p: p.slice(), d, v: 3000, h: hs, r: 5, hr: h.b ? 30 : 8, c: this.isik, t: 1.3 });
    }
    efekt_sesi("atis", this.o.ses * 0.55); Kol.titre(0.1, 0.04);
  }
  /** Taş Kardeşler: iki yanda süzülen yardımcının yeri */
  kardes_yeri(s) { const g = this.goz(), k = s === 1 ? 95 : -95, d = this.bakis(); return [g[0] + Math.cos(this.yon) * k + d[0] * 60, g[1] + 6 + Math.sin(this.t * 3 + s) * 7, g[2] - Math.sin(this.yon) * k + d[2] * 60]; }
  /** F: yumruk zinciri; tam vaktinde basılırsa mermiyi geri çevirir */
  yumruk() {
    if (this.vur_b > 0 || this.run) return;
    const n = this.vur_n = this.vur_n % 3 + 1; this.vur_b = n === 3 ? 0.42 : 0.24; this.vur_t[n % 2] = 0; if (n === 3) this.vur_t = [0, 0];
    efekt_sesi("savur", this.o.ses); this.karsila = 0.2;
    this.isler.push({ t: 0.07, f: () => this.yakin(n === 3 ? 46 : 20, n === 3 ? 250 : 215, n === 3 ? 0.7 : 0.12) });
    if (Math.random() < 0.3) Konus.nara(Konus.kahraman(this.o.kostum), 0.5);
  }
  tekme() {
    if (this.vur_b > 0 || this.run) return;
    this.vur_b = 0.5; this.tekme_t = 0; efekt_sesi("savur", this.o.ses);
    this.isler.push({ t: 0.12, f: () => this.yakin(34, 240, 0.5, 620) });
  }
  yakin(h, uz, sersem, it = 160) {
    const a = this.goz(), d = this.bakis(); let var_ = false;
    for (const m of this.mermi.slice()) {                     // karşılama: mermi sahibine döner
      const v = v_fark([m.x, m.y, m.z], a), l = v_boy(v);
      if (l < 260 && v_ic(v, d) / (l || 1) > 0.45) { cikar(this.mermi, m); var_ = true; const b = this.yakin_boss(); if (b) this.atis.push({ p: [m.x, m.y, m.z], d: v_bir(v_fark([b.x, b.y - b.boy * 0.5, b.z], [m.x, m.y, m.z])), v: 2300, h: 38, r: 16, c: [2, 1.8, 0.8], t: 2, g: b }); this.patla(m.x, m.y, m.z, [2, 1.8, 0.9], 8, 260); }
    }
    if (var_) { this.kafa("KARŞILADIN!", [255, 230, 120]); efekt_sesi("runtamam", this.o.ses); this.dur = 0.06; }
    for (const b of this.boslar) {
      if (b.sakla > 0) continue;
      const v = v_fark([b.x, sinirla(a[1], b.y - b.boy, b.y), b.z], a), l = v_boy(v);
      if (l > uz + b.r || v_ic(v, d) / (l || 1) < 0.35) continue;
      const p = v_top(a, v_bir(v), Math.max(40, l - b.r));
      this.vur(b, h * (this.kombo > 4 ? 1.25 : 1), p); b.sersem = Math.max(b.sersem, b.big ? sersem * 0.4 : sersem);
      const u = Math.hypot(v[0], v[2]) || 1; b.vx += v[0] / u * it; b.vz += v[2] / u * it;
      this.patla(...p, [2, 1.6, 0.8], 14, 420); this.R.push({ p, r0: 10, r1: 90, t: 0, om: 0.22, c: [2, 1.8, 1.1], yuz: true });
      this.dur = 0.07; this.salla = Math.max(this.salla, 0.3); efekt_sesi("yumruk", this.o.ses); Kol.titre(0.5, 0.1);
    }
    for (const k of this.kasa.slice()) { const v = v_fark([k.x, k.y - 40, k.z], a), l = v_boy(v); if (l < uz && v_ic(v, d) / l > 0.4) this.kasa_vur(k, 2); }
  }
  yakin_boss(p = [this.x, this.y, this.z]) { return this.boslar.filter(b => !(b.sakla > 0)).sort((a, b) => Math.hypot(a.x - p[0], a.z - p[2]) - Math.hypot(b.x - p[0], b.z - p[2]))[0]; }

  /** bossa hasar */
  vur(b, h, p = null, kafa = false, c = null) {
    if (b.can <= 0 || this.bitti || b.koru > 0 || this.can <= 0) return;   // ölen kahraman artık vuramaz, iyileşemez
    h *= this.carpan * (kafa ? 1.5 : 1) * (this.buff[6] || this.buff.guc ? 2 : 1) * (b.sersem > 0.5 ? 1.12 : 1);
    if (b.sahte) h = 1e9;
    b.can -= h; b.parla = 0.09; this.imlec = 0.13; if (kafa) { this.kafa_t = 0.3; efekt_sesi("kafa", this.o.ses * 0.6); } else efekt_sesi("isabet", this.o.ses * 0.6);
    this.kombo++; this.kombo_t = 2.2;
    if (this.buff[12] && this.can > 0) this.can = Math.min(this.tavan, this.can + 0.6);
    p ??= [b.x, b.y - b.boy * 0.6, b.z];
    if (this.o.sayilar_acik && !b.sahte) {
      const e = this.sayi.find(s => s.b === b && s.t < 0.12 && s.kafa === kafa);
      if (e) { e.h += h; e.t = 0; } else this.sayi.push({ b, h, t: 0, kafa, p: [p[0] + rast.uniform(-24, 24), p[1] - 20, p[2] + rast.uniform(-24, 24)], c: c || (kafa ? [255, 120, 80] : [255, 236, 150]) });
    }
    if (b.can <= 0) return this.boss_oldu(b);
    if (!b.ofke && b.can < b.maks * 0.5 || b.big && b.ofke === 1 && b.can < b.maks * 0.25) this.kudur(b);
    if (this.ek.kayra === 1 && b.n === 45 && b.can < b.maks * 0.14 && this.o.hikaye.cadi === 2) this.cadi_girer(b);
  }
  kudur(b) {
    b.ofke++; b.saldiri = null; b.bekle = 0.9; b.sersem = 0; b.parla = 0.5; b.koru = 0.7; b.sal = 0.8;
    const c = r1(b.renk).map(v => v * 2);
    this.halka(b.x, b.z, 900, c, 0.7); this.patla(b.x, b.y - b.boy * 0.5, b.z, c, 60, 900); this.salla = 0.9; this.mermi.length = 0;
    this.yazi = [b.ofke > 1 ? "SON NEFES!" : "ÖFKELENDİ!", 1.4, b.renk];
    efekt_sesi("ulti", this.o.ses); Konus.kukre(Konus.boss(b.n));
    const dx = this.x - b.x, dz = this.z - b.z, u = Math.hypot(dx, dz); if (u < 420) { this.vx = dx / u * 1500; this.vz = dz / u * 1500; this.vy = -420; this.yerde = false; }
  }
  boss_oldu(b) {
    b.can = 0; b.saldiri = null;
    if (b.sahte) { cikar(this.boslar, b); this.duman(b.x, b.y - 120, b.z, [0.2, 0.5, 0.15], 16); return; }
    if (this.ek.kayra && b.n === 46) { b.olum = 0.001; cikar(this.boslar, b); this.yatan = b; return this.cadi_yenildi(); }
    this.boslar = this.boslar.filter(q => !q.sahte && q !== b);
    this.yatan = b; b.olum = 0.001; b.y0 = b.y; this.salla = 1; this.dur = 0.12; efekt_sesi("ulti", this.o.ses);
    this.patla(b.x, b.y - b.boy * 0.5, b.z, r1(b.renk).map(v => v * 2.4), 110, 1100); this.halka(b.x, b.z, 1100, r1(b.renk).map(v => v * 2), 0.9);
    if (!this.boslar.length) { this.bitti = 0.001; this.mermi.length = this.tehlike.length = 0; this.isler.length = 0; this.run = null; this.koru = 99; }
  }
  /** son darbeden sonra: boss düşer, son sözü, kapı açılır */
  son(dt) {
    const o = this.o, b = this.yatan, t0 = this.bitti; this.bitti += dt; const ge = t => t0 < t && this.bitti >= t;
    if (ge(1.5)) { this.yazi = ["ZAFER!", 2.4, ALTIN, 1]; efekt_sesi("kazan", o.ses); if (b.B.veda) { this.soz = [b.B.ad, b.B.veda, b.renk, 0]; Konus.de(b.B.veda, Konus.boss(b.n)); } }
    if (ge(2.6)) this.portal = { z: -this.A.Z + 190, t: 0, cik: 0 };
    if (this.soz) { this.soz[3] += dt; if (this.soz[3] > 5.5 && !Konus.mesgul()) this.soz = null; }
    if (this.portal) {
      const p = this.portal; p.t += dt;
      if (p.cik) { p.cik += dt / 0.9; this.x += -this.x * dt * 5; this.z += (p.z - this.z) * dt * 5; this.fov = Math.min(1.3, this.fov + dt); if (p.cik >= 1 && !this.yok) { this.yok = true; o.sahis_bitti(); } }
    }
  }
  oldu() {
    if (this.yok) return;
    this.oldu_t = (this.oldu_t || 0) + 0.016;
    if (this.oldu_t === 0.016) { Konus.sus(); Konus.nara(Konus.kahraman(this.o.kostum), 0.8, "uzun"); efekt_sesi("olum", this.o.ses); this.run = null; }
    if (this.oldu_t > 0.95) { this.yok = true; document.exitPointerLock?.(); this.o.sahis_yenildi(); }
  }

  /** oyuncuya hasar; k: vuranın yeri */
  yara(h, k = null, etki = -1) {
    if (this.koru > 0 || this.kac > 0 || this.can <= 0 || this.bitti) { if (this.kac > 0 && !this.kiyi_) { this.kiyi_ = true; this.odak = Math.min(1, this.odak + 0.25); this.kafa("KIL PAYI!", [140, 240, 255]); this.isler.push({ t: 0.4, f: () => { this.kiyi_ = false; } }); } return false; }
    if (this.buff[1]) return false;
    h = Math.max(1, Math.trunc(h * this.hasar_k)); this.can = Math.max(0, this.can - h); this.kizar = 0.4; this.salla = Math.max(this.salla, 0.45); this.koru = 0.22; this.kombo = 0;
    if (k) { const a = Math.atan2(k.x - this.x, k.z - this.z); this.yonler.push([a, 1]); this.geri = [0.03, rast.uniform(-0.03, 0.03)]; }
    const E = this.etki;
    if (etki === 0) E.yan = 2.2; else if (etki === 1) E.yavas = 1.2; else if (etki === 4) { E.yavas = 1.6; if (Math.random() < 0.25) E.don = 0.55; } else if (etki === 6) E.zehir = 3.2;
    else if ((etki === 3 || etki === 2) && k) { const u = Math.hypot(this.x - k.x, this.z - k.z) || 1; this.vx += (this.x - k.x) / u * 700; this.vz += (this.z - k.z) / u * 700; if (etki === 3) { this.vy = -380; this.yerde = false; } }
    efekt_sesi("yara", this.o.ses); Konus.nara(Konus.kahraman(this.o.kostum)); Kol.titre(0.7, 0.2);
    return true;
  }
  etkiler(dt) {
    const E = this.etki; for (const k in E) E[k] = Math.max(0, E[k] - dt);
    if (E.yan > 0 || E.zehir > 0) { this.dot = (this.dot || 0) - dt; if (this.dot <= 0 && !this.bitti && this.can > 0 && !(this.buff[1] || this.koru > 0.9)) { this.dot = 0.5; this.can = Math.max(0, this.can - 1.5 * this.zorluk[2]); this.kizar = Math.max(this.kizar, 0.12); } }
    this.can_g += (this.can / this.tavan - this.can_g) * Math.min(1, dt * 5);
    for (const y of this.yonler) y[1] -= dt; this.yonler = this.yonler.filter(y => y[1] > 0);
    if (this.can > 0 && this.can < this.tavan * 0.25) { this.kalp = (this.kalp || 0) - dt; if (this.kalp <= 0) { this.kalp = 0.8; efekt_sesi("kalp", this.o.ses); } }
    if (this.karsila > 0) { this.karsila -= dt; const a = this.goz(), d = this.bakis(); if (this.mermi.some(m => { const v = v_fark([m.x, m.y, m.z], a), l = v_boy(v); return l < 200 && v_ic(v, d) / l > 0.5; })) this.yakin(0.01, 0); }
  }
  kafa(m, c) { this.yazi = [m, 0.8, c]; }

  // ---------------- mermiler ----------------
  atis_guncelle(dt) {
    this.atis = this.atis.filter(m => {
      m.t -= dt; if (m.t <= 0) return false;
      if (m.g) { const b = m.g.can > 0 && !(m.g.sakla > 0) ? m.g : m.g = this.yakin_boss(m.p); if (b) { const h = v_bir(v_fark([b.x, b.y - b.boy * 0.5, b.z], m.p)); m.d = v_bir(m.d.map((v, i) => v + (h[i] - v) * Math.min(1, dt * (m.don || 7)))); } }
      let L = m.v * dt, bit = false; const once = m.p.slice(); let kim = null;
      if (!m.del) { const q = this.yol_kes(m.p, m.d, L, 2); if (q[1]) { L = q[0]; kim = q[1]; bit = true; } }
      let en = null, eb = null;
      for (const b of this.boslar) { if (b.sakla > 0 || m.vur?.has(b)) continue; const v = S3.isabet(b, m.p, m.d, L, m.hr ?? m.r); if (v && (!en || v[0] < en[0])) { en = v; eb = b; } }
      for (const q of this.mermi) if (q.can && Math.hypot(q.x - m.p[0], q.y - m.p[1], q.z - m.p[2]) < q.r + 40) { q.can -= m.h; if (q.can <= 0) { q.t = 0; this.patla(q.x, q.y, q.z, q.c, 14, 320); efekt_sesi("vur", this.o.ses * 0.5); } if (!m.del) return false; }
      if (en) {
        const p = v_top(m.p, m.d, en[0]); this.vur(eb, m.h, p, en[1] && !m.buyu, m.renk); this.patla(...p, m.c, m.buyu ? 16 : 6, 300);
        if (m.sersem) eb.sersem = Math.max(eb.sersem, m.sersem);
        if (m.pat) this.patlama(p, m.pat, m.h, m.c, eb);
        if (m.del) (m.vur ??= new Set()).add(eb); else return false;
      }
      m.p = v_top(m.p, m.d, L);
      if (kim) { if (kim.kasa) this.kasa_vur(kim.kasa, 1); this.patla(...m.p, m.c, 5, 200); if (m.pat) this.patlama(m.p, m.pat, m.h, m.c); }
      if (m.iz !== 0) this.iz.push({ a: once, b: m.p.slice(), g: m.r * 1.1, c: m.c, t: 0.09, om: 0.09 });
      return !bit;
    });
  }
  /** alan hasarı */
  patlama(p, r, h, c, haric = null) {
    for (const b of this.boslar) if (b !== haric && !(b.sakla > 0)) { const u = Math.hypot(b.x - p[0], b.y - b.boy * 0.45 - p[1], b.z - p[2]) - b.boy * 0.3; if (u < r) this.vur(b, h * (u < r * 0.6 ? 1 : 0.6), null, false); }
    for (const k of this.kasa.slice()) if (Math.hypot(k.x - p[0], k.z - p[2]) < r) this.kasa_vur(k, 3);
    this.patla(...p, c, 40, 780); this.R.push({ p, r0: 20, r1: r, t: 0, om: 0.35, c, yuz: true }); this.halka(p[0], p[2], r * 1.2, c, 0.45); this.parilti(p, r * 0.9, c, 0.25); this.duman(...p, [0.16, 0.13, 0.13], 6); this.salla = Math.max(this.salla, 0.35); efekt_sesi("patla", this.o.ses * 0.8);
  }
  /** boss mermisi */
  at(b, d, hiz, ek = {}) {
    const c = r1(ek.renk || b.renk).map(v => v * 1.9), p = ek.p || [b.x + Math.sin(b.yon) * b.r, b.y - b.boy * 0.55, b.z + Math.cos(b.yon) * b.r], v = v_bir(d);
    this.mermi.push({ x: p[0], y: p[1], z: p[2], v: v.map(q => q * hiz * this.zorluk[3] * this.mermi_k), r: 17, h: 8 + b.lvl * 0.2, c, e: b.n === 46 ? 6 : b.B.e, ad: MERMI3[b.B.e % 6], t: 4.5, dn: rast.uniform(0, 6), b, k: 2.1, ...ek });
  }
  mermi_guncelle(dt) {
    if (this.buff[11]) dt *= 0.4; if (this.buff[17] || this.dondur > 0) { this.dondur = Math.max(0, (this.dondur || 0) - dt); dt = 0; }
    this.mermi = this.mermi.filter(m => {
      m.t -= dt; m.dn += dt * 7; if (m.t <= 0) return false;
      if (!dt) return true;
      const once = [m.x, m.y, m.z];
      if (m.g) { const h = [this.x - m.x, this.y - 95 - m.y, this.z - m.z], u = v_boy(h), s = v_boy(m.v); m.v = m.v.map((v, i) => v + (h[i] / u * s - v) * Math.min(1, dt * m.g)); }
      if (m.cek) m.v[1] += m.cek * dt;
      if (m.don) { m.don_t = (m.don_t || 0) + dt; if (m.don_t > m.don) { const h = v_bir([m.b.x - m.x, m.b.y - m.b.boy * 0.5 - m.y, m.b.z - m.z]); const s = v_boy(m.v); m.v = m.v.map((v, i) => v + (h[i] * s * 1.05 - v) * Math.min(1, dt * 5)); if (m.don_t > m.don + 0.5 && Math.hypot(m.b.x - m.x, m.b.z - m.z) < 90) return false; } }
      const s = v_boy(m.v), d = m.v.map(v => v / (s || 1)), L = s * dt;
      // oyuncu gövdesi: ayaktan başa kapsül
      const fx = this.x - m.x, fz = this.z - m.z, yt = sinirla(fx * d[0] + fz * d[2], 0, L * Math.hypot(d[0], d[2]) || 0) / (Math.hypot(d[0], d[2]) || 1), px = m.x + d[0] * yt, py = m.y + d[1] * yt, pz = m.z + d[2] * yt, boy = 178 - 78 * this.egik;
      if (Math.hypot(this.x - px, this.z - pz) < 24 + m.r && py > this.y - boy - m.r * 0.7 && py < this.y + m.r * 0.7) {
        if (this.buff[13]) { m.b && this.atis.push({ p: [px, py, pz], d: v_bir(v_fark([m.b.x, m.b.y - m.b.boy * 0.5, m.b.z], [px, py, pz])), v: 2000, h: 30, r: 12, c: [2, 1.8, 0.8], t: 2, g: m.b }); return false; }
        if (this.yara(m.h, { x: m.x - m.v[0], z: m.z - m.v[2] }, m.e)) { this.patla(px, py, pz, m.c, 12, 300); if (m.havuz) this.mermi_patla(m, [px, 0, pz]); return false; }
      }
      const [K_, kim] = m.hayalet ? [L, null] : this.yol_kes(once, d, L, m.r * 0.5);
      m.x += d[0] * K_; m.y += d[1] * K_; m.z += d[2] * K_;
      if (kim) { if (m.havuz || m.pat) this.mermi_patla(m, [m.x, Math.min(-2, m.y), m.z]); else this.patla(m.x, m.y, m.z, m.c, 5, 220); if (kim.kasa) this.kasa_vur(kim.kasa, 1); return false; }
      return true;
    });
    if (this.mermi.length > 170) this.mermi.splice(0, this.mermi.length - 170);
  }
  mermi_patla(m, p) {
    this.patla(...p, m.c, 26, 520); this.halka(p[0], p[2], 170, m.c, 0.4); efekt_sesi("patla", this.o.ses * 0.5);
    if (m.pat && Math.hypot(this.x - p[0], this.z - p[2]) < m.pat && this.y > -120) this.yara(m.h, { x: p[0], z: p[2] }, m.e);
    if (m.havuz) this.tehlike.push({ tip: "havuz", x: p[0], z: p[2], r: m.havuz, t: 0, sure: 5, h: m.h * 0.5, c: m.c, b: m.b });
  }

  // ---------------- yer tehlikeleri ----------------
  daire(b, x, z, r, uyari, h, ek = {}) { this.tehlike.push({ tip: "daire", x, z, r, uyari, t: 0, h, c: r1(b.renk).map(v => v * 1.8), b, e: b.n === 46 ? 6 : b.B.e, ...ek }); }
  tehlike_guncelle(dt) {
    if (this.buff[17]) dt = 0; else if (this.buff[11]) dt *= 0.5;
    const yakin = (x, z, r) => Math.hypot(this.x - x, this.z - z) < r + 16;
    this.tehlike = this.tehlike.filter(t => {
      const once = t.t; t.t += dt;
      if (t.b.can <= 0 && t.tip === "lazer") return false;
      if (t.tip === "daire") {
        if (once < t.uyari && t.t >= t.uyari) {
          this.patla(t.x, -10, t.z, t.c, 22, 640); this.halka(t.x, t.z, t.r * 1.15, t.c, 0.35); this.parilti([t.x, -60, t.z], t.r, t.c, 0.22); if (Math.random() < 0.6) efekt_sesi("patla", this.o.ses * 0.45);
          this.salla = Math.max(this.salla, sinirla(0.4 - Math.hypot(this.x - t.x, this.z - t.z) / 2200, 0, 0.4));
          if (yakin(t.x, t.z, t.r) && this.y > -(t.yuk || 260)) this.yara(t.h, t, t.e);
        }
        return t.t < t.uyari + 0.45;
      }
      if (t.tip === "halka") {
        t.r += t.hiz * dt; const u = Math.hypot(this.x - t.x, this.z - t.z);
        if (Math.abs(u - t.r) < 34 && this.y > -46 && !t.vurdu) t.vurdu = this.yara(t.h, t, t.e);
        return t.r < t.son;
      }
      if (t.tip === "havuz") { if (t.t % 0.5 < dt && yakin(t.x, t.z, t.r) && this.y > -20) this.yara(t.h, null, t.e ?? 6); return t.t < t.sure; }
      if (t.tip === "lazer") {
        const b = t.b; t.a += t.hiz * dt * (t.t > t.uyari ? 1 : 0); const kol = t.kol || 1; t.uclar = [];
        for (let i = 0; i < kol; i++) {
          const a = t.a + i * TAU / kol, d = [Math.sin(a), 0, Math.cos(a)], p = [b.x, t.y, b.z], L = Math.min(2600, this.yol_kes([p[0], t.y - 60, p[2]], d, 2600)[0]);
          t.uclar.push([p, v_top(p, d, L)]);
          if (t.t > t.uyari) { const fx = this.x - b.x, fz = this.z - b.z, il = fx * d[0] + fz * d[2], ya = Math.abs(fx * d[2] - fz * d[0]), ust = this.y - (178 - 82 * this.egik); if (il > 0 && il < L && ya < t.g + 18 && t.y + t.g > ust && t.y - t.g < this.y - 4) this.yara(t.h, b, t.e); }
        }
        return t.t < t.uyari + t.sure && b.can > 0;
      }
      return false;
    });
  }

  // ---------------- kasalar ve ganimet ----------------
  kasa_koy(x, z) { const k = { x, z, y: 0, can: 3, a: rast.uniform(0, 6) }; k.e = { x, z, hx: 40, hz: 40, h: 80, kasa: k }; k.a = 0; this.kasa.push(k); this.engel.push(k.e); }
  kasa_vur(k, n) {
    if (!this.kasa.includes(k)) return; k.can -= n; k.sars = 0.2; efekt_sesi("vur", this.o.ses * 0.6);
    for (let i = 0; i < 6; i++) this.moloz(k.x, -40, k.z, [150, 100, 60]);
    if (k.can > 0) return;
    cikar(this.kasa, k); cikar(this.engel, k.e); for (let i = 0; i < 14; i++) this.moloz(k.x, -40, k.z, [150, 100, 60]); this.duman(k.x, -40, k.z, [0.3, 0.24, 0.18], 5); efekt_sesi("patla", this.o.ses * 0.5);
    this.ganimet.push({ tur: rast.choice(["can", "can", "bomba", "enerji", "guc", "hiz", "yildiz"]), x: k.x, z: k.z, t: 0 });
  }
  kasa_guncelle(dt) {
    for (const k of this.kasa) k.sars = Math.max(0, (k.sars || 0) - dt);
    this.kasa_t = (this.kasa_t ?? 14) - dt; if (this.kasa_t < 0 && this.kasa.length < 5 && !this.bitti) { this.kasa_t = 12; for (let i = 0; i < 20; i++) { const x = rast.uniform(-900, 900), z = rast.uniform(-900, 900); if (Math.hypot(x - this.x, z - this.z) > 260 && !this.dolu(x, z, 90) && this.boslar.every(b => Math.hypot(b.x - x, b.z - z) > 260)) { this.kasa_koy(x, z); this.halka(x, z, 120, [1, 1, 1.4], 0.4); break; } } }
    this.ganimet = this.ganimet.filter(q => {
      q.t += dt; const u = Math.hypot(this.x - q.x, this.z - q.z); if (u < 230 && q.t > 0.35) { q.x += (this.x - q.x) * dt * 6; q.z += (this.z - q.z) * dt * 6; }
      if (u > 62 || q.t < 0.35 || this.y < -150 || this.can <= 0) return q.t < 16;
      const c = GANIMET[q.tur][1]; this.kafa(S3SOZ[q.tur], c); efekt_sesi("al", this.o.ses); this.patla(q.x, -60, q.z, r1(c).map(v => v * 2), 18, 320);
      if (q.tur === "can") this.can = Math.min(this.tavan, this.can + this.tavan * 0.28);
      else if (q.tur === "bomba") { this.patlama([this.x, -40, this.z], 520, 160 * YETENEK_CARPANI, [2.4, 1, 0.3]); this.mermi.length = 0; } else if (q.tur === "enerji") { this.bs.fill(0); this.guc_b = 0; this.odak = 1; } else if (q.tur === "yildiz") { const k = String(this.o.kostum); this.o.xp[k] = al(this.o.xp, k, 0) + 60; } else this.buff[q.tur] = 9;
      return false;
    });
  }

  // =================================================================
  //   RÜN BÜYÜSÜ: sağ tık basılı → zaman ağırlaşır, el havada çizer
  // =================================================================
  run_basla() { if (this.odak < 0.12) { efekt_sesi("bos", this.o.ses); return; } this.run = { dx: 0, dy: 0, kod: [], yol: [[0, 0]], t: 0, el: [0, 0], j: -1, kol: false }; efekt_sesi("at", this.o.ses * 0.6); }
  run_guncelle(dt) {
    const r = this.run; r.t += dt;
    const e = 46; let d = -1;
    if (Math.hypot(r.dx, r.dy) > e) d = Math.abs(r.dx) > Math.abs(r.dy) ? (r.dx > 0 ? 0 : 2) : r.dy > 0 ? 1 : 3;
    if (Kol.aktif) { const x = r.kx || 0, y = r.ky || 0, u = Math.hypot(x, y); if (u > 0.62) { const k = Math.abs(x) > Math.abs(y) ? (x > 0 ? 0 : 2) : y > 0 ? 1 : 3; if (k !== r.son_kol) { r.son_kol = k; d = k; } } else if (u < 0.35) r.son_kol = -1; }
    const son = r.kod.at(-1);
    if (d >= 0) { if (d !== son) this.run_ciz(d); r.dx = r.dy = 0; } else if (Math.hypot(r.dx, r.dy) > 4) { r.dx *= 1 - dt * 1.5; r.dy *= 1 - dt * 1.5; }
    const u = r.yol.at(-1), h = [u[0] + sinirla(r.dx, -e, e) / e * 0.6, u[1] + sinirla(r.dy, -e, e) / e * 0.6]; r.el = r.el.map((v, i) => v + (h[i] - v) * Math.min(1, dt * 22));
    if (this.odak <= 0 && r.t > 3.4) this.run_birak();
  }
  run_ciz(d) {
    const r = this.run; if (!r || r.j >= 0 || r.kod.at(-1) === d) return;
    r.kod.push(d); const u = r.yol.at(-1); r.yol.push([u[0] + OK_YON[d][0], u[1] + OK_YON[d][1]]); r.dx = r.dy = 0; efekt_sesi("run", this.o.ses * (0.5 + r.kod.length * 0.12)); Kol.titre(0.2, 0.05);
    const uy = this.o.kusam.map((j, i) => j < 0 ? 0 : RUN[j].slice(0, r.kod.length).every((v, q) => v === r.kod[q]) && RUN[j].length >= r.kod.length ? (RUN[j].length === r.kod.length ? 2 : 1) : 0), tam = uy.indexOf(2);
    if (tam >= 0) {
      if (this.bs[tam] > 0) { this.kafa("HENÜZ HAZIR DEĞİL", [255, 160, 140]); efekt_sesi("bos", this.o.ses); this.run_sil(); return; }
      r.j = tam; r.sure = r.t; r.kusur = r.t > (RUN[this.o.kusam[tam]].length > 3 ? 1.5 : 1.15); efekt_sesi("runtamam", this.o.ses); Kol.titre(0.5, 0.12);
    } else if (!uy.some(v => v)) { efekt_sesi("bos", this.o.ses); this.run_sil(); }
  }
  /** yanlış çizgi: silinir, baştan çizilir */
  run_sil() { const r = this.run; r.kod = []; r.yol = [[0, 0]]; r.bozuk = 0.3; r.dx = r.dy = 0; }
  run_birak() {
    const r = this.run; this.run = null; if (!r || r.j < 0) return;
    const i = r.j, j = this.o.kusam[i]; this.bs[i] = YET[j][2] * (i === 3 ? 1.6 : 1) * 0.8; this.at_t = 0; this.at_el = 2; this.salla = Math.max(this.salla, i === 3 ? 0.9 : 0.4); this.geri[0] += 0.03;
    const k = r.kusur ? 1 : 1.35; this.yazi = [r.kusur ? YET[j][0] : "KUSURSUZ!  " + YET[j][0], 1.2, YET[j][5]];
    if (i === 3) { this.o.say("ulti"); this.dur = 0.18; this.parla_ = 0.35; efekt_sesi("ulti", this.o.ses); Konus.de(YET[j][0] + "!", Konus.kahraman(this.o.kostum), 1); } else { efekt_sesi("at", this.o.ses); Konus.haykir(Konus.kahraman(this.o.kostum), "kisa", 0.7); }
    Kol.titre(0.8, 0.3); this.yet.push(new Buyu(this, j, k));
  }

  /** R: karakterin gücü */
  guc() {
    if (this.can <= 0) return;
    if (this.guc_b > 0 || this.bitti) return efekt_sesi("bos", this.o.ses);
    const i = this.o.kostum, G = GUC[i], k = GUC_CARPANI, h = this.nisan(), a = this.goz(), D = this.bakis(), c = this.isik.map(v => v * 1.6);
    this.guc_b = G[2]; this.at_t = 0; this.at_el = 2; this.yazi = [G[0], 1.3, acik(this.renk, 0.4)]; Konus.de(G[0] + "!", Konus.kahraman(i), 1);
    this.halka(this.x, this.z, 420, c, 0.6); this.patla(this.x, this.y - 60, this.z, c, 40, 700); this.salla = Math.max(this.salla, 0.4); efekt_sesi("ulti", this.o.ses * 0.7);
    const sil = () => { for (const m of this.mermi) this.patla(m.x, m.y, m.z, m.c, 3, 200); this.mermi.length = 0; this.tehlike = this.tehlike.filter(t => t.tip === "lazer" && t.b.n > 45); };
    const yay = (n, gen, hs, ek) => { for (let q = 0; q < n; q++) { const y = this.yon + (q - (n - 1) / 2) * gen, cp = Math.cos(this.egim); this.atis.push({ p: this.el_yeri(q % 2 ? 1 : -1), d: v_bir([Math.sin(y) * cp, D[1], Math.cos(y) * cp]), v: 1900, h: hs * k, r: 10, c, t: 2, buyu: true, ...ek }); } };
    if ([0, 19].includes(i)) this.can = Math.min(this.tavan, this.can + this.tavan * 0.4);
    if (i === 1) this.buff[1] = 5;
    if ([2, 19].includes(i)) sil();
    if ([3, 19].includes(i)) for (const b of this.boslar.slice()) this.vur(b, 250 * k);
    if (i === 4) for (const b of this.boslar) { b.sersem = b.big ? 2.2 : 4; b.saldiri = null; }
    if (i === 5) { const d = v_fark([h.x, 0, h.z], [this.x, 0, this.z]), u = Math.max(1, Math.hypot(d[0], d[2]) - 90); this.x += d[0] / (u + 90) * u; this.z += d[2] / (u + 90) * u; this.y = Math.min(this.y, -20); this.koru = 1.3; this.fov = 1; this.yakin(60, 320, 0.8); }
    if ([6, 7, 11, 12, 13, 15, 17].includes(i)) this.buff[i] = { 6: 6, 7: 6, 11: 6, 12: 6, 13: 5, 15: 8, 17: 4 }[i];
    if (i === 8) yay(24, 0.03, 14, {});
    if (i === 9) yay(12, 0.25, 26, { g: h.b || this.yakin_boss(), v: 1000 });
    if (i === 10) for (let n = 0; n < 26; n++) this.isler.push({ t: n * 0.05, f: () => { const n_ = this.nisan(), q = n_.b || n_, y_ = n_.b ? Math.max(70, n_.b.r + 45) : 130; this.atis.push({ p: [q.x + rast.uniform(-y_, y_), -this.A.h + 60, q.z + rast.uniform(-y_, y_)], d: [0, 1, 0], v: 2300, h: 22 * k, r: 26, c, t: 1, buyu: true, ad: "ok" }); } });
    if (i === 14) yay(36, TAU / 36, 20, { g: h.b, don: 3 });
    if (i === 16) this.atis.push({ p: this.el_yeri(), d: D, v: 900, h: 300 * k, r: 85, c, t: 3, del: true, buyu: true, ad: "kure", k: 8 });
    if (i === 18) this.mermi = this.mermi.filter(m => { const v = Math.hypot(m.x - h.x, m.z - h.z) > 420; if (!v) this.patla(m.x, m.y, m.z, c, 3, 160); return v; });
    if (i === 18) this.patlama([h.x, h.y, h.z], 380, 350 * k, [1.4, 0.6, 2.4]);
    if (i >= 20 && i < 23) { this.can = this.tavan; this.koru = 2.5; sil(); for (const b of this.boslar.slice()) this.vur(b, 300 * (i - 19) * k); }
    if (i === 23) { this.can = Math.min(this.tavan, this.can + this.tavan * 0.3); this.cagir(12); }
  }
  /** kurtarılan savaşçılar yan yana dövüşür */
  cagir(sure) { for (let q = 0; q < 3; q++) { const n = SAV3(this.o)[q]; this.arkadas.push({ g: kahraman_sprite(n, 100), n, x: this.x + (q - 1) * 170, y: 0, z: this.z, boy: 175, yon: this.yon, poz: 0, t: sure, b: 0.4 + q * 0.2, a: (q - 1) * 0.9 }); this.halka(this.x + (q - 1) * 170, this.z, 130, [0.6, 2, 1], 0.6); } }
  arkadaslar(dt) {
    this.arkadas = this.arkadas.filter(a => {
      a.t -= dt; const b = this.yakin_boss([a.x, 0, a.z]); if (!b) return a.t > 0;
      a.yon = Math.atan2(b.x - a.x, b.z - a.z); const y = this.yon + a.a, hx = this.x + Math.sin(y) * 260 - a.x, hz = this.z + Math.cos(y) * 260 - a.z, u = Math.hypot(hx, hz), k = Math.min(u, 520 * dt); if (u > 60) { a.x += hx / u * k; a.z += hz / u * k; } this.coz(a, 30, 170);
      a.poz = u > 80 ? 10 + this.t * 11 % 8 : a.b > 0.3 ? 4 : 0; a.b -= dt;
      if (a.b <= 0) { a.b = 0.42; const p = [a.x, -110, a.z], c = r1(acik(renk(KARAKTER[a.n][4]), 0.4)).map(v => v * 1.6); this.atis.push({ p, d: v_bir(v_fark([b.x, b.y - b.boy * 0.5, b.z], p)), v: 2200, h: 16, r: 10, c, t: 1.5, g: b, don: 3, buyu: true }); }
      if (a.t <= 0) this.duman(a.x, -90, a.z, [0.3, 0.6, 0.45], 8); return a.t > 0;
    });
  }

  // =================================================================
  //                          BOSS ZEKÂSI
  // =================================================================
  boss(b, dt) {
    b.parla = Math.max(0, b.parla - dt); b.koru = Math.max(0, (b.koru || 0) - dt); b.temas = Math.max(0, b.temas - dt); b.yakin_b = Math.max(0, b.yakin_b - dt); b.sal = Math.max(0, b.sal - dt); b.sakla = Math.max(0, b.sakla - dt);
    const dx = this.x - b.x, dz = this.z - b.z, u = Math.hypot(dx, dz) || 1, tempo = this.zorluk[3] * (1 + b.ofke * 0.17) * (b.lvl > 20 ? 1.08 : 1);
    if (b.sersem > 0) { b.sersem -= dt; b.poz = 0; b.vx *= Math.exp(-dt * 5); b.vz *= Math.exp(-dt * 5); if (b.sersem > 0.4 && Math.random() < dt * 14) this.parca(b.x + rast.uniform(-40, 40), b.y - b.boy - 10, b.z + rast.uniform(-40, 40), 0, -30, 0, 0.5, 14, [2, 1.8, 0.6], 4); this.boss_yer(b, dt); return; }
    let fark = Math.atan2(dx, dz) - b.yon; fark = Math.atan2(Math.sin(fark), Math.cos(fark)); if (!b.sabit) b.yon += fark * Math.min(1, dt * 7);
    // yürüyüş
    if (!b.kosu && !b.havada) {
      const uz = [360, 620, 860][b.tarz] * (b.ofke ? 0.85 : 1); b.yan_t -= dt * tempo; if (b.yan_t <= 0) { b.yan_t = rast.uniform(0.9, 2.3); b.yan = rast.choice([-1, 1, 1, -1, 0]); }
      const hiz = (b.big ? 330 : 300 + b.n % 5 * 26) * tempo * (b.sal > 0 ? 0.45 : 1) * (b.saldiri ? 0.6 : 1), il = u > uz + 90 ? 1 : u < uz - 110 ? -0.85 : 0;
      const tx = (dx / u * il + dz / u * b.yan * 0.8) * hiz, tz = (dz / u * il - dx / u * b.yan * 0.8) * hiz; b.vx += (tx - b.vx) * Math.min(1, dt * 5); b.vz += (tz - b.vz) * Math.min(1, dt * 5);
    }
    this.boss_yer(b, dt);
    const g = Math.hypot(b.vx, b.vz); b.adim += g * dt / 34; b.poz = b.havada ? 6 : b.sal > 0 ? (g > 90 && !b.ucan ? 20 + b.adim % 8 : 4) : g > 90 && !b.ucan ? 10 + b.adim % 8 : 0;
    // temas ve yakın vuruş
    if (u < b.r + 34 && b.temas <= 0 && Math.abs(this.y - b.y) < b.boy && !(b.sakla > 0)) { b.temas = 0.8; if (this.yara(7 + b.lvl * 0.12, b, b.B.e)) { this.vx += dx / u * 700; this.vz += dz / u * 700; } }
    if (u < b.r + 210 && b.yakin_b <= 0 && !b.saldiri && !b.sahte) { b.yakin_b = 2.4 / tempo; b.saldiri = SALDIRI3.yakin(this, b); b.bekle = 0; }
    // saldırı sırası
    b.bekle -= dt * tempo;
    if (b.bekle > 0) return;
    if (!b.saldiri) { const ad = b.liste[b.sira++ % b.liste.length]; if (b.sahte && !["nisan", "yelpaze"].includes(ad)) { b.bekle = 0.6; return; } b.saldiri = SALDIRI3[ad](this, b); b.sal = 0.5; }
    const q = b.saldiri?.next(); if (!q) return;
    if (q.done) { b.saldiri = null; b.kosu = b.sabit = false; b.bekle = rast.uniform(0.55, 1.05) * (b.big ? 0.8 : 1.12) * (b.ofke ? 0.7 : 1); } else b.bekle = q.value || 0.02;
  }
  boss_yer(b, dt) {
    b.x += b.vx * dt; b.z += b.vz * dt;
    if (b.havada) { b.y += b.vy * dt; b.vy += 2100 * dt; if (b.vy > 0 && b.y >= 0) { b.y = 0; b.havada = false; b.indi = true; } } else if (b.ucan) b.y += (b.hedefY + Math.sin(this.t * 1.7 + b.n) * 22 - b.y) * Math.min(1, dt * 3); else b.y += (0 - b.y) * Math.min(1, dt * 9);
    const x = b.x, z = b.z; if (!b.havada) { const q = { x: b.x, y: 0, z: b.z }; this.coz(q, b.r, b.boy, -1e4); b.x = q.x; b.z = q.z; if (Math.hypot(b.x - x, b.z - z) > 1) { b.yan_t -= dt * 4; for (const e of this.engel) if (e.kasa && Math.abs(e.x - b.x) < e.hx + b.r + 8 && Math.abs(e.z - b.z) < e.hz + b.r + 8) { this.kasa_vur(e.kasa, 3); break; } } }
    for (const q of this.boslar) if (q !== b) { const dx = b.x - q.x, dz = b.z - q.z, m = Math.hypot(dx, dz) || 1, R = b.r + q.r + 40; if (m < R) { b.x += dx / m * (R - m) * 0.3; b.z += dz / m * (R - m) * 0.3; } }
  }

  // ---------------- parçacıklar ----------------
  parca(x, y, z, vx, vy, vz, om, r, c, k = 0, gr = 0) { if (this.P.length < 700 * M.ayar.parca) this.P.push({ x, y, z, vx, vy, vz, om, t: om, r, c, k, gr, w: Math.random() }); }
  patla(x, y, z, c, n = 20, hiz = 400) { n = Math.ceil(n * M.ayar.parca); for (let i = 0; i < n; i++) { const a = rast.uniform(0, TAU), e = rast.uniform(-1, 1), q = Math.sqrt(1 - e * e), h = hiz * rast.uniform(0.25, 1); this.parca(x, y, z, Math.cos(a) * q * h, e * h - hiz * 0.2, Math.sin(a) * q * h, rast.uniform(0.25, 0.6), rast.uniform(5, 13), c, i % 3 ? 3 : 0, 900); } this.parilti([x, y, z], 40 + n * 3, c, 0.14); }
  duman(x, y, z, c, n = 6) { for (let i = 0; i < n * M.ayar.parca; i++) this.parca(x + rast.uniform(-50, 50), y + rast.uniform(-30, 30), z + rast.uniform(-50, 50), rast.uniform(-60, 60), rast.uniform(-110, -20), rast.uniform(-60, 60), rast.uniform(0.6, 1.3), rast.uniform(40, 90), c, 2); }
  toz(x, y, z, n) { for (let i = 0; i < n; i++) this.parca(x + rast.uniform(-40, 40), y - 8, z + rast.uniform(-40, 40), rast.uniform(-160, 160), -40, rast.uniform(-160, 160), 0.5, 34, [0.3, 0.28, 0.25], 2); }
  moloz(x, y, z, c) { const a = rast.uniform(0, TAU), h = rast.uniform(120, 420); if (this.P.length < 600) this.P.push({ x, y, z, vx: Math.cos(a) * h, vy: rast.uniform(-520, -160), vz: Math.sin(a) * h, om: 0.9, t: 0.9, r: rast.uniform(9, 22), c, k: 99, gr: 1500, w: Math.random() }); }
  halka(x, z, r, c, om = 0.5, y = -4) { this.R.push({ p: [x, y, z], r0: 12, r1: r, t: 0, om, c }); }
  parilti(p, r, c, om) { this.R.push({ p: p.slice(), r0: r, r1: r * 1.3, t: 0, om, c, isik: true }); }
  parcalar(dt) {
    this.P = this.P.filter(p => { p.t -= dt; p.vy += p.gr * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y > -4) { p.y = -4; p.vy *= -0.3; p.vx *= 0.6; p.vz *= 0.6; } return p.t > 0; });
    this.R = this.R.filter(r => (r.t += dt) < r.om); this.iz = this.iz.filter(r => (r.t -= dt) > 0); this.sayi = this.sayi.filter(s => (s.t += dt) < 0.9);
  }

  // =================================================================
  //                              ÇİZİM
  // =================================================================
  ciz(hud = true) {
    const o = this.o, S = S3, t = this.t, L = [];
    for (const b of [...this.boslar, ...this.yatan ? [this.yatan] : []]) {
      if (b.sakla > 0) continue;
      if (b.olum) { b.olum = Math.min(1, b.olum + 0.022); b.yat = yumusa(b.olum) * 1.5; b.y += (0 - b.y) * 0.12; b.poz = 0; }
      b.ek = b.parla > 0 ? [0.55, 0.5, 0.45] : b.ofke ? r1(b.renk).map(v => v * 0.07 * (1 + Math.sin(t * 9))) : null; b.alfa = b.sahte ? 0.72 : 1; b.ton = b.etki_don > 0 ? [0.5, 0.8, 1.4] : null; b.agiz = U3.konusan === b.g.ad ? U3.agiz : 0;
      L.push(S.aktor(b, o.durum === "sahis" ? 1 / 60 : 0));
    }
    for (const a of this.arkadas) { a.alfa = Math.min(0.85, a.t); a.ton = [0.7, 1.5, 1]; L.push(S.aktor(a, 1 / 60)); }
    for (const y of this.yet) y.model?.(L);
    for (const k of this.kasa) L.push(S.esya(`kasa${this.A.S.e}${Math.max(1, Math.min(3, k.can))}`, k.x + Math.sin(t * 60) * k.sars * 20, -40, k.z, 80, 0, 0, 0, { tas: false }));
    if (this.portal) L.push(S.parca("portal", 0, this.portal.z, 0, yumusa(this.portal.t * 1.4) + 0.001));
    const yk = m => (m.x - this.x) ** 2 + (m.z - this.z) ** 2; let say = 0;
    for (const m of this.mermi.length > 46 ? this.mermi.slice().sort((a, b) => yk(a) - yk(b)) : this.mermi) if (say++ < 46 && S.gorunur(m.x, m.y, m.z, 60)) L.push(S.esya(m.ad, m.x, m.y, m.z, m.k * m.r / 17, Math.atan2(m.v[0], m.v[2]), Math.asin(sinirla(-m.v[1] / (v_boy(m.v) || 1), -1, 1)), m.dn, { ton: m.c.map(v => 0.5 + v * 0.45), ek: m.c.map(v => v * 0.12), golgesiz: say > 14 }));
    for (const m of this.atis) if (m.ad) L.push(S.esya(m.ad, ...m.p, m.k || 2.4, Math.atan2(m.d[0], m.d[2]), Math.asin(sinirla(-m.d[1], -1, 1)), t * 9, { ton: m.c.map(v => 0.5 + v * 0.5), ek: m.c.map(v => v * 0.2) }));
    say = 0; for (const p of this.P) if (p.k === 99 && say++ < 26) L.push(S.esya("moloz", p.x, p.y, p.z, p.r, p.w * 6, t * 5 * p.w, t * 8, { ton: r1(p.c), golgesiz: true }));
    // ışıklar: büyüler, mermiler, eldeki element
    const I = S.isiklar = [], isk = (x, y, z, r, c) => { if (I.length < 9) I.push({ x, y, z, r, c, sabit: true }); };
    for (const y of this.yet) y.isik?.(isk);
    for (const r of this.R) if (r.isik) isk(...r.p, r.r1 * 4 + 200, r.c.map(v => v * (1 - r.t / r.om)));
    const g = this.goz(); if (this.at_t < 0.12) isk(...this.el_yeri(this.at_el === 2 ? 0 : this.at_el ? 1 : -1), 380, this.isik.map(v => v * (1 - this.at_t / 0.12)));
    if (this.run) isk(g[0] + this.bakis()[0] * 80, g[1], g[2] + this.bakis()[2] * 80, 420, (this.run.j >= 0 ? r1(YET[o.kusam[this.run.j]][5]) : this.isik).map(v => v * 0.9));
    for (const m of this.mermi.slice(0, 40).sort((a, b) => yk(a) - yk(b)).slice(0, 4)) isk(m.x, m.y, m.z, 260, m.c.map(v => v * 0.5));
    for (const h of this.tehlike) if (h.tip === "lazer" && h.uclar) isk(h.b.x, h.y - 40, h.b.z, 700, h.c.map(v => v * 0.8));
    if (this.portal) isk(0, -200, this.portal.z + 90, 800, [1.6, 1.3, 0.8]);
    S.basla(this.A, L, { karart: this.karart || 0 });
    this.fx();
    S.fx_bas();
    if (this.can > 0) this.eller(o.durum === "sahis");
    const gn = S.gunes(), sok = []; for (const r of this.R) if (!r.isik && r.r1 > 300 && sok.length < 4) { const q = S.ekrana(...r.p); if (q) sok.push([q[0] / W, q[1] / H, r.t / r.om * sinirla(400 / q[2] + 0.2, 0.1, 0.9), 0.05 * (1 - r.t / r.om)]); }
    this.parla_ = Math.max(0, (this.parla_ || 0) - 0.02); const kz = this.kizar, zr = this.etki.zehir > 0 ? 0.05 : 0;
    M.sahne_bitir(gn, undefined, 0, this.A.S.lav ? 0.5 : 0, sok, 0.0012 + kz * 0.012 + (this.kac > 0 ? 0.006 : 0) + (this.run ? 0.003 : 0), [kz * 0.32 + this.parla_, this.parla_ + zr, this.parla_ + (this.run ? 0.03 : 0)], null, 0.5 + (this.run ? 0.35 : 0) + kz * 0.6 + (this.can < this.tavan * 0.25 ? 0.3 : 0), this.run ? 0.72 : this.can <= 0 ? 0.2 : 1.12, this.kac > 0 ? 0.07 : this.portal?.cik ? this.portal.cik * 0.25 : 0, 0.9);
    if (hud) this.hud();
  }

  fx() {
    const S = S3, t = this.t, k = this.kam_;
    for (const h of this.tehlike) {
      const c = h.c;
      if (h.tip === "daire") {
        const p = Math.min(1, h.t / h.uyari); if (h.t < h.uyari) { S.yer(h.x, h.z, h.r, [2.2, 0.35, 0.2], 0.85, 6, p); if (h.dus) S.nokta(h.x, -900 * (1 - p) - 20, h.z, 60, c, 1); } else { const q = 1 - (h.t - h.uyari) / 0.45; S.serit([h.x, 0, h.z], [h.x, -520, h.z], h.r * 0.6 * q, c, q); S.nokta(h.x, -40, h.z, h.r * 1.3, c, q); }
      } else if (h.tip === "halka") { const q = 1 - h.r / h.son; S.yer(h.x, h.z, h.r / 0.86, c, 1.4 * q + 0.4, 1, 0.9, -8); S.yer(h.x, h.z, h.r / 0.86, c.map(v => v * 1.3), 1, 1, 1, -30); if (M.ayar.parca > 0.5) for (let i = 0; i < 28; i++) { const a = i * TAU / 28 + h.t; S.nokta(h.x + Math.cos(a) * h.r, -18, h.z + Math.sin(a) * h.r, 42, c, 0.7); } } else if (h.tip === "havuz") { const q = Math.min(1, h.t * 4, (h.sure - h.t) * 2); S.yer(h.x, h.z, h.r * q * 1.15, c, 0.75, 0, 0, -4); S.yer(h.x, h.z, h.r * q, c, 0.7, 7, 1, -5, t * 0.7); for (let i = 0; i < 4; i++) { const f = (t * 0.7 + i * 0.25) % 1; S.nokta(h.x + Math.cos(i * 2.4) * h.r * 0.6, -f * 90, h.z + Math.sin(i * 2.4) * h.r * 0.6, 12, c, 1 - f); } } else if (h.tip === "lazer" && h.uclar) for (const [a, b] of h.uclar) if (h.t < h.uyari) S.serit(a, b, 5, [2.2, 0.4, 0.3], 0.6 + 0.4 * Math.sin(t * 40)); else { S.serit(a, b, h.g * 3.4, c, 0.9); S.nokta(...b, 90, c, 1); S.nokta(...a, 110, c, 1); S.yer(b[0], b[2], 120, c, 0.6, 0); }
    }
    for (const m of this.mermi) { S.nokta(m.x, m.y, m.z, m.r * 2.8, m.c, 0.5); const u = v_boy(m.v) || 1; S.serit([m.x - m.v[0] / u * 110, m.y - m.v[1] / u * 110, m.z - m.v[2] / u * 110], [m.x, m.y, m.z], m.r * 1.3, m.c, 0.8, 3); }
    for (const m of this.atis) { const yk = Math.min(1, Math.hypot(m.p[0] - this.x, m.p[2] - this.z) / 420); S.nokta(...m.p, (m.r * 5 + 8) * yk, m.c, 1); S.serit(v_top(m.p, m.d, -Math.min(150, m.r * 16)), m.p, m.r * 1.7 * (0.25 + 0.75 * yk), m.c, 1, 3); }
    for (const i of this.iz) S.serit(i.a, i.b, i.g, i.c, i.t / i.om * 0.35, 9);
    for (const y of this.yet) y.ciz(S);
    for (const p of this.P) { if (p.k === 99) continue; const u0 = Math.hypot(p.x - this.x, p.z - this.z), q = p.t / p.om * Math.min(1, u0 / 260 + 0.05); if (p.k === 2) S.nokta(p.x, p.y, p.z, p.r * (1.6 - q * 0.6), p.c, q * 0.5, 2, p.w, p.w * 6); else if (p.k === 3) { const u = Math.hypot(p.vx, p.vy, p.vz) || 1, e = Math.min(70, u * 0.05); S.serit([p.x - p.vx / u * e, p.y - p.vy / u * e, p.z - p.vz / u * e], [p.x, p.y, p.z], p.r * 0.45, p.c, q, 3); } else S.nokta(p.x, p.y, p.z, p.r * (0.6 + q) * Math.min(1, u0 / 220 + 0.1), p.c, q, p.k); }
    for (const r of this.R) { const q = r.t / r.om, b = ara(r.r0, r.r1, 1 - (1 - q) ** 2); if (r.isik) S.nokta(...r.p, b, r.c, 1 - q); else if (r.yuz) S.nokta(...r.p, b, r.c, 1 - q, 1, q); else S.yer(r.p[0], r.p[2], b, r.c, (1 - q) * 1.3, 1, q, r.p[1]); }
    for (const q of this.ganimet) { const c = r1(GANIMET[q.tur][1]).map(v => v * 1.8), y = -62 + Math.sin(t * 3 + q.x) * 8; S.nokta(q.x, y, q.z, 60, c, 0.8); S.nokta(q.x, y, q.z, 22, [2, 2, 2], 1, 4, 0, t * 2); S.nokta(q.x, y, q.z, 36, c, 1, 8); S.yer(q.x, q.z, 60, c, 0.7, 1, 0.5); S.serit([q.x, 0, q.z], [q.x, -330, q.z], 13, c, 0.3); }
    if (this.portal) { const p = this.portal, q = yumusa(p.t * 1.4), c = r1(acik(this.kapi_renk(), 0.15)).map(v => v * 1.5); S.nokta(0, -165, p.z, 175 * q, c, 0.9, 7, 1, 0); S.nokta(0, -165, p.z + 4, 170 * q, c, 0.8); for (let i = 0; i < 14; i++) { const f = (t * 0.6 + i / 14) % 1, a = i * 2.4 + t; S.nokta(Math.cos(a) * 150 * (1 - f), -165 + Math.sin(a) * 150 * (1 - f), p.z + 130 * f - 60, 12, c, f); } S.serit([0, 0, p.z], [0, -1400, p.z], 90, c, 0.35 * q); }
    for (const b of this.boslar) { if (b.sakla > 0) continue; if (b.ofke) { const c = r1(b.renk).map(v => v * 1.4); S.yer(b.x, b.z, b.boy * 0.55, c, 0.55, 7, 1, -3, t); if (Math.random() < 0.4) this.parca(b.x + rast.uniform(-50, 50), b.y - rast.uniform(0, b.boy), b.z + rast.uniform(-50, 50), 0, -120, 0, 0.6, 16, c, 0); } if (b.yuk > 0) S.nokta(b.x + Math.sin(b.yon) * 60, b.y - b.boy * 0.62, b.z + Math.cos(b.yon) * 60, 120 * b.yuk, r1(b.renk).map(v => v * 2), b.yuk); if (b.ucan) S.yer(b.x, b.z, b.boy * 0.4, [0, 0, 0], 0.2, 0); }
    if (this.buff[15]) for (const s of [1, 2]) { const p = this.kardes_yeri(s); S.nokta(...p, 26, this.isik, 0.9, 4, 0, this.t * 2); S.nokta(...p, 12, [2, 2, 2], 1); }
    if (this.buff[1] || this.koru > 0.9 && !this.bitti) { const d = this.bakis(), g = this.goz(); S.nokta(g[0] + d[0] * 90, g[1] + d[1] * 90, g[2] + d[2] * 90, 110, this.isik.map(v => v * 0.8), 0.5, 8); }
    const e = this.A.S;                                        // havada uçuşanlar
    if (M.ayar.parca > 0.4) for (let i = 0; i < 46 * M.ayar.parca; i++) { const a = i * 137.5, h = 900, x = this.x + ((a * 7.3 + t * (e.ic ? 6 : 26) - this.x) % h + h) % h - h / 2, z = this.z + ((a * 3.1 - this.z) % h + h) % h - h / 2, yy = e.kar || e.e === 4 && !e.ic ? (t * 60 + a * 5) % 460 : 460 - (t * (e.lav ? 60 : 9) + a * 5) % 460; S.nokta(x + Math.sin(t + i) * 20, -460 + yy, z, e.kar ? 4 : 2.6, e.lav || e.no === 11 ? [2.4, 0.8, 0.2] : e.kar ? [0.9, 0.95, 1] : e.bosluk ? [1.4, 1, 2] : [0.5, 0.48, 0.42], 0.75); }
  }

  /** birinci şahıs eller: her hareketin kendi canlandırması */
  eller(canli) {
    const S = S3, o = this.o, t = this.t, a = this.adim * Math.PI, b = this.yurume, sx = Math.sin(a) * 2.6 * b, sy = Math.abs(Math.cos(a)) * 2.4 * b + this.inis * 9 + Math.sin(t * 1.8) * 0.5 - sinirla(this.vy * 0.004, -3, 4), L = [], K_ = this.o.kostum, kay = this.kac > 0 ? 6 : this.kay > 0 ? 4 : 0;
    const el = (s, tur, x, y, z, rx = 0, ry = 0, rz = 0) => L.push({ m: S.el_modeli(K_, tur), x: x * s + sx, y: y + sy + kay, z, rx, ry: ry * s, rz: rz * s, ayna: s < 0, ek: this.buff.guc || this.buff[6] ? [0.25, 0.08, 0] : null });
    const at = Math.min(1, this.at_t / 0.2), tep = this.at_t < 0.2 ? (1 - at) ** 2 : 0, c = this.isik.map(v => v * 1.5), parlak = [];
    const r = this.run, tk = this.tekme_t < 0.45 ? Math.sin(Math.min(1, this.tekme_t / 0.45) * Math.PI) : 0;
    if (r) {
      const ex = r.el[0] * 8.2, ey = r.el[1] * 7.2; el(1, "isaret", 6 + ex, 13 + ey, 46, 0.62, 0.12, 0.1); el(-1, "acik", 24, 20 + Math.sin(t * 3) * 1.2, 44, 0.55, 0.35, -0.9);
      if (r.j >= 0) parlak.push([-22, 6, 58, 15, r1(YET[o.kusam[r.j]][5]).map(v => v * 2)]);
    } else for (const s of [1, -1]) {
      const v = this.vur_t[s > 0 ? 1 : 0], yum = v < 0.3 ? Math.sin(Math.min(1, v / 0.3) * Math.PI) : 0, ben = this.at_el === 2 || (this.at_el ? 1 : -1) === s;
      if (yum) el(s, "yumruk", 21 - yum * 13, 20 - yum * 10, 46 + yum * 30, 0.75 - yum * 0.15, 0.3, -0.5 * yum);
      else if (this.at_t < 0.55 && this.at_el === 2) { const q = Math.sin(Math.min(1, this.at_t / 0.55) * Math.PI) ** 0.6; el(s, "acik", 21 - q * 9, 19 - q * 9, 42 + q * 22, 0.2 + q * 1.05, 0.1, -0.3); parlak.push([12 * s, 7, 74, 13 * q, c]); } else el(s, "acik", 20.5, 18.5 + (ben ? tep * 2 : 0), 45 - (ben ? tep * 9 : 0), 0.34 + (ben ? tep * 0.5 : 0) + Math.sin(t * 1.5 + s) * 0.03, 0.14, 0.42);
      if (ben && this.at_t < 0.14 && !yum) parlak.push([17 * s, 9, 70, 4.5 * (1 - this.at_t / 0.14) + 2, c]);
      else if (!yum) parlak.push([19.5 * s + sx, 11.5 + sy + kay, 62, 2.6 + Math.sin(t * 5 + s) * 0.5, c]);
    }
    if (tk > 0.02) L.push({ m: S.ayak_modeli(K_), x: 14 - tk * 9, y: 52 - tk * 40, z: 38 + tk * 42, rx: 0.35 - tk * 0.2, ry: 0.1 });
    S.eller_ciz(L, { x: r ? r.el[0] * 8 : 0, y: r ? r.el[1] * 7 : 4, z: 70, r: 130, c: (r && r.j >= 0 ? r1(YET[o.kusam[r.j]][5]) : this.isik).map(v => v * (r ? 0.3 : 0.1 + tep * 0.16)) }, 1 + this.kizar);
    S.el_efekti(q => {
      for (const [x, y, z, g, k] of parlak) { q.nokta(x, y, z, g * 2.2, k, 1); q.nokta(x, y, z, g, [2, 2, 2], 0.9); if (g > 9) q.nokta(x, y, z, g * 1.6, k, 1, 4, 0, t * 6); }
      if (r) {                                               // havadaki ışıklı çizgi
        const k = r.bozuk > 0 ? [2, 0.3, 0.2] : r.j >= 0 ? r1(YET[o.kusam[r.j]][5]).map(v => v * 2) : c, N = [...r.yol, r.j >= 0 ? r.yol.at(-1) : r.el].map(([x, y]) => [x * 8.2, y * 7.2 - 7, 76]); r.bozuk = Math.max(0, (r.bozuk || 0) - 0.016);
        for (let i = 1; i < N.length; i++) { q.serit(N[i - 1], N[i], 2.3, k, 0.85, 5, 4); q.nokta(...N[i - 1], 3.4, k, 1, 4); } q.nokta(...N.at(-1), 7, k, 1); q.nokta(...N.at(-1), 3, [2, 2, 2], 1);
        if (r.j >= 0) { const [x, y] = N[0]; q.nokta(0, -2, 90, 30 + Math.sin(t * 8), k, 0.55, 7, 1); }
      }
    });
  }
  kapi_renk() { return this.o.kapi_renk(); }

  // ---------------- gösterge ----------------
  hud() {
    const o = this.o, t = this.t, S = S3, dk = typeof Dokun !== "undefined" && Dokun.aktif, cy = dk ? -506 : 0;   // telefonda alt köşeler parmaklara kalır
    for (const s of this.sayi) { const q = S.ekrana(s.p[0], s.p[1] - s.t * 90, s.p[2]); if (q) { const p = Math.min(1, s.t * 9), b = (s.kafa ? 27 : 20) * (0.7 + 0.5 * p - 0.2 * p * p) * sinirla(700 / q[2], 0.7, 1.4); yaz(String(Math.max(1, Math.round(s.h))), q[0], q[1], s.t > 0.65 ? koyu(s.c, 0.3) : s.c, Math.trunc(b), undefined, true); } }
    // nişangâh
    if (!this.run) {
      const y = 5 + (this.ates_b > 0 ? 5 : 0) + this.yurume * 3, h = this.nisan_renk(), c = h ? [255, 90, 80] : [245, 245, 255];
      for (const [a, b] of OK_YON) Ciz.line(ekran, c, [500 + a * y, 300 + b * y], [500 + a * (y + 8), 300 + b * (y + 8)], 2); Ciz.circle(ekran, c, [500, 300], 1.6);
      if (this.imlec > 0) { const k = this.kafa_t > 0 ? [255, 110, 70] : BEYAZ, q = 9 + this.imlec * 40; for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) Ciz.line(ekran, k, [500 + a * q, 300 + b * q], [500 + a * (q + 9), 300 + b * (q + 9)], 2.5); }
    }
    for (const [a, k] of this.yonler) { const f = -(a - this.yon) - Math.PI / 2, x = 500 + Math.cos(f) * 130, y = 300 + Math.sin(f) * 130, n = [Math.cos(f), Math.sin(f)]; Ciz.polygon(ekran, [255, 50, 40, 220 * k], [[x + n[0] * 24, y + n[1] * 24], [x - n[1] * 34, y + n[0] * 34], [x + n[0] * 9, y + n[1] * 9], [x + n[1] * 34, y - n[0] * 34]]); }
    // boss çubuğu
    const B = this.boslar.filter(b => !b.sahte);
    if (B.length > 2) B.forEach((b, i) => { const x = (dk ? 292 : 206) + i % 3 * (dk ? 152 : 200), g = dk ? 140 : 188, y = 12 + Math.floor(i / 3) * 36, p = Math.max(0, b.can / b.maks); b.gc = b.gc == null ? 1 : b.gc + (p - b.gc) * 0.06; yaz(b.B.ad, x + g / 2, y + 6, acik(b.renk, 0.25), 13, undefined, true, g); panel([x, y + 15, g, 12], [10, 8, 20], 220, acik(b.renk, 0.1), 6); Ciz.rect(ekran, [255, 240, 200], [x + 2, y + 17, (g - 4) * b.gc, 8], 0, 4); Ciz.rect(ekran, b.ofke ? [255, 60, 50] : b.renk, [x + 2, y + 17, (g - 4) * p, 8], 0, 4); });
    else if (dk) B.forEach((b, i) => { const y = 12 + i * 42, p = Math.max(0, b.can / b.maks); b.gc = b.gc == null ? 1 : b.gc + (p - b.gc) * 0.06; yaz(b.B.ad, 505, y + 6, acik(b.renk, 0.25), 18, undefined, true, 400); panel([290, y + 18, 430, 15], [10, 8, 20], 220, acik(b.renk, 0.1), 8); Ciz.rect(ekran, [255, 240, 200], [293, y + 21, 424 * b.gc, 9], 0, 4); Ciz.rect(ekran, b.ofke ? [255, 60, 50] : b.renk, [293, y + 21, 424 * p, 9], 0, 4); });
    else B.forEach((b, i) => { const y = 16 + i * 46; b.gc = b.gc == null ? 1 : b.gc + (b.can / b.maks - b.gc) * 0.06; yaz(b.B.ad, 500, y + 6, acik(b.renk, 0.25), 20, undefined, true); panel([250, y + 20, 500, 16], [10, 8, 20], 220, acik(b.renk, 0.1), 8); Ciz.rect(ekran, [255, 240, 200], [253, y + 23, 494 * b.gc, 10], 0, 5); Ciz.rect(ekran, b.ofke ? [255, 60, 50] : b.renk, [253, y + 23, 494 * Math.max(0, b.can / b.maks), 10], 0, 5); for (const k of b.big ? [0.25, 0.5] : [0.5]) Ciz.line(ekran, BEYAZ, [253 + 494 * k, y + 22], [253 + 494 * k, y + 34], 2); });
    if (B.length === 1) { const b = B[0], q = S.ekrana(b.x, b.y - b.boy * 0.5, b.z); if (!q || q[0] < 0 || q[0] > W) { let f = Math.atan2(b.x - this.x, b.z - this.z) - this.yon; f = Math.atan2(Math.sin(f), Math.cos(f)); const x = f > 0 ? 40 : 960, k = f > 0 ? -1 : 1, p = Math.sin(t * 8) * 5; Ciz.polygon(ekran, b.renk, [[x + k * (18 + p), 300], [x - k * 8 + k * p, 282], [x + k * p, 300], [x - k * 8 + k * p, 318]]); } }
    // can, odak
    const cn = this.can / this.tavan, r = cn > 0.5 ? [70, 215, 110] : cn > 0.25 ? [240, 180, 50] : [240, 60, 60];
    panel([18, 536 + cy, 250, 50], [10, 8, 22], 200, acik(this.renk, 0.2), 14); Ciz.rect(ekran, [255, 230, 200], [30, 556 + cy, 226 * this.can_g, 16], 0, 7); Ciz.rect(ekran, r, [30, 556 + cy, 226 * cn, 16], 0, 7); yaz(`${Math.ceil(this.can)} / ${this.tavan}`, 143, 564 + cy, BEYAZ, 14, undefined, true); yaz(KARAKTER[o.kostum][0], 32, 538 + cy, acik(this.renk, 0.4), 13, false, true);
    Ciz.rect(ekran, [20, 26, 50], [30, 577 + cy, 226, 4], 0, 2); Ciz.rect(ekran, [110, 210, 255], [30, 577 + cy, 226 * this.odak, 4], 0, 2);
    const E = Object.entries({ [T_("YANIYOR")]: this.etki.yan, [T_("YAVAŞ")]: this.etki.yavas, [T_("DONDU")]: this.etki.don, [T_("ZEHİR")]: this.etki.zehir, [T_("2 KAT HASAR")]: this.buff.guc || this.buff[6], [T_("KALKAN")]: this.buff[1], ...Object.fromEntries([7, 11, 12, 13, 15, 17].map(i => [T_(GUC[i][0]), this.buff[i]])) }).filter(e => e[1] > 0); E.forEach(([m], i) => yaz(m, 30, dk ? 88 + i * 18 : 516 - i * 18, [255, 200, 140], 14, false, true));
    // yetenek yuvaları: rünleriyle
    for (let i = 0; i < 5; i++) {
      const j = i < 4 ? o.kusam[i] : -1, x = dk ? 752 + (i % 2) * 122 - (i > 3 ? 122 : 0) : 372 + i * 122, y = dk ? 66 + Math.floor(i / 2) * 63 - (i > 3 ? 126 : 0) : 530, k = i < 4 ? this.bs[i] : this.guc_b, tam = i < 4 ? (j >= 0 ? YET[j][2] * (i === 3 ? 1.6 : 1) * 0.8 : 1) : GUC[o.kostum][2], hz = k <= 0 && (i === 4 || j >= 0);
      panel([x, y, 116, 58], i === 3 ? [54, 14, 28] : [18, 14, 38], 205, hz ? i === 4 ? acik(this.renk, 0.2) : i === 3 ? [255, 120, 130] : [150, 130, 240] : [70, 64, 90], 10, 2);
      if (i < 4 && j < 0) { yaz("boş", x + 58, y + 29, GRI, 13); continue; }
      if (i < 4) ekran.blit(simge(j, 34), [x + 5, y + 5]); else ciz_orta(kahraman_sprite(o.kostum, 40, 0), x + 22, y + 24);
      yaz(i < 4 ? YET[j][0] : GUC[o.kostum][0], x + 78, y + 13, hz ? BEYAZ : GRI, 12, undefined, true, 70); if (i < 4) this.oklar(RUN[j], x + 78, y + 32, RUN[j].length > 3 ? 11 : 13, hz ? acik(YET[j][5], 0.35) : [120, 116, 140]); else yaz(Kumanda.ad3("guc"), x + 78, y + 32, ALTIN, 17, undefined, true);
      if (k > 0) { Ciz.rect(ekran, [40, 36, 60], [x + 8, y + 48, 100, 4], 0, 2); Ciz.rect(ekran, [170, 160, 230], [x + 8, y + 48, 100 * (1 - k / tam), 4], 0, 2); yaz(k.toFixed(0), x + 22, y + 24, BEYAZ, 19, undefined, true); }
    }
    if (this.run) this.run_hud();
    if (this.kombo > 4) yaz(`${this.kombo} ${T_("VURUŞ")}`, 905, 250, [255, 220, 120], 24, undefined, true);
    if (this.yazi) { const [m, s, c, b] = this.yazi; yaz(m, 500, b ? 200 : 168, c, b ? 84 : 26, undefined, b ? "baslik" : true); }
    if (this.soz) o.konusma_kutusu(this.soz[0], this.soz[2], T_(this.soz[1]), 390);
    if (this.portal && !this.portal.cik) { const q = S.ekrana(0, -330, this.portal.z); const p = Math.sin(t * 5) * 6; if (q && q[0] > 0 && q[0] < W) { yaz("KAPIDAN GEÇ", q[0], sinirla(q[1] + p, 90, 480), ALTIN, 22, undefined, true); } else yaz("Kapı arkanda: dön ve ilerle", 500, 250, ALTIN, 22, undefined, true); }
    else if (t < 14 && !this.bitti) { const A_ = e => Kumanda.ad3(e); const m = dk ? (DOKUN_DIL[o.dil] || DOKUN_DIL.en)[t < 7 ? 1 : 2] : t < 7 ? `${Kol.aktif && this.o.kol_s.ileri[0] === 22 ? T_("Sol çubuk") : A_("ileri") + A_("sol") + A_("geri") + A_("sag")}: ${T_("yürü")}  ·  ${A_("zipla")}: ${T_("zıpla")}  ·  ${A_("siyril")}: ${T_("sıyrıl")}  ·  ${A_("egil")}: ${T_("eğil")}  ·  ${A_("yumruk")}/${A_("tekme")}: ${T_("yumruk/tekme")}` : `${A_("run")}: ${T_(Kol.aktif ? "basılı tut, okları sağ çubukla ya da yön tuşlarıyla çiz, bırak: büyü atılır" : "basılı tut, okları fareyle çiz, bırak: büyü atılır")}  ·  ${A_("hedef")}: ${T_("Bossa dön")}`; const my = dk ? 130 : 486; panel([170, my, dk ? 570 : 660, 28], [8, 6, 18], 170); yaz(m, dk ? 455 : 500, my + 14, [235, 235, 250], 14, undefined, undefined, 640); }
    if (!window.TEST && !Kol.aktif && !this.kilitsiz && document.pointerLockElement !== tuval && !this.bitti) { panel([300, 340, 400, 40], [8, 6, 18], 220, ALTIN); yaz("Fareyi yakalamak için tıkla", 500, 360, ALTIN, 18, undefined, true); }
    if (this.portal?.cik) panel([0, 0, W, H], [255, 250, 235], Math.min(255, this.portal.cik * 255), undefined, 0);
    if (this.oldu_t) panel([0, 0, W, H], [30, 0, 0], Math.min(230, this.oldu_t * 240), undefined, 0);
  }
  nisan_renk() { const a = this.goz(), d = this.bakis(); return this.boslar.some(b => !(b.sakla > 0) && S3.isabet(b, a, d, 2600, 6)); }
  /** rünün okları */
  oklar(R, x, y, b, c, n = 0, c2 = null) { const g = b * 1.5; R.forEach((d, i) => { const X = x + (i - (R.length - 1) / 2) * g, [a, q] = OK_YON[d], k = b * 0.46; const rk = i < n ? c2 : c; Ciz.line(ekran, rk, [X - a * k, y - q * k], [X + a * k * 0.5, y + q * k * 0.5], Math.max(2, b * 0.16)); Ciz.polygon(ekran, rk, [[X + a * k * 1.15, y + q * k * 1.15], [X + q * k * 0.75 + a * k * 0.1, y + a * k * 0.75 + q * k * 0.1], [X - q * k * 0.75 + a * k * 0.1, y - a * k * 0.75 + q * k * 0.1]]); }); }
  run_hud() {
    const o = this.o, r = this.run;
    o.kusam.forEach((j, i) => {
      if (j < 0) return; const n = r.kod.length, uy = r.j >= 0 ? r.j === i : RUN[j].slice(0, n).every((v, q) => v === r.kod[q]), hz = this.bs[i] <= 0, x = i % 2 ? 640 : 120, y = i < 2 ? 150 : 330, c = YET[j][5];
      panel([x, y, 240, 84], uy && hz ? koyu(c, 0.72) : [16, 14, 26], uy ? 225 : 110, uy && hz ? acik(c, 0.2) : [70, 66, 90], 16, r.j === i ? 5 : 2); ekran.blit(simge(j, 48), [x + 12, y + 18]); yaz(YET[j][0], x + 150, y + 20, uy && hz ? BEYAZ : GRI, 17, undefined, true, 160);
      hz ? this.oklar(RUN[j], x + 150, y + 54, RUN[j].length > 3 ? 23 : 26, uy ? acik(c, 0.45) : [100, 96, 120], uy ? n : 0, [255, 255, 255]) : yaz(`${this.bs[i].toFixed(1)}`, x + 150, y + 54, [255, 150, 140], 20, undefined, true);
    });
    yaz(r.j >= 0 ? "BIRAK: AT!" : "Rünü çiz", 500, 455, r.j >= 0 ? ALTIN : [200, 225, 255], 24, undefined, true);
  }
}
const SAV3 = o => [1, 5, 13, 3].filter(n => n !== o.kostum).slice(0, 3);  // cadının kaçırdığı savaşçılar
const ana_tohum = n => 40 + n * 7;
const ucan3 = n => n === 46 ? false : ucan_mi(Math.min(45, n)) && n >= 15;

// =====================================================================
//   BOSS SALDIRILARI: her biri adım adım ilerleyen bir üreteç
// =====================================================================
const hedefe = (s, b, ongor = 0, y = 95) => { const p = [b.x + Math.sin(b.yon) * b.r, b.y - b.boy * 0.55, b.z + Math.cos(b.yon) * b.r]; return v_fark([s.x + s.vx * ongor, s.y - y * (1 - s.egik * 0.35), s.z + s.vz * ongor], p); };
const yatay = (b, a, e = 0) => [Math.sin(a), e, Math.cos(a)];
const SALDIRI3 = {
  *yukle(s, b, sure = 0.38) { b.sal = sure + 0.35; efekt_sesi("harf", s.o.ses); for (let i = 0; i < 8; i++) { b.yuk = (i + 1) / 8; yield sure / 8; } b.yuk = 0; },
  *yakin(s, b) { yield* this.yukle(s, b, 0.34); b.sal = 0.35; const u = Math.hypot(s.x - b.x, s.z - b.z); efekt_sesi("savur", s.o.ses); const p = [b.x + Math.sin(b.yon) * (b.r + 90), b.y - b.boy * 0.45, b.z + Math.cos(b.yon) * (b.r + 90)]; s.R.push({ p, r0: 40, r1: 190, t: 0, om: 0.25, c: r1(b.renk).map(v => v * 2), yuz: true }); if (u < b.r + 235) s.yara(13 + b.lvl * 0.25, b, b.B.e === 3 ? 3 : 2); yield 0.4; },
  *nisan(s, b) { yield* this.yukle(s, b); const n = 3 + (b.lvl > 8) + (b.lvl > 18) + b.ofke; for (let i = 0; i < n; i++) { b.sal = 0.3; const d = hedefe(s, b), u = v_boy(d); s.at(b, hedefe(s, b, u / 1500 * rast.uniform(0.6, 1)), 1420 + b.lvl * 16); efekt_sesi("atis", s.o.ses * 0.5); yield 0.15; } },
  *yelpaze(s, b) { yield* this.yukle(s, b, 0.45); const k = 1 + (b.lvl > 12) + b.ofke; for (let q = 0; q < k; q++) { const d = hedefe(s, b), a = Math.atan2(d[0], d[2]), n = 7 + (b.lvl > 10 ? 2 : 0) + (q % 2), e = d[1] / Math.hypot(d[0], d[2]); for (let i = 0; i < n; i++) s.at(b, yatay(b, a + (i - (n - 1) / 2) * 0.13, e), 1080 + b.lvl * 12); b.sal = 0.35; efekt_sesi("at", s.o.ses * 0.6); yield 0.42; } },
  *halka(s, b) { const n = 1 + (b.lvl > 9) + (b.lvl > 22) + (b.ofke > 0); for (let i = 0; i < n; i++) { yield* this.yukle(s, b, i ? 0.22 : 0.42); s.tehlike.push({ tip: "halka", x: b.x, z: b.z, r: 60, hiz: (820 + b.lvl * 9) * s.zorluk[3], son: 2100, t: 0, h: 11 + b.lvl * 0.2, c: r1(b.renk).map(v => v * 1.8), b, e: b.B.e }); s.patla(b.x, -10, b.z, r1(b.renk).map(v => v * 1.8), 26, 700); s.salla = Math.max(s.salla, 0.45); efekt_sesi("patla", s.o.ses * 0.8); yield 0.32; } },
  *yagmur(s, b) { yield* this.yukle(s, b, 0.3); const n = 9 + Math.trunc(b.lvl / 4) + b.ofke * 3; for (let i = 0; i < n; i++) { const p = i % 3 === 0, x = s.x + (p ? s.vx * 0.55 : rast.uniform(-430, 430)), z = s.z + (p ? s.vz * 0.55 : rast.uniform(-430, 430)); s.daire(b, x, z, 105 + b.lvl, 0.78 / s.zorluk[3], 12 + b.lvl * 0.22, { dus: true }); b.sal = 0.3; yield 0.13; } yield 0.5; },
  *lazer(s, b) { yield* this.yukle(s, b, 0.4); const y = rast.choice([1, 1, 0]) ? -34 : -128, d = Math.atan2(s.x - b.x, s.z - b.z), k = rast.choice([-1, 1]); s.yazi = [y > -60 ? "ZIPLA!" : "EĞİL!", 0.8, [255, 120, 90]]; s.tehlike.push({ tip: "lazer", b, a: d - k * 1.15, hiz: k * (1.5 + b.ofke * 0.25) * s.zorluk[3], y, g: 13, uyari: 0.6, sure: 1.7, t: 0, h: 14 + b.lvl * 0.25, c: r1(b.renk).map(v => v * 1.9), e: b.B.e }); b.kosu = true; b.vx = b.vz = 0; b.sal = 2; yield 2.3; b.kosu = false; },
  *pervane(s, b) { yield* this.yukle(s, b, 0.4); s.tehlike.push({ tip: "lazer", kol: b.ofke ? 4 : 3, b, a: 0, hiz: rast.choice([-1, 1]) * (0.75 + b.lvl * 0.008) * s.zorluk[3], y: -30, g: 12, uyari: 0.8, sure: 4.4, t: 0, h: 12 + b.lvl * 0.2, c: r1(b.renk).map(v => v * 1.8), e: b.B.e }); b.kosu = true; b.vx = b.vz = 0; for (let i = 0; i < 8; i++) { yield 0.62; b.sal = 0.3; if (i > 1) s.at(b, hedefe(s, b, 0.2), 1300); } b.kosu = false; },
  *guduml(s, b) { yield* this.yukle(s, b, 0.35); const n = 4 + (b.lvl > 14) + b.ofke * 2; for (let i = 0; i < n; i++) { const a = b.yon + (i - (n - 1) / 2) * 0.75; s.at(b, [Math.sin(a), -0.7, Math.cos(a)], 620 + b.lvl * 6, { g: 2.6, can: 24, r: 23, k: 2.6, t: 5.5, ad: "kure", h: 10 + b.lvl * 0.2 }); b.sal = 0.3; yield 0.12; } yield 0.5; },
  *sarmal(s, b) { yield* this.yukle(s, b, 0.3); const k = 3 + (b.ofke > 0), f = rast.choice([-1, 1]); b.kosu = true; b.vx = b.vz = 0; for (let i = 0; i < 26; i++) { for (let q = 0; q < k; q++) s.at(b, yatay(b, b.yon + q * TAU / k + i * 0.19 * f, (s.y - 90 - (b.y - b.boy * 0.55)) / 900), 860 + b.lvl * 9, { r: 15 }); b.sal = 0.2; yield 0.085; } b.kosu = false; },
  *sicra(s, b) { yield* this.yukle(s, b, 0.32); const n = 1 + (b.lvl > 12) + b.ofke; for (let i = 0; i < n; i++) { const x = s.x + s.vx * 0.35, z = s.z + s.vz * 0.35; s.daire(b, x, z, 190, 0.78, 17 + b.lvl * 0.25, { yuk: 60 }); b.havada = true; b.kosu = true; b.vy = -820; b.vx = (x - b.x) / 0.78; b.vz = (z - b.z) / 0.78; efekt_sesi("zipla", s.o.ses); yield 0.78 * s.zorluk[3] * (1 + b.ofke * 0.17) * (b.lvl > 20 ? 1.08 : 1); b.vx = b.vz = 0; s.tehlike.push({ tip: "halka", x: b.x, z: b.z, r: 100, hiz: 900, son: 900, t: 0, h: 9 + b.lvl * 0.15, c: r1(b.renk).map(v => v * 1.8), b, e: b.B.e }); s.salla = 0.6; yield 0.35; } b.kosu = false; },
  *sutun(s, b) { yield* this.yukle(s, b, 0.35); const K_ = 1 + (b.lvl > 10) * 2; const a0 = Math.atan2(s.x - b.x, s.z - b.z); for (let i = 1; i < 11; i++) { for (let q = 0; q < K_; q++) { const a = a0 + (q - (K_ - 1) / 2) * 0.36; s.daire(b, b.x + Math.sin(a) * i * 165, b.z + Math.cos(a) * i * 165, 88, 0.55 / s.zorluk[3], 13 + b.lvl * 0.2); } b.sal = 0.2; yield 0.075; } yield 0.5; },
  *duvar(s, b) { yield* this.yukle(s, b, 0.45); const n = 1 + (b.lvl > 16) + (b.ofke > 0); for (let q = 0; q < n; q++) { const a = Math.atan2(s.x - b.x, s.z - b.z), bos = rast.randint(3, 11), yk = [Math.cos(a), 0, -Math.sin(a)]; for (let i = 0; i < 15; i++) if (Math.abs(i - bos) > 1) for (const y of [-45, -125]) s.at(b, yatay(b, a), 820 + b.lvl * 8, { p: [b.x + yk[0] * (i - 7) * 88, y, b.z + yk[2] * (i - 7) * 88], r: 22, hayalet: true, t: 3 }); b.sal = 0.4; efekt_sesi("at", s.o.ses); yield 0.8; } },
  *hamle(s, b) { const n = 1 + (b.lvl > 7) + (b.ofke > 0); for (let i = 0; i < n; i++) { yield* this.yukle(s, b, i ? 0.24 : 0.42); const d = [s.x + s.vx * 0.15 - b.x, s.z + s.vz * 0.15 - b.z], u = Math.hypot(...d) || 1; b.kosu = true; b.sabit = true; b.vx = d[0] / u * 1750; b.vz = d[1] / u * 1750; efekt_sesi("kac", s.o.ses); for (let k = 0; k < 9; k++) { b.sal = 0.2; s.R.push({ p: [b.x, b.y - b.boy * 0.5, b.z], r0: 70, r1: 40, t: 0, om: 0.3, c: r1(b.renk), isik: true }); if (Math.hypot(s.x - b.x, s.z - b.z) < b.r + 75 && s.y > -150) { if (s.yara(16 + b.lvl * 0.25, b, 3)) break; } yield 0.045; } b.vx *= 0.1; b.vz *= 0.1; b.kosu = b.sabit = false; yield 0.2; } },
  *bomba(s, b) { yield* this.yukle(s, b, 0.3); const n = 4 + (b.lvl > 14) * 2 + b.ofke; for (let i = 0; i < n; i++) { const T = 0.95, x = s.x + s.vx * 0.5 + rast.uniform(-170, 170), z = s.z + s.vz * 0.5 + rast.uniform(-170, 170), y0 = b.y - b.boy * 0.6, g = 1500; s.mermi.push({ x: b.x, y: y0, z: b.z, v: [(x - b.x) / T, -y0 / T - g * T / 2, (z - b.z) / T], cek: g, r: 24, h: 13 + b.lvl * 0.22, c: r1(b.renk).map(v => v * 1.7), e: b.n === 46 ? 6 : b.B.e, ad: b.n === 46 ? "kure" : "bomba", t: 3, dn: 0, b, k: 2.8, pat: 175, havuz: b.n === 46 || b.B.e === 0 ? 130 : 0 }); s.tehlike.push({ tip: "daire", x, z, r: 170, uyari: T, t: 0, h: 0, c: r1(b.renk), b, e: 9, yuk: -1 }); b.sal = 0.25; efekt_sesi("at", s.o.ses * 0.5); yield 0.17; } yield 0.5; },
  *tirpan(s, b) { yield* this.yukle(s, b, 0.35); const n = 2 + (b.lvl > 12) + b.ofke; for (let i = 0; i < n; i++) { const a = Math.atan2(s.x - b.x, s.z - b.z) + (i - (n - 1) / 2) * 0.42; s.at(b, yatay(b, a, 0.06), 1250, { don: 0.75, r: 30, k: 3.4, ad: "hilal", t: 4, hayalet: true, h: 12 + b.lvl * 0.2 }); b.sal = 0.3; yield 0.1; } yield 0.7; },
  *isinlan(s, b) { const n = 1 + b.ofke; for (let i = 0; i < n; i++) { s.duman(b.x, b.y - 120, b.z, r1(b.renk).map(v => v * 0.3), 12); b.sakla = 0.35; efekt_sesi("kac", s.o.ses); const a = s.yon + rast.choice([Math.PI, 2, -2]), q = { x: s.x + Math.sin(a) * 430, y: 0, z: s.z + Math.cos(a) * 430 }; s.coz(q, b.r, b.boy, -1e4); yield 0.35; b.x = q.x; b.z = q.z; s.duman(b.x, b.y - 120, b.z, r1(b.renk).map(v => v * 0.3), 12); yield 0.22; for (let k = 0; k < 5; k++) { s.at(b, hedefe(s, b, 0.15), 1500 + b.lvl * 10); b.sal = 0.3; yield 0.09; } } },
  // ---- cadıya özel ----
  *kopya(s, b) { if (s.boslar.length > 1) return yield* this.guduml(s, b); s.duman(b.x, -120, b.z, [0.15, 0.5, 0.12], 26); efekt_sesi("kahkaha", s.o.ses); b.sakla = 0.5; yield 0.4; const L = [b]; for (let i = 0; i < 2 + b.ofke; i++) { const k = s.dusman(46, b.x, b.z, {}); k.sahte = true; k.maks = b.maks; k.can = b.can; k.B = b.B; k.bekle = 1; k.liste = ["nisan", "yelpaze"]; L.push(k); s.boslar.push(k); } const a0 = rast.uniform(0, TAU); rast.shuffle?.(L); L.forEach((q, i) => { const a = a0 + i * TAU / L.length; q.x = s.x + Math.sin(a) * 620; q.z = s.z + Math.cos(a) * 620; q.y = 0; s.coz(q, 50, 260, -1e4); s.duman(q.x, -120, q.z, [0.15, 0.5, 0.12], 12); }); yield 0.7; },
  *supurge(s, b) { yield* this.yukle(s, b, 0.4); b.ucan = true; b.hedefY = -300; b.kosu = true; const n = 22 + b.ofke * 8; let a = Math.atan2(b.x - s.x, b.z - s.z); efekt_sesi("kahkaha", s.o.ses); for (let i = 0; i < n; i++) { a += 0.17; const x = s.x + Math.sin(a) * 640, z = s.z + Math.cos(a) * 640, u = Math.hypot(x - b.x, z - b.z) || 1; b.vx = (x - b.x) / u * Math.min(1300, u * 6); b.vz = (z - b.z) / u * Math.min(1300, u * 6); if (i % 3 === 0) { s.at(b, hedefe(s, b, 0.25), 1350, { ad: "kristal" }); b.sal = 0.25; } if (i % 7 === 3) s.daire(b, s.x + s.vx * 0.5, s.z + s.vz * 0.5, 130, 0.7, 13); yield 0.14; } b.ucan = false; b.kosu = false; yield 0.4; },
  *kafatasi(s, b) { yield* this.yukle(s, b, 0.35); const n = 6 + b.ofke * 2; for (let i = 0; i < n; i++) { const a = i / n * TAU; s.at(b, yatay(b, a, -0.4), 560, { ad: "kurukafa", g: 2.9, can: 26, r: 25, k: 2.8, t: 6, h: 11 }); yield 0.09; } b.sal = 0.5; yield 0.4; },
  *zehir_duvar(s, b) { yield* this.yukle(s, b, 0.4); for (let q = 0; q < 2 + b.ofke; q++) { const a0 = rast.uniform(0, TAU); for (let i = 0; i < 14; i++) if (i % 7 > 1) s.daire(b, s.x + Math.sin(a0 + i * TAU / 14) * 300, s.z + Math.cos(a0 + i * TAU / 14) * 300, 90, 0.9, 13); s.daire(b, s.x, s.z, 150, 0.75, 14); b.sal = 0.4; efekt_sesi("at", s.o.ses); yield 0.75; } },
};
/** her bossun kendi sırası: elementin iki imza saldırısı + seviyeye göre açılanlar */
const IMZA3 = [["bomba", "sutun"], ["duvar", "guduml"], ["sicra", "halka"], ["tirpan", "hamle"], ["yagmur", "yelpaze"], ["isinlan", "lazer"]];
function SALDIRI_LISTE(n) {
  if (n === 46) return ["bomba", "kafatasi", "isinlan", "supurge", "nisan", "kopya", "zehir_duvar", "lazer"];
  if (n === 45) return ["nisan", "pervane", "duvar", "isinlan", "sarmal", "yagmur", "sicra", "guduml", "lazer", "sutun", "tirpan"];
  const r = new Rastgele(n * 53 + 11), k = n % 5, e = BOSLAR[n].e, [a, b] = IMZA3[e];
  if (n < 4) return [["nisan", a], ["nisan", a, "yelpaze"], ["yelpaze", b, "nisan"], ["hamle", a, "nisan", b]][n];
  const havuz = ["halka", "yelpaze", "yagmur", "guduml", "hamle", ...n > 9 ? ["lazer", "sicra", "sarmal"] : [], ...n > 14 ? ["duvar", "tirpan", "sutun"] : [], ...n > 19 ? ["pervane", "isinlan"] : []].filter(q => q !== a && q !== b);
  return k === 4 || n >= 30 ? ["nisan", a, ...r.sample(havuz, 3), b, ...r.sample(havuz, 2)] : [a, "nisan", ...r.sample(havuz, 1 + (n > 9)), b];
}

// =====================================================================
//   BÜYÜLER: 42 yeteneğin 1. şahıs hâli
// =====================================================================
class Buyu {
  constructor(s, j, k) {
    const [ad, h, , sinif, tur, c] = YET[j]; Object.assign(this, { s, j, tur, sinif, t: 0, n: 0, tk: 0, h: h * YETENEK_CARPANI * k, c: r1(acik(c, 0.08)).map(v => v * 1.9), ulti: j >= ULTI });
    this.hd = s.nisan(2200, 40); this.p = [this.hd.x, this.hd.y, this.hd.z]; this.bas = s.el_yeri(0); this.b = this.ulti ? 1.35 : 1;
    this.sure = { alan: 4.6, takip: 5, isin: 2.5, koni: 2.3, dalga: 1.6, vurus: 2.4, top: 3, ok: 2.2 }[sinif];
    s.halka(s.x, s.z, 170, this.c, 0.4); this["b_" + sinif]();
  }
  atis(p, d, ek) { this.s.atis.push({ p: p.slice(), d: v_bir(d), v: 2100, r: 18, c: this.c, t: 2.4, buyu: true, renk: YET[this.j][5], ...ek }); }
  is(t, f) { this.s.isler.push({ t, f }); }
  b_top() {
    const s = this.s; if (this.tur === "yumruk") { const p = this.p, hb = this.hd.b; if (hb) { p[0] = hb.x; p[2] = hb.z; } s.R.push({ p: [p[0], -4, p[2]], r0: 330, r1: 300, t: 0, om: 0.5, c: this.c }); this.atis([p[0], Math.max(-s.A.h + 40, (hb ? hb.y - hb.boy : p[1]) - 420), p[2]], [0, 1, 0], { ad: "cekic", k: 9, v: 1500, r: 90, h: this.h, pat: 360, sersem: 1.4, g: hb, don: 4 }); } else this.atis(this.bas, v_fark(this.p, this.bas), { ad: this.tur === "atom" ? "kure" : "alev", k: this.tur === "atom" ? 4.5 : 5, r: 34, v: 1700, h: this.h, pat: this.tur === "atom" ? 420 : 280, g: this.hd.b, don: 4 }); this.sure = 0.01;
  }
  b_ok() {
    const s = this.s, D = v_fark(this.p, this.bas), a = Math.atan2(D[0], D[2]), e = D[1] / Math.hypot(D[0], D[2]), y = q => [Math.sin(a + q), e, Math.cos(a + q)], h = this.h;
    if (this.tur === "buz") for (const q of [-0.05, 0, 0.05]) this.atis(this.bas, y(q), { ad: "mizrak", k: 4.2, h: h / 2.4, del: true, r: 24, sersem: 0.5 });
    else if (this.tur === "kilic") for (let i = 0; i < 3; i++) this.is(i * 0.16, () => { const p = s.el_yeri(i % 2 ? 1 : -1), g = s.nisan(); this.atis(p, v_fark([g.x, g.y, g.z], p), { ad: "hilal", k: 7, h: h / 2.7, r: 46, del: true }); efekt_sesi("savur", s.o.ses); });
    else if (this.tur === "ay") this.atis(this.bas, D, { ad: "hilal", k: 15, h: h * 1.05, r: 120, del: true, v: 1300 });
    else if (this.tur === "hayalet") for (let i = 0; i < 8; i++) this.is(i * 0.05, () => this.atis(s.el_yeri(i % 2 ? 1 : -1), y((i - 3.5) * 0.22), { ad: "hancer", k: 3, h: h / 7, g: this.hd.b || s.yakin_boss(), v: 1200, don: 5 }));
    else if (this.tur === "klon") for (let k = -1; k < 2; k++) for (let i = 0; i < 8; i++) this.is(i * 0.17, () => { const p = v_top(s.goz(), [Math.cos(s.yon), 0, -Math.sin(s.yon)], k * 150), g = s.nisan(); s.parilti(p, 22, this.c, 0.12); this.atis(p, v_fark([g.x, g.y, g.z], p), { ad: "hancer", k: 3.4, h: h / 20 }); });
    else for (let i = 0; i < 22; i++) this.is(i * 0.055, () => { const g = s.nisan(), p = s.el_yeri(i % 2 ? 1 : -1); this.atis(p, v_top(v_fark([g.x, g.y, g.z], p), [rast.uniform(-40, 40), rast.uniform(-30, 30), rast.uniform(-40, 40)]), { ad: "kristal", k: 2.6, h: h / 18 }); if (i % 3 === 0) efekt_sesi("atis", s.o.ses * 0.5); });
    this.sure = 0.01;
  }
  b_vurus() {
    const A = { yildirim: [6, 170], meteor: [9, 210], kristal: [2, 330], halka: [3, 400], nova: [1, 430, 0.7], civi: [8, 170], buyuk: [1, 560, 0.7], kanay: [1, 520, 0.9], ruh: [9, 230], volkan: [7, 260], supernova: [1, 640, 0.8] }[this.tur] || [3, 260], [n, r, g] = A; this.r = r; this.n = n;
    if (this.tur === "kristal") this.s.buff[1] = Math.max(this.s.buff[1] || 0, 3);
    this.sure = (g || n * 0.17) + 0.5; this.gec = g || 0;
    for (let i = 0; i < n; i++) this.is((g || 0.1) + i * 0.17, () => { const y = n > 3 ? r * 0.7 : 0, q = !g ? this.s.nisan(2200, 40) : { x: this.p[0], z: this.p[2], y: this.p[1] }, p = [q.x + rast.uniform(-y, y), Math.min(-20, q.y), q.z + rast.uniform(-y, y)]; this.dus(p); this.s.patlama(p, r, this.h / n * 1.25, this.c); });
  }
  dus(p) { this.s.R.push({ p: p.slice(), t: 0, om: 0.3, sutun: true, c: this.c, r0: 1, r1: 40 }); (this.L ??= []).push([p, 0.3]); if (["yildirim", "halka"].includes(this.tur)) efekt_sesi("vur", this.s.o.ses); }
  b_alan() { this.r = this.ulti ? 400 : 290; if (["saat", "son", "yokluk"].includes(this.tur)) this.s.dondur = 3; }
  b_takip() { this.r = this.ulti ? 230 : 180; this.p[1] = 0; this.sure = 5; }
  b_isin() { this.sure = this.tur === "omega" ? 3.6 : 2.6; }
  b_koni() { this.sure = 2.4; }
  b_dalga() { const D = v_fark(this.p, [this.s.x, 0, this.s.z]); this.d = Math.hypot(D[0], D[2]) > 5 ? v_bir([D[0], 0, D[2]]) : [Math.sin(this.s.yon), 0, Math.cos(this.s.yon)]; this.x0 = [this.s.x, 0, this.s.z]; this.vurdu = new Set(); this.sure = 1.4; }
  /** büyünün yeri nişangâha doğru kayar; hedef boss ise onun ayağına */
  izle(hiz) { const h = this.s.nisan(2200, 40), q = h.b || h, d = [q.x - this.p[0], q.z - this.p[2]], m = Math.hypot(...d) || 1, k = Math.min(m, hiz * this.dt); this.p[0] += d[0] / m * k; this.p[2] += d[1] / m * k; }
  /** yakındaki bosslara aralıklı hasar */
  isle(f, h, ara_, ek) { if ((this.tk -= this.dt) > 0) return; this.tk = ara_; for (const b of this.s.boslar.slice()) if (!(b.sakla > 0) && f(b)) { this.s.vur(b, h, null, false, YET[this.j][5]); ek?.(b); } }
  guncelle(dt) {
    this.dt = dt; this.t += dt; const s = this.s, u = this.t / this.sure, p = this.p; if (this.L) this.L = this.L.filter(q => (q[1] -= dt) > 0);
    if (this.t >= this.sure) { if (this.sinif === "alan") s.patlama([p[0], -60, p[2]], this.r, this.h * 0.3, this.c); return false; }
    if (this.sinif === "vurus" && this.t < this.gec - 0.12) this.izle(520);   // toplanırken nişangâhı izler
    if (this.sinif === "alan") {
      const muh = ["muhur", "son", "bulut"].includes(this.tur); this.izle(muh ? 380 : 230);
      s.mermi = s.mermi.filter(m => { const v = Math.hypot(m.x - p[0], m.z - p[2]) > this.r; if (!v) s.patla(m.x, m.y, m.z, this.c, 3, 160); return v; });
      const cek = ["delik", "girdap", "yokluk", "muhur"].includes(this.tur);
      for (const b of s.boslar) { const dx = p[0] - b.x, dz = p[2] - b.z, m = Math.hypot(dx, dz); if (m < this.r * 1.9 && m > 30 && cek) { b.x += dx / m * 170 * dt; b.z += dz / m * 170 * dt; } }
      this.isle(b => Math.hypot(b.x - p[0], b.z - p[2]) < this.r + b.r, this.h * 0.9 / (this.sure / 0.25), 0.25, b => { if (this.tur === "kafes") b.sersem = Math.max(b.sersem, 0.3); });
    } else if (this.sinif === "takip") {
      const h = s.nisan(2200, 40), d = [h.x - p[0], h.z - p[2]], m = Math.hypot(...d) || 1, k = Math.min(m, 900 * dt); p[0] += d[0] / m * k; p[2] += d[1] / m * k; p[1] += (Math.min(-10, h.b ? -20 : 0) - p[1]) * dt * 4;
      this.isle(b => Math.hypot(b.x - p[0], b.z - p[2]) < this.r + b.r, this.h * 1.25 / (this.sure / 0.2), 0.2);
      if (Math.random() < 0.7) { const a = rast.uniform(0, TAU); s.parca(p[0] + Math.cos(a) * this.r * 0.7, -rast.uniform(0, 260), p[2] + Math.sin(a) * this.r * 0.7, -Math.sin(a) * 420, -190, Math.cos(a) * 420, 0.5, 14, this.c, 0); }
    } else if (this.sinif === "isin") {
      const a = s.el_yeri(0), h = s.nisan(2600, 46); this.bas = a; this.uc = [h.x, h.y, h.z]; s.salla = Math.max(s.salla, 0.22); s.at_t = 0.12; s.at_el = 2; const D = s.bakis();
      this.isle(b => !!S3.isabet(b, s.goz(), D, 3000, this.ulti ? 90 : 55), this.h * 1.15 / (this.sure / 0.1), 0.1); if (Math.random() < 0.8) s.patla(...this.uc, this.c, 4, 360); if (this.t % 0.2 < dt) efekt_sesi("atis", s.o.ses * 0.5);
    } else if (this.sinif === "koni") {
      const a = s.goz(), D = s.bakis(); s.at_t = 0.12; s.at_el = 2; for (let i = 0; i < 4; i++) { const d = v_top(D, [rast.uniform(-0.2, 0.2), rast.uniform(-0.16, 0.16), rast.uniform(-0.2, 0.2)]), v = 1250 * rast.uniform(0.7, 1); s.parca(...s.el_yeri(0), d[0] * v, d[1] * v, d[2] * v, 0.65, rast.uniform(34, 70), i ? this.c : [2.2, 1.9, 1.3], 0); }
      s.mermi = s.mermi.filter(m => { const v = v_fark([m.x, m.y, m.z], a), l = v_boy(v); return l > 700 || v_ic(v, D) / l < 0.9; }); this.isle(b => { const v = v_fark([b.x, b.y - b.boy * 0.5, b.z], a), l = v_boy(v); return l < 860 && v_ic(v, D) / l > 0.86; }, this.h * 1.1 / (this.sure / 0.12), 0.12);
    } else if (this.sinif === "dalga") {
      const uz = this.t / this.sure * 2100, q = v_top(this.x0, this.d, uz); this.q = q; s.salla = Math.max(s.salla, 0.3);
      for (const b of s.boslar.slice()) if (!this.vurdu.has(b)) { const dx = b.x - this.x0[0], dz = b.z - this.x0[2], il = dx * this.d[0] + dz * this.d[2], ya = Math.abs(dx * this.d[2] - dz * this.d[0]); if (il < uz && il > uz - 260 && ya < 170 * this.b + b.r) { this.vurdu.add(b); s.vur(b, this.h, null, false, YET[this.j][5]); b.sersem = Math.max(b.sersem, b.big ? 0.7 : 1.3); s.patla(b.x, b.y - 100, b.z, this.c, 40, 700); } }
      if ((this.tk -= dt) <= 0) { this.tk = 0.045; (this.D ??= []).push([q[0] + rast.uniform(-60, 60), q[2] + rast.uniform(-60, 60), this.t]); s.patla(q[0], -10, q[2], this.c, 7, 420); efekt_sesi("vur", s.o.ses * 0.4); }
    }
  }
  model(L) {
    const S = S3, t = this.s.t, p = this.p, ton = this.c.map(v => 0.4 + v * 0.5), ek = this.c.map(v => v * 0.2);
    if (this.D && this.tur !== "kesik") for (const [x, z, t0] of this.D) { const q = Math.min(1, (this.t - t0) * 7) * Math.min(1, (this.sure - this.t) * 5); if (q > 0.02) L.push(S.esya(this.tur === "deprem" ? "diken" : "kristal", x, 0, z, this.tur === "deprem" ? 17 * q : 6 * q, 0, this.tur === "deprem" ? 0 : 1.4, 0, { ton, ek: this.tur === "deprem" ? null : ek })); }
    if (this.sinif === "takip" && this.tur === "anka") for (let i = 0; i < 3; i++) { const a = t * 3 + i * 2.1; L.push(S.esya("karga", p[0] + Math.cos(a) * 110, -170 + Math.sin(t * 5 + i) * 30, p[2] + Math.sin(a) * 110, 7, -a, 0.1, 0, { ton: [2.4, 1, 0.3], ek: [0.7, 0.2, 0] })); }
    if (this.sinif === "alan" && ["girdap", "muhur", "kafes"].includes(this.tur)) for (let i = 0; i < 8; i++) { const a = t * 1.6 + i * TAU / 8; L.push(S.esya(this.tur === "kafes" ? "simsek" : "kristal", p[0] + Math.cos(a) * this.r * 0.8, -110 - Math.sin(t * 3 + i) * 40, p[2] + Math.sin(a) * this.r * 0.8, 4, a, 0.4, t * 3, { ton, ek })); }
    if (this.sinif === "vurus" && this.tur === "kanay") { const q = Math.min(1, this.t / 0.9); L.push(S.esya("kure", p[0], -this.s.A.h * (1 - q * q) - 40, p[2], 17, 0, 0, 0, { ton: [1.6, 0.12, 0.16], ek: [0.5, 0, 0.02] })); }
    if (this.L && ["meteor", "volkan"].includes(this.tur)) for (const [q, k] of this.L) L.push(S.esya("kaya", q[0], q[1] - k * 1500, q[2], 6, 0, 0, t * 5, { ton: [1.4, 0.6, 0.3], ek: [0.5, 0.12, 0] }));
  }
  isik(f) { const p = this.sinif === "dalga" ? this.q : this.sinif === "isin" ? this.uc : this.sinif === "koni" ? this.s.el_yeri(0) : this.p; if (p) f(p[0], Math.min(-90, p[1] - 90), p[2], this.ulti ? 1000 : 700, this.c.map(v => v * 0.7)); }
  ciz(S) {
    const t = this.s.t, c = this.c, p = this.p, k = Math.min(1, this.t * 5, (this.sure - this.t) * 4), r = this.r;
    if (this.sinif === "alan") {
      S.yer(p[0], p[2], r * k, c, 1, 7, 1, -4, t * (this.tur === "delik" ? 2 : 0.6)); S.yer(p[0], p[2], r * 1.15 * k, c, 0.55, 0, 0, -3);
      if (["delik", "yokluk", "girdap"].includes(this.tur)) { S.nokta(p[0], -150, p[2], r * 0.42 * k, [0, 0, 0], 1.6, 2, 0.4, t); for (let i = 0; i < 26; i++) { const f = 1 - (t * 0.8 + i / 26) % 1, a = i * 2.4 + t * 5 * (1.3 - f); S.nokta(p[0] + Math.cos(a) * r * f, -150 + Math.sin(i * 3) * 60 * f, p[2] + Math.sin(a) * r * f, 16, c, 1.1 - f); } S.nokta(p[0], -150, p[2], r * 0.6 * k, c, 1, 1, 0.3); } else if (this.tur === "bulut") for (let i = 0; i < 14; i++) { const a = i * 2.4 + t * 0.5; S.nokta(p[0] + Math.cos(a) * r * (0.3 + i % 4 * 0.18), -60 - i % 5 * 30, p[2] + Math.sin(a) * r * (0.3 + i % 4 * 0.18), 110, c.map(v => v * 0.35), 0.5 * k, 2, i * 0.17, a); } else { for (const y of [-90, -190, -300]) S.yer(p[0], p[2], r * k * (1 - (-y) / 900), c, 0.6, 7, 1, y, -t * (1 + -y / 200)); for (let i = 0; i < 9; i++) { const a = i * TAU / 9 + t * 0.4; S.serit([p[0] + Math.cos(a) * r * 0.92, 0, p[2] + Math.sin(a) * r * 0.92], [p[0] + Math.cos(a) * r * 0.92, -330 * k, p[2] + Math.sin(a) * r * 0.92], 11, c, 0.6 * k); } if (this.tur === "kafes") for (let i = 0; i < 3; i++) { const a = rast.uniform(0, TAU); S.simsek([p[0] + Math.cos(a) * r, -rast.uniform(0, 300), p[2] + Math.sin(a) * r], [p[0], -120, p[2]], 5, c); } }
    } else if (this.sinif === "takip") {
      if (this.tur === "sutun" || this.tur === "aurora") { S.serit([p[0], 20, p[2]], [p[0], -1500, p[2]], r * 0.8 * k, c, 1); S.serit([p[0], 20, p[2]], [p[0], -1500, p[2]], r * 0.3 * k, [2.2, 2.2, 2], 1); S.yer(p[0], p[2], r * k, c, 1, 7, 1, -4, t); } else for (let i = 0; i < 24; i++) { const f = i / 24, a = t * 9 + f * 14, q = (30 + f * r * 0.85) * k; S.nokta(p[0] + Math.cos(a) * q + Math.sin(t * 2 + f * 4) * 20, -f * 380, p[2] + Math.sin(a) * q, 46 + f * 30, c, 0.42); } S.yer(p[0], p[2], r, c, 0.6, 1, 0.4);
    } else if (this.sinif === "isin" && this.uc) { const g = (this.ulti ? 70 : 42) * k * (1 + 0.1 * Math.sin(t * 40)), a = v_top(this.bas, this.s.bakis(), 30); S.serit(a, this.uc, g * 1.9, c, 0.8); S.serit(a, this.uc, g * 0.7, [2.4, 2.4, 2.4], 1); S.nokta(...this.uc, g * 4, c, 1); S.nokta(...this.uc, g * 2.4, [2, 2, 2], 1, 4, 0, t * 9); for (let i = 0; i < 2; i++) S.simsek(a, this.uc, 3, c, 0.7, 34, 9); } else if (this.sinif === "dalga" && this.q) {
      const q = this.q, y = [this.d[2], 0, -this.d[0]], g = 210 * this.b; if (this.tur === "kesik" || this.tur === "kirbac") { S.serit(v_top(q, [0, 1, 0], 10), v_top(q, [0, -1, 0], this.tur === "kesik" ? 760 : 300), 60, c, 1, 9); S.serit([this.x0[0], -6, this.x0[2]], q, 26, c, 0.9); } S.serit(v_top([q[0], -40, q[2]], y, g), v_top([q[0], -40, q[2]], y, -g), 85, c, 0.8, 9); if (["zincir", "kader"].includes(this.tur)) S.simsek([this.x0[0], -100, this.x0[2]], [q[0], -90, q[2]], 7, c); S.nokta(q[0], -50, q[2], 210, c, 0.7);
    } else if (this.sinif === "vurus") { if (this.gec && this.t < this.gec) { const f = this.t / this.gec; S.nokta(p[0], Math.min(-120, p[1]), p[2], r * 0.9 * (1.1 - f), c, f, 1, f); S.nokta(p[0], Math.min(-120, p[1]), p[2], 60 + f * 150, c, f); S.yer(p[0], p[2], r, c, 0.8, 7, 1, -4, t * 3); } for (const [q, u] of this.L || []) if (["yildirim", "civi", "halka"].includes(this.tur)) S.simsek([q[0] + 60, -this.s.A.h - 200, q[2]], q, 12 * u / 0.3, c, 1, 50, 9); else S.serit([q[0], -900, q[2]], q, 70 * u / 0.3, c, u / 0.3); }
  }
}
SESLER.adim = [0.06, 120, 60, 0.7, 1500];

// =====================================================================
//   HİKÂYE AKIŞI: görünüş seçimi, kilit, bölümler
// =====================================================================
Object.assign(Menuler.prototype, {
  hikaye_onar() {
    const h = this.hikaye, s = (v, a, b, d) => Number.isInteger(v) && v >= a && v <= b ? v : d;
    this.hikaye = { acik: h.acik === true, gorus: s(h.gorus, 0, 1, 0), zorluk: s(h.zorluk, 0, 2, 1), bolum: s(h.bolum, 1, 30, 1), cadi: s(h.cadi, 0, 3, 0) };
    if (!(this.dil in DILLER)) this.dil = "tr"; this.hassas = sinirla(this.hassas, 20, 300); this.kol_hiz = sinirla(Number(this.kol_hiz) || 100, 30, 250); this.kol_yardim = !!this.kol_yardim; this.kol_ters = !!this.kol_ters; this.harita = this.harita || 0;
  },
  hikayede() { return this.hikaye.acik && (this.mod === "hikaye" || this.mod === "kayra"); },
  sahis_mi() { return this.hikayede() && this.hikaye.gorus === 1; },
  hikaye_bitti() { this.hikaye = { acik: false, gorus: 0, zorluk: 1, bolum: 1, cadi: 0 }; this.ara_gorulen = null; },
  gorus_sec(g) { this.gorus_ = g; this.git("zorluk"); },
  /** seçim yapıldı: bu hikâye bitene kadar ikisi de değişmez */
  hikaye_ac(z) {
    const g = this.gorus_ || 0, ilk = !al(this.stat, "hikaye", 0) && this.ilerleme < 30 && !g;
    this.say("hikaye"); this.hikaye = { acik: true, gorus: g, zorluk: z, bolum: ilk ? this.ilerleme : 1, cadi: 0 };
    this.bolum = this.hikaye.bolum; this.savas_akisi = true; this.sakla(); this.git(this.hikaye.bolum > 1 ? "bolumler" : "kostum");
  },
  gorus_ciz() {
    this.baslik_yaz("BAKIŞ AÇISI", 60);
    yaz("Seçtiğin bakış açısı ve zorluk, hikâye bitene kadar değişmez.", 500, 108, [255, 220, 150], 17);
    const L = [["3. ŞAHIS", "Yandan görünüş: platformlar, kombolar ve taklalar", [82, 56, 170]], ["1. ŞAHIS", "Kendi gözlerinden: rün büyüleri, eller ve cadının sırrı", [176, 84, 30]]];
    L.forEach(([ad, alt, rk], i) => { const x = 60 + i * 450; this.buton("", x, 140, 430, 380, () => this.gorus_sec(i), rk); yaz(ad, x + 215, 172, ALTIN, 32, undefined, true); yaz(alt, x + 215, 494, BEYAZ, 15, undefined, undefined, 410);
      if (!i) { for (let k = 0; k < 3; k++) Ciz.rect(ekran, [40, 30, 70], [x + 40 + k * 120, 400 - k % 2 * 70, 100, 14], 0, 5); ciz_orta(kahraman_sprite(this.kostum, 150, 10 + this.saat_t * 9 % 8), x + 120, 330); ciz_orta(boss_sprite(4, 190, 0), x + 320, 310); } else { ciz_orta(boss_sprite(4, 230, 4, false), x + 215, 310); isik(x + 215, 430, 130, r1(renk(KARAKTER[this.kostum][4])).map(v => v * 255)); Sahis.prototype.oklar(RUN[0], x + 215, 446, 40, ALTIN, Math.floor(this.saat_t * 2) % 4, BEYAZ); for (const [a, b] of OK_YON) Ciz.line(ekran, BEYAZ, [x + 215 + a * 7, 310 + b * 7], [x + 215 + a * 17, 310 + b * 17], 2); } });
  },
  harita_fonu() {
    const k = this.harita || 0, t = this.saat_t * 0.1; S3.kur(); const A = S3.arena(k);
    S3.kamera(Math.sin(t) * 560, -260, Math.cos(t) * 560, t + Math.PI, -0.14, 0, 0.72); S3.isiklar = []; S3.basla(A, []); M.sahne_bitir(S3.gunes(), undefined, 0, 0, [], 0, undefined, null, 0.6, 1.1, 0, 0.85);
  },
  /** 1. şahıs bölümünü (varsa önce ara sahneyi) başlatır */
  sahis_baslat() {
    const h = this.hikaye;
    if (this.mod === "kayra") this.bolum = 46;
    if (!this.acik_mi(this.kostum)) this.kostum = this.bedava();
    this.kullanilabilir(); this.yol = null; this.yatan = []; this.tehlikeler = []; this.boslar = []; this.d.salla = 0; this.koru = 0;
    if (this.mod === "hikaye" && this.bolum === 15 && h.cadi === 3) return this.sahis_kur([46], MAGARA, { cadi: 1, sert: 0.6 }, "cadi_kalk");
    if (this.ara_sahne()) return;
    if (this.mod === "hikaye" && this.bolum === 15 && h.cadi === 0) return this.sahne_oyna("yasli_kadin");
    if (this.mod === "kayra") return this.sahis_kur([45], BOSLUK, { kayra: 1 }, "boss_giris");
    this.sahis_kur([this.bolum - 1], BOLUM_ARENA[this.bolum - 1], {}, "boss_giris");
  },
  sahis_kur(b, a, ek, giris = null) {
    this.s3 = new Sahis(this, b, a, ek); this.s3.ciz(false);
    if (giris && this.sahneler) return this.sahne_oyna(giris, () => { this.durum = "sahis"; Sahis.kilitle(); });
    this.durum = "sahis"; Sahis.kilitle();
  },
  sahis_yenildi() {
    const s = this.s3;
    if (s.ana === 46 || s.ek.kayra === 2) { this.say("olum"); this.durum = "kaybettin"; this.sakla(); if (s.ek.kayra === 2) this.kayra_ara = true; return; }
    this.s3 = null; if (this.mod !== "kayra") this.s3 = s; this.yenildi();
  },
  sahis_bitti() {
    const s = this.s3;
    if (s.ana === 46) { this.hikaye.cadi = 1; this.stat.cadi = 1; this.sakla(); return this.sahne_oyna("kurtarma"); }
    document.exitPointerLock?.(); const son = this.mod === "kayra";
    this.kazandi(); this.s3 = null;
    if (son && this.sahneler) return this.sahne_oyna("iyi_son", () => { this.durum = "sonuc"; });
    if (this.durum === "sonuc" && this.mod === "hikaye" && this.bolum < 30) { this.duyuru = [this.mesaj, 4]; this.bolum += 1; this.baslat(); }
  },
});
/** Kayra yenilmek üzereyken cadı araya girer (yalnız yardımı reddedenlere) */
Object.assign(Sahis.prototype, {
  cadi_girer(b) {
    b.can = b.maks * 0.13; this.ek.kayra = 2; this.kayra_b = b; cikar(this.boslar, b); this.mermi.length = this.tehlike.length = 0; this.isler.length = 0; this.run = null;
    const kur = () => { this.hasar_k *= 0.92; const c = this.dusman(46, 0, -500, { cadi: 2 }); this.boslar = [c]; this.can = this.tavan; this.koru = 1.5; this.o.durum = "sahis"; Sahis.kilitle(); };
    this.o.sahneler ? this.o.sahne_oyna("cadi_doner", kur) : kur();
  },
  cadi_yenildi() {
    this.mermi.length = this.tehlike.length = 0; this.salla = 1; this.o.hikaye.cadi = 2;
    const geri = () => { this.ek.kayra = 3; this.yatan = null; const b = this.kayra_b; b.can = b.maks * 0.14; b.x = 0; b.z = -500; b.saldiri = null; b.bekle = 1.5; b.ofke = 2; this.boslar = [b]; this.can = Math.max(this.can, this.tavan * 0.7); this.o.durum = "sahis"; Sahis.kilitle(); };
    this.o.sahneler ? this.o.sahne_oyna("cadi_son", geri) : geri();
  },
});
