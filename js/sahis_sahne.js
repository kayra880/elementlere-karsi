"use strict";
// =====================================================================
//   ARA SAHNELER: kamera çekimleri, konuşmalar, seçimler ve cadı hikâyesi
// =====================================================================

// ---------- cadı ve yaşlı kadın ----------
function b_morgana(T, p) {
  const ten = [150, 196, 122], mor = [58, 26, 84], ys = [120, 255, 90];
  const sapka = T => {
    T.elips([34, 16, 50], 84, 34, 132, 30);
    T.cok([42, 20, 62], [108, 50], [122, 8], [138, -34], [170, -66], [192, -58], [172, -34], [178, 8], [192, 50]);
    T.yol(ys, [[112, 40], [150, 48], [188, 40]], 9);
    T.cok([255, 205, 80], [140, 34], [160, 34], [160, 54], [140, 54]);
    T.cok(koyu(ten, 0.1), [147, 78], [153, 78], [164, 100], [146, 96]);
    T.daire([110, 140, 80], [161, 97], 3);
  };
  const deg = (T, e) => {
    const [x, y] = e; T.cizgi([92, 62, 40], [x - 6, y + 88], [x + 6, y - 96], 9); T.yol([92, 62, 40], [[x + 6, y - 92], [x - 14, y - 116], [x + 2, y - 138], [x + 24, y - 126]], 8);
    T.daire(ys, [x + 7, y - 114], 14); T.daire([230, 255, 220], [x + 4, y - 118], 5);
  };
  insan(T, p, ten, [180, 255, 60], mor, [70, 34, 100], [38, 20, 54], [26, 16, 34], ys, [30, 14, 44], [196, 200, 190], "uzun", undefined, undefined, "ofke", "gul", 36, undefined, [44, 20, 66], undefined, undefined, sapka, deg, undefined, T => { T.cizgi(ys, [128, 120], [172, 120], 4); T.daire([90, 40, 130], [150, 128], 9); T.daire(ys, [150, 128], 5); });
}
function b_yasli(T, p) {
  const gri = [120, 108, 104], sal = [122, 70, 74];
  const ortu = T => { T.cok(sal, [106, 118], [108, 62], [126, 34], [150, 26], [174, 34], [192, 62], [194, 118], [176, 96], [174, 60], [150, 46], [126, 60], [124, 96]); T.cok([222, 222, 226], [128, 62], [150, 46], [172, 62], [150, 56]); };
  const baston = (T, e) => { const [x, y] = e; T.cizgi([112, 78, 48], [x, y - 14], [x + 4, 278], 7); T.yol([112, 78, 48], [[x, y - 12], [x + 4, y - 26], [x + 18, y - 22]], 7); };
  insan(T, p, [226, 190, 164], [90, 110, 120], gri, sal, [84, 74, 74], [60, 46, 40], [90, 60, 44], undefined, [222, 222, 226], "kisa", undefined, undefined, "duz", "duz", 38, undefined, [104, 92, 92], undefined, undefined, ortu, baston, undefined, T => { T.cok(sal, [110, 108], [190, 108], [168, 150], [150, 172], [132, 150]); T.daire([230, 190, 90], [150, 118], 6); });
}
BOSS_BOY[7] = 200;
BOSLAR.push(
  { ad: "Cadı Morgana", e: 5, tur: 7, renk: [120, 255, 90], unvan: "Kayıp Yolların Cadısı", soz: "Uyandın demek! Zehrim seni öldürmeliydi...", veda: "Hayır! Kafeslerim... hepsi açılıyor!", ciz: b_morgana },
  { ad: "Yaşlı Kadın", e: 2, tur: 7, renk: [214, 178, 150], unvan: "Yolunu Kaybetmiş", soz: "", veda: "", ciz: b_yasli });

const _yer3 = (g, x, z, yon, boy, ek = {}) => ({ g, x, y: 0, z, yon, boy, poz: 0, ...ek });
const _bak = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
const ANLATICI = { ad: "anlatici", sessiz: true, no: 0, e: 0 };   // anlatıcının kaydı yok: yalnızca yazı

class Sahne3 {
  constructor(o, ad, sonra) {
    Object.assign(this, { o, ad, sonra, i: -1, t: 0, T: 0, harf: 0, akt: {}, son: false, P: [] });
    S3.kur(); this.kare = SAHNELER3[ad](o, this).filter(k => k); this.siradaki();
  }
  kim(k) {
    if (k === "") return ["", ALTIN, ANLATICI];
    if (k === "ben") { const q = KARAKTER[this.o.kostum]; return [q[0], acik(renk(q[4]), 0.2), Konus.kahraman(this.o.kostum)]; }
    if (typeof k === "string") { const n = Number(k.slice(1)), q = KARAKTER[n]; return [q[0], acik(renk(q[4]), 0.2), Konus.kahraman(n)]; }
    return [BOSLAR[k].ad, BOSLAR[k].renk, Konus.boss(k)];
  }
  siradaki() {
    this.k?.f?.(1, this.k.sure, 0); this.i++; this.k = this.kare[this.i]; this.t = 0; this.harf = 0;
    if (!this.k) { this.k = this.kare[this.i - 1]; return this.kapat(); }
    const k = this.k; if (k.arena != null) this.A = S3.arena(k.arena, !k.asil); k.basla?.();
    if (k.soz) { const [, , kisi] = this.kim(k.soz[0]); Konus.de(k.soz[1], kisi, 2); if (k.nara && !Konus.mesgul()) Kayitli.cal(kisi, k.nara, 0.8); }
    if (k.ses) efekt_sesi(k.ses, this.o.ses);
  }
  kapat() { if (this.son) return; this.son = true; Konus.sus(); this.o.sahne3 = null; girdi.dx = girdi.dy = 0; this.sonra(); }
  guncelle(dt) {
    dt = Math.min(dt, 0.05); this.t += dt; this.T += dt; const k = this.k;
    if (k.soz) { const L = Dil.cevir(k.soz[1]).length, once = Math.trunc(this.harf); this.harf = Math.min(L, this.harf + 36 * dt); if (Math.trunc(this.harf) !== once && Math.trunc(this.harf) % 3 === 0 && !Konus.mesgul()) efekt_sesi("harf", this.o.ses); }
    k.f?.(Math.min(1, this.t / k.sure), this.t, dt);
    if (this.son || this.k !== k || k.secim) return;
    if (this.t >= k.sure && (!k.soz || this.harf >= Dil.cevir(k.soz[1]).length && !Konus.mesgul() && this.t > 1.6 + Dil.cevir(k.soz[1]).length * 0.055)) this.siradaki();
  }
  olay(e, ileri, tus) {
    if (this.k.secim) { if (tus === TUS.n1) this.sec(0); else if (tus === TUS.n2) this.sec(1); else if (e.type === OLAY.MOUSEBUTTONDOWN && this.t > 0.5) for (const [r, f] of this.o.dugmeler) if (r.collidepoint(e.pos)) return f(); return; }
    if (tus === TUS.ESCAPE) { const s = this.kare.findIndex((k, i) => i > this.i && (k.secim || k.dur)); if (s > 0) { while (this.i < s && !this.son) { this.k.gec?.(); this.k.f?.(1, this.k.sure, 0); this.siradaki(); } } else { while (!this.son) this.siradaki(); } return; }
    if (!ileri || this.t < 0.25) return;
    if (this.k.soz && this.harf < Dil.cevir(this.k.soz[1]).length) { this.harf = 1e4; return; }
    if (this.k.soz || this.t > 0.8) { Konus.sus(); this.siradaki(); }
  }
  sec(i) { if (this.t < 0.5) return; efekt_sesi("tik", this.o.ses); const f = this.k.secim[i][1]; this.son = true; Konus.sus(); this.o.sahne3 = null; f(); }
  parca(x, y, z, vx, vy, vz, om, r, c, k = 0) { if (this.P.length < 260) this.P.push([x, y, z, vx, vy, vz, om, om, r, c, k]); }
  ciz() {
    const k = this.k, u = yumusa(Math.min(1, this.t / k.sure)), [a, b, a2 = a, b2 = b, fv = 0.6, fv2 = fv] = typeof k.k === "function" ? k.k(u, this.t) : k.k, p = ara3(a, a2, u), h = ara3(b, b2, u); if (k.soz && k.soz[0] !== "") h[1] += v_boy(v_fark(h, p)) * ara(fv, fv2, u) * 0.3; const d = v_fark(h, p), l = v_boy(d), sl = (k.salla || 0) * (this.o.sarsinti ? 1 : 0);
    S3.kamera(p[0] + Math.sin(this.T * 0.9) * 3, p[1] + Math.sin(this.T * 1.3) * 2, p[2], Math.atan2(d[0], d[2]) + Math.sin(this.T * 53) * sl * 0.012, Math.asin(-d[1] / l) + Math.sin(this.T * 47) * sl * 0.012, k.yat || 0, ara(fv, fv2, u));
    const dt = 1 / 60, L = []; S3.isiklar = (k.isik?.(u, this.t) || []).map(q => ({ sabit: true, ...q }));
    for (const q of Object.values(this.akt)) { if (!q || q.gizli) continue; q.agiz = U3.konusan === q.g.ad ? U3.agiz : 0; L.push(S3.aktor(q, dt)); }
    for (const q of k.esya?.(u, this.t) || []) L.push(q);
    S3.basla(this.A, L, { karart: k.karart?.(u, this.t) || 0 });
    this.P = this.P.filter(q => { q[6] -= dt; q[0] += q[3] * dt; q[1] += q[4] * dt; q[2] += q[5] * dt; const f = q[6] / q[7]; S3.nokta(q[0], q[1], q[2], q[8] * (q[10] === 2 ? 1.6 - f * 0.6 : 0.5 + f), q[9], q[10] === 2 ? f * 0.5 : f, q[10], 0.4, q[8]); return q[6] > 0; });
    if (this.A.S.ic || this.A.S.bosluk) for (let i = 0; i < 30; i++) S3.nokta(p[0] + Math.sin(i * 7.7 + this.T * 0.1) * 420, p[1] + Math.sin(i * 3.3 + this.T * 0.2) * 200, p[2] + Math.cos(i * 5.1) * 420, 2.4, [0.6, 0.55, 0.45], 0.7);
    k.fx?.(S3, u, this.t); S3.fx_bas();
    if (k.el) { S3.eller_ciz(k.el(u, this.t), { x: 0, y: 0, z: 60, r: 120, c: k.el_isik || [0.4, 0.4, 0.4] }); k.el_fx && S3.el_efekti(f => k.el_fx(f, u, this.t)); }
    const kr = (k.kararma?.(u, this.t) || 0) + Math.max(0, this.i === 0 ? 1 - this.t * 1.6 : 0);
    M.sahne_bitir(S3.gunes(), undefined, 0, 0, [], (k.sar || 0) * 0.02, k.ton?.(u, this.t), null, 0.55 + (k.vinyet || 0), k.doyum ?? 1.12, k.bulanik?.(u, this.t) || 0, 0.9);
    const br = 52 * Math.min(1, this.T * 2.5); panel([0, 0, W, br], [0, 0, 0], 255, undefined, 0); panel([0, H - br, W, br], [0, 0, 0], 255, undefined, 0);
    if (k.goz != null) { const g = typeof k.goz === "function" ? k.goz(u, this.t) : k.goz; panel([0, 0, W, 300 * g], [0, 0, 0], 255, undefined, 0); panel([0, H - 300 * g, W, 300 * g], [0, 0, 0], 255, undefined, 0); }
    if (kr > 0) panel([0, 0, W, H], k.kararma_renk || [0, 0, 0], Math.min(255, kr * 255), undefined, 0);
    k.baslik && k.baslik(this.t);
    if (k.soz) { const [ad, rk] = this.kim(k.soz[0]), tam = Dil.cevir(k.soz[1]), m = tam.slice(0, Math.trunc(this.harf)); if (ad) this.o.konusma_kutusu(ad, rk, m, 430, tam); else { const [L, b] = metin_sigdir(tam, k.secim ? 860 : 780, k.secim ? [[20, 1], [17, 1], [14, 1]] : [[20, 2], [18, 3], [16, 3]]); ilk_harfler(L, m.length).forEach((s, i) => { if (s) yaz_ham(s, 500, (k.secim ? 405 : L.length > 2 ? 470 : 480) + i * (L.length > 2 ? 25 : 28), [255, 240, 215], b, undefined, true, 900); }); } }
    if (k.secim) k.secim.forEach(([m, , rk, alt], i) => this.o.buton(m, 90 + i * 430, 446, 390, 74, () => this.sec(i), rk, 21, true, alt)); else yaz(Kol.aktif ? `${Kol.dugme_adi(0)}: ilerle` : "TIK: ilerle   ESC: geç", 905, 580, GRI, 13);
  }
}
const ara3 = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);

/** büyük başlık yazısı: yandan kayarak gelir */
const _baslik3 = (ust, ad, alt, rk) => t => { const q = yumusa(Math.min(1, t * 1.8)), x = 500 - (1 - q) * 300; yaz(ust, x, 92, [235, 225, 255], 18, undefined, true); yaz(ad, 500 + (1 - q) * 300, 138, rk, 54, undefined, "baslik", 900); yaz(alt, x, 184, ALTIN, 18, undefined, true); };

const SAHNELER3 = {
  // ---------------- hikâyenin açılışı ----------------
  acilis(o, s) {
    const H_ = [1, 5, 13, 3, 9];
    return [
      { arena: BOSLUK, sure: 6, basla() { s.akt = { k: _yer3(boss_sprite(45, 100), 0, -200, 0, 380, { y: -160, poz: 4 }) }; }, k: [[-700, -90, 900], [0, -300, -200], [120, -200, 420], [0, -330, -200]], soz: ["", "Her şey bir kalemle başladı. Yaratıcı Kayra altı element yazdı: ateş, su, toprak, rüzgâr, buz ve şimşek."], fx(S, u, t) { for (let i = 0; i < 6; i++) { const a = t * 0.6 + i * TAU / 6, c = r1(ELEMENT[i][1]).map(v => v * 2), x = Math.cos(a) * 300, z = -200 + Math.sin(a) * 300; S.nokta(x, -330 + Math.sin(t * 2 + i) * 30, z, 90, c, 1); S.nokta(x, -330 + Math.sin(t * 2 + i) * 30, z, 30, [2, 2, 2], 1, 4, 0, t); S.serit([x, -330, z], [0, -340, -200], 10, c, 0.4); } } },
      { arena: 0, sure: 5.5, basla() { s.akt = {}; [4, 9, 14].forEach((n, i) => s.akt[i] = _yer3(boss_sprite(n, 100), (i - 1) * 330, -260 - (i === 1 ? 120 : 0), 0, 300, { poz: 4 })); }, k: [[-500, -60, 420], [0, -170, -260], [300, -110, 260], [0, -190, -260], 0.62], soz: ["", "Ama elementlerin efendileri güçlerine yenik düştü. Dünyayı altı parçaya böldüler."], salla: 0.5, fx(S, u, t) { for (let i = 0; i < 3; i++) { const c = r1(ELEMENT[i][1]).map(v => v * 1.8); for (let k = 0; k < 14; k++) { const a = k * 2.4 + t * 2; S.nokta((i - 1) * 330 + Math.cos(a) * 110, -k * 22, -260 + Math.sin(a) * 110, 34, c, 0.6); } } } },
      { arena: 9, sure: 5.5, basla() { s.akt = {}; H_.forEach((n, i) => s.akt[i] = _yer3(kahraman_sprite(n, 100), (i - 2) * 130, 260 - Math.abs(i - 2) * 40, Math.PI, 175, { poz: 10 })); }, f(u, t, dt) { Object.values(s.akt).forEach((q, i) => { q.z -= 170 * dt; q.poz = 10 + (t * 9 + i) % 8; }); }, k: () => { const z = s.akt[2]?.z ?? 0; return [[-190 + s.t * 50, -90, z - 420], [0, -110, z], undefined, undefined, 0.6]; }, soz: ["", "Savaşçılar yola çıktı. Birçoğu geri dönmedi... Kimse nereye kaybolduklarını bilmiyor."] },
      { arena: 0, sure: 5, basla() { s.akt = { b: _yer3(kahraman_sprite(o.kostum, 100), 0, 300, Math.PI, 178) }; }, f(u) { s.akt.b.poz = u > 0.55 ? 4 : 0; }, k: [[240, -40, 40], [0, -130, 300], [90, -140, 100], [0, -140, 300], 0.6, 0.5], soz: ["ben", KARAKTER[o.kostum][6]] },
    ];
  },
  // ---------------- element değişimi ----------------
  gecis(o, s) {
    const e = Math.floor((o.bolum - 1) / 5), n = o.bolum - 1 + 4, B = BOSLAR[n], c = r1(B.renk).map(v => v * 1.9), M_ = ["Pyra'nın ülkesinde hava bile yanıyor. Her adımda küller savruluyor.", "Ateş söndü, dalgalar yükseldi. Suyun kraliçesi derinlerden seni izliyor.", "Yer titriyor. Taşların arasında Gorm'un nefesi duyuluyor.", "Rüzgâr adını fısıldıyor. Gökyüzünün efendisi seni bekliyor.", "Nefesin donuyor. Buzun kalbinde kadim bir şey uyanıyor.", "Son element: şimşek. Fırtınanın ardında Yaratıcı'nın kapısı var."][e];
    return [
      { arena: BOLUM_ARENA[o.bolum - 1], asil: true, sure: 4.5, basla() { s.akt = {}; }, k: (u, t) => { const a = t * 0.13 + e; return [[Math.sin(a) * 900, -290, Math.cos(a) * 900], [0, -110, 0], undefined, undefined, 0.72]; }, soz: ["", M_], baslik: _baslik3("YENİ BÖLGE", tr_buyuk(ELEMENT[e][0]) + " DİYARI", "5 düşman, 1 efendi", acik(ELEMENT[e][1], 0.25)) },
      { arena: e, sure: 4, basla() { s.akt = { l: _yer3(boss_sprite(n, 100), 0, -300, 0, 320, { poz: 0 }) }; }, f(u) { s.akt.l.poz = u > 0.5 ? 4 : 0; }, salla: 0.5, k: [[0, -20, 330], [0, -170, -300], [70, -60, 60], [0, -230, -300], 0.62, 0.55], isik: u => [{ x: 0, y: -220, z: -140, r: 700, c: c.map(v => v * 0.6 * u) }], soz: [n, ["Küçük bir kıvılcım gelmiş. Onu ben söndürürüm.", "Dalgalarımın altında herkes sessizleşir.", "Dağlar yürümez sanırdın. Yanılmışsın.", "Beni yakalayamazsın. Kimse rüzgârı tutamaz.", "Donmak acıtmaz. Yalnızca... durursun.", "Gök gürlemeden önce kaçmalıydın."][e]], fx(S, u, t) { for (let i = 0; i < 34; i++) { const f = (t * 0.5 + i / 34) % 1, a = i * 2.4 + t; S.nokta(Math.cos(a) * 150 * (1 - f * 0.5), -f * 420, -300 + Math.sin(a) * 150 * (1 - f * 0.5), 40 * (1 - f) + 8, c, 0.6 * u); } S.yer(0, -300, 260 * u, c, 0.8, 7, 1, -4, t * 0.5); } },
    ];
  },
  // ---------------- boss tanıtımı (1. şahıs) ----------------
  boss_giris(o, s) {
    const q = o.s3, b = q.boslar[0], B = b.B, c = r1(B.renk).map(v => v * 1.8), soz = [].concat(B.soz), h = _yer3(kahraman_sprite(o.kostum, 100), 0, 760, Math.PI, 178), bo = b.boy, uc = b.ucan ? -90 : 0;
    // engelsiz görüş: kamerayı bossun çevresinde açık bir açıya koy
    const yer = (m, y, a0, by) => { for (const da of [0, 0.35, -0.35, 0.7, -0.7, 1.1, -1.1, 1.5]) { const a = a0 + da, d = v_bir([Math.sin(a) * m, y - by, Math.cos(a) * m]), L = Math.hypot(m, y - by), p = [Math.sin(a) * m, y, Math.cos(a) * m - 620]; if (Math.abs(p[0]) < q.A.X - 120 && p[2] > -q.A.Z + 120 && q.yol_kes([0, by, -620], d, L, 16)[0] >= L - 1) return p; } return [Math.sin(a0) * 200, y, Math.cos(a0) * 200 - 620]; };
    const K1 = yer(720, -70, 0.55, -190), K1b = yer(500, -80, 0.4, -180), K2 = yer(350, -bo * 0.4 + uc, 0.25, -bo * 0.72 + uc), K3 = yer(290, -bo * 0.75 + uc, -0.4, -bo * 0.78 + uc);
    return [
      { arena: q.A.no, asil: true, sure: 2.6, basla() { s.akt = { b: _yer3(b.g, 0, -620, 0, bo, { y: b.ucan ? -900 : -760, poz: 6 }), h }; }, f(u, t) { const a = s.akt.b; a.y = uc + (a.y - uc) * 0; a.y = t < 0.8 ? -760 * (1 - (t / 0.8) ** 2) + uc : uc; a.poz = t < 0.8 ? 6 : t < 1.2 ? 30 : 0; if (t > 0.8 && !this.d) { this.d = 1; efekt_sesi("patla", o.ses); for (let i = 0; i < 60; i++) { const r = i * 2.4; s.parca(0, -10, -620, Math.cos(r) * rast.uniform(200, 800), rast.uniform(-260, -30), Math.sin(r) * rast.uniform(200, 800), 0.9, 34, i % 2 ? c : [0.35, 0.3, 0.28], i % 2 ? 0 : 2); } } this.salla = t > 0.8 ? Math.max(0, 1.4 - t) * 3 : 0; }, k: [K1, [0, -180, -620], K1b, [0, -170, -620], 0.62], baslik: _baslik3(o.mod === "kayra" ? "SON SAVAŞ" : `Bölüm ${o.bolum}`, tr_buyuk(B.ad), B.unvan, acik(B.renk, 0.2)), fx(S, u, t) { if (t > 0.8) S.yer(0, -620, (t - 0.8) * 1100, c, Math.max(0, 1.7 - t), 1, Math.min(1, t - 0.8)); } },
      ...soz.filter(m => m).slice(0, 2).map((m, i) => ({ sure: 2.2, k: i ? [K3, [0, -bo * 0.78 + uc, -620], ara3(K3, [0, -bo * 0.8 + uc, -620], 0.2), [0, -bo * 0.8 + uc, -620], 0.5] : [K2, [0, -bo * 0.72 + uc, -620], ara3(K2, [0, -bo * 0.75 + uc, -620], 0.15), [0, -bo * 0.75 + uc, -620], 0.55], f(u) { s.akt.b.poz = u > 0.3 && u < 0.9 ? 4 : 0; }, soz: [b.n, m], nara: i ? null : "kisa", isik: () => [{ x: 60, y: -260, z: -440, r: 520, c: c.map(v => v * 0.4) }] })),
      { sure: 1.8, k: [[70, -168, 960], [0, -150, -620], [6, -165, 800], [0, -150, -620], 0.6], f(u) { h.poz = u > 0.4 ? 4 : 0; h.gizli = u > 0.93; }, soz: o.bolum % 5 === 0 || o.mod === "kayra" || o.bolum === 1 ? ["ben", KARAKTER[o.kostum][6]] : null },
    ];
  },
  // ---------------- 15. bölüm: yolunu kaybeden kadın ----------------
  yasli_kadin(o, s) {
    const y = _yer3(boss_sprite(47, 100), 40, -160, 0.1, 158), h = _yer3(kahraman_sprite(o.kostum, 100), 0, 460, Math.PI, 178), yuz = [[20, -138, 60], [40, -122, -160], [28, -134, 20], [40, -124, -160], 0.5], gz = [[0, -165, 230], [40, -100, -160], [10, -160, 170], [40, -112, -160], 0.58];
    return [
      { arena: 10, sure: 4.4, basla() { s.akt = { y, h }; }, f(u, t, dt) { h.z = Math.max(190, 620 - t * 130); h.poz = h.z > 190 ? 10 + t * 8 % 8 : 0; }, k: [[560, -190, 300], [0, -110, 100], [330, -120, 260], [20, -110, 60], 0.66], soz: ["", "Gorm'un kapısına bir adım kala, karanlığın içinde bir ses duyuldu..."] },
      { sure: 3, k: yuz, soz: [47, "Evladım... Evladım, kim var orada? Gözlerim iyi görmüyor."] },
      { sure: 3, k: gz, basla() { h.gizli = true; }, soz: [47, "Yolumu kaybettim. Saatlerdir aynı taşların etrafında dönüp duruyorum."] },
      { sure: 2.4, k: [[-150, -120, -60], [0, -140, 190], [-90, -135, 20], [0, -145, 190], 0.55], basla() { h.gizli = false; }, soz: ["ben", "Burası tehlikeli bir yer. Burada ne arıyorsunuz?"] },
      { sure: 3, k: yuz, basla() { h.gizli = true; }, soz: [47, "Şifalı ot topluyordum. Evim şu ilerideki mağaranın hemen yanında."] },
      { sure: 3, k: gz, f(u) { y.poz = u > 0.4 ? 4 : 0; }, soz: [47, "Bana yardım eder misin? Yaşlı bir kadını burada yalnız bırakmazsın, değil mi?"] },
      { sure: 1, dur: true, k: [[10, -160, 170], [40, -112, -160]], soz: ["", "Yaşlı kadına yardım edecek misin?"], secim: [
        ["1) YARDIM ET", () => { o.hikaye.cadi = 3; o.sakla(); o.sahne_oyna("magara", () => o.sahis_kur([46], MAGARA, { cadi: 1, sert: 0.6 })); }, [30, 120, 75], "Onu evine götür"],
        ["2) YARDIM ETME", () => { o.hikaye.cadi = 2; o.sakla(); o.sahne_oyna("cadi_red", () => o.baslat()); }, [150, 30, 50], "Yoluna devam et"]] },
    ];
  },
  cadi_red(o, s) {
    const y = _yer3(boss_sprite(47, 100), 40, -160, 0.1, 158), c = _yer3(boss_sprite(46, 100), 40, -160, 0.1, 215, { gizli: true });
    return [
      { arena: 10, sure: 2, basla() { s.akt = { y, c }; }, k: [[0, -165, 200], [40, -110, -160]], soz: ["ben", "Üzgünüm. Zamanım yok, Gorm beni bekliyor."] },
      { sure: 3, k: [[20, -138, 60], [40, -122, -160], [30, -128, 0], [40, -126, -160], 0.5], soz: [47, "Öyle mi? Anlıyorum. Yoluna git o zaman, evladım."] },
      { sure: 3.6, basla() { efekt_sesi("kahkaha", o.ses); }, f(u, t) { y.gizli = u > 0.35 && Math.sin(t * 30) > -0.4 || u > 0.7; c.gizli = !y.gizli; if (t % 0.1 < 0.03) s.parca(40 + rast.uniform(-60, 60), -rast.uniform(10, 180), -160, 0, -60, 0, 1, 50, [0.15, 0.5, 0.1], 2); }, sar: 0.4, k: [[-160, -90, 120], [40, -130, -160], [-60, -110, 40], [40, -140, -160], 0.55], isik: u => [{ x: 40, y: -160, z: -60, r: 500, c: [0.3 * u, 1.6 * u, 0.2 * u] }], soz: [46, "Ama bunu unutmam. En zayıf anında... yine karşılaşacağız."], kararma: u => Math.max(0, u - 0.85) * 6 },
    ];
  },
  magara(o, s) {
    const y = _yer3(boss_sprite(47, 100), -40, 150, Math.PI, 158), kk = o.kostum;
    const sahne = (u, t) => [[0, -165, 560 - t * 62], [-20, -100, 0], undefined, undefined, 0.62];
    return [
      { arena: MAGARA, sure: 4.5, basla() { s.akt = { y }; s.kapi = efekt_sesi("adim", o.ses); }, f(u, t, dt) { y.z = 330 - t * 66; y.poz = 10 + t * 6 % 8; }, k: sahne, soz: [47, "İşte geldik. Biraz karanlık, kusura bakma. Kazanda çorbam kaynıyor."] },
      { sure: 3, basla() { y.x = -150; y.z = 60; y.yon = 0.4; y.poz = 0; }, k: [[0, -165, 270], [-150, -110, 60], [-30, -160, 230], [-150, -115, 60], 0.56], soz: [47, "Bu iyiliğini karşılıksız bırakamam. Al, iç bunu. Dağ otlarından yaptım."] },
      { sure: 5, k: (u, t) => [[-30, -165, 230], [-150 + u * 130, -105 - u * 90, 60], undefined, undefined, 0.56], el_isik: [0.35, 1.3, 0.3], el: (u, t) => { const g = Math.min(1, t / 1.1), i = sinirla((t - 1.8) / 1.4, 0, 1); return [{ m: S3.el_modeli(kk, "kadeh"), x: 16 - i * 10, y: 34 - g * 18 - i * 9, z: 50 - i * 10, rx: 0.3 + i * 0.6, ry: 0.1, rz: 0.1, k: 0.62 }]; }, el_fx(f, u, t) { for (let i = 0; i < 5; i++) { const q = (t * 0.8 + i / 5) % 1; f.nokta(14 + Math.sin(i * 3 + t) * 4, 4 - q * 18, 70, 5 + q * 8, [0.4, 1.8, 0.3], (1 - q) * 0.5 * sinirla(t - 0.5, 0, 1)); } }, soz: ["ben", "Teşekkür ederim. Tadı... biraz tuhaf."], ses: "al" },
      { sure: 4.2, ses: "zehir", basla() { y.poz = 0; y.x = -60; y.z = 40; }, f(u, t) { this.yat = Math.sin(t * 1.7) * 0.16 * (1 + u) + u * 0.3; }, sar: 1, doyum: 0.7, vinyet: 0.5, ton: (u, t) => [0, 0.05 + 0.04 * Math.sin(t * 5), 0], bulanik: (u, t) => 0.03 + 0.06 * Math.abs(Math.sin(t * 2.2)), k: (u, t) => [[-20 + Math.sin(t * 2) * 30, -165 + u * 40, 240], [-60 + Math.sin(t * 1.4) * 60, -110 + u * 60, 40], undefined, undefined, 0.6 + 0.08 * Math.sin(t * 2)], goz: (u, t) => Math.max(0, Math.sin(t * 2.6) - 0.55) * 1.6 + Math.max(0, u - 0.8) * 3, soz: ["ben", "Başım... dönüyor. Ne koydun... bunun içine?"] },
      { sure: 4.6, basla() { s.akt.c = _yer3(boss_sprite(46, 100), 0, 40, 0, 215, { gizli: true }); efekt_sesi("kahkaha", o.ses); }, f(u, t) { const d = t > 1.1; y.x = 0; y.gizli = d; s.akt.c.gizli = !d; s.akt.c.poz = d ? 4 : 0; if (t > 0.8 && t < 1.7) for (let i = 0; i < 3; i++) s.parca(rast.uniform(-60, 60), -rast.uniform(0, 210), 40 + rast.uniform(-40, 40), 0, -90, 0, 1.1, 70, [0.15, 0.55, 0.1], 2); }, sar: 0.8, yat: 0.62, doyum: 0.8, vinyet: 0.4, isik: (u, t) => [{ x: 0, y: -150, z: 130, r: 620, c: [0.4, 1.7, 0.3] }], k: [[30, -24, 260], [0, -120, 40], [20, -20, 240], [0, -140, 40], 0.66], goz: u => 0.22 + Math.max(0, u - 0.82) * 5, soz: [46, "İyi kalpliler ne kadar kolay kanıyor! Uyu... Diğer savaşçıların yanında yerin hazır."] },
      { sure: 2.6, k: [[20, -20, 240], [0, -140, 40]], goz: 1, soz: ["", "..."] },
      ...SAHNELER3.cadi_kalk(o, s),
    ];
  },
  cadi_kalk(o, s) {
    const kk = o.kostum;
    return [
      { arena: MAGARA, sure: 4.4, basla() { s.akt = {}; SAV3(o).forEach((n, i) => s.akt["k" + i] = _yer3(kahraman_sprite(n, 100), -330 + i * 330, -560 + Math.abs(i - 1) * 40, 0.2, 172, { yat: 1.45, poz: 0 })); s.akt.c = _yer3(boss_sprite(46, 100), 0, -210, Math.PI, 260); }, k: (u, t) => { const q = yumusa(sinirla((t - 1.6) / 2, 0, 1)); return [[0, -34 - q * 131, 720], [0, -60 - q * 60, -200], undefined, undefined, 0.62]; }, goz: (u, t) => Math.max(0, 1 - t * 0.8) + (t > 0.9 && t < 1.5 ? Math.sin((t - 0.9) / 0.6 * Math.PI) * 0.7 : 0), bulanik: (u, t) => Math.max(0, 0.08 - t * 0.03), doyum: 0.9, el: (u, t) => { const q = sinirla((t - 1.2) / 1.4, 0, 1), y = 26 - Math.sin(q * Math.PI) * 10; return [{ m: S3.el_modeli(kk, "acik"), x: 19, y, z: 46, rx: 0.2 - q * 0.5, ry: 0.1, rz: 0.3 }, { m: S3.el_modeli(kk, "acik"), x: -19, y: y + 2, z: 45, rx: 0.2 - q * 0.5, ry: -0.1, rz: -0.3, ayna: true }]; }, soz: ["ben", "Neredeyim? Bu savaşçılar... Hepsi baygın!"] },
      { sure: 3.2, ses: "kahkaha", f(u) { const c = s.akt.c; c.yon = Math.PI * (1 - Math.min(1, u * 2.2)); c.poz = u > 0.5 ? 4 : 0; }, k: [[70, -120, 180], [0, -190, -210], [20, -150, 40], [0, -200, -210], 0.56], isik: () => [{ x: 40, y: -200, z: -60, r: 560, c: [0.4, 1.6, 0.3] }], soz: [46, "Uyandın demek! Zehrim seni öldürmeliydi..."] },
      { sure: 3, f(u) { s.akt.c.poz = 4; }, k: [[-150, -30, 60], [0, -170, -210], [-90, -40, 0], [0, -200, -210], 0.6], soz: [46, "Olsun. Bu mağaradan şimdiye kadar kimse çıkmadı. Sen de çıkamayacaksın!"], baslik: _baslik3("MAĞARANIN SAHİBİ", "CADI MORGANA", "Kayıp Yolların Cadısı", [150, 255, 120]), nara: "kisa" },
    ];
  },
  // ---------------- cadı yenilince ----------------
  kurtarma(o, s) {
    const n3 = SAV3(o), c = _yer3(boss_sprite(46, 100), 0, -120, 0, 260), h = _yer3(kahraman_sprite(o.kostum, 100), 0, 260, Math.PI, 178), W_ = n3.map((n, i) => _yer3(kahraman_sprite(n, 100), -240 + i * 240, -480 + (i === 1 ? -40 : 0), 0, 174, { yat: 1.45 }));
    const kalk = (t, i) => { const q = yumusa(sinirla((t - 0.5 - i * 0.45) / 1, 0, 1)); W_[i].yat = 1.45 * (1 - q); W_[i].poz = q < 1 ? 30 : 0; };
    return [
      { arena: MAGARA, sure: 4.6, basla() { s.akt = { c, h, a: W_[0], b: W_[1], d: W_[2] }; efekt_sesi("ulti", o.ses); }, f(u, t) { c.erit = Math.min(0.99, u * 1.15); c.gizli = u > 0.86; c.poz = 4; for (let i = 0; i < 2; i++) s.parca(rast.uniform(-60, 60), -rast.uniform(0, 260), -120 + rast.uniform(-40, 40), rast.uniform(-60, 60), -220, rast.uniform(-60, 60), 1.1, 30, [0.5, 2, 0.4], i ? 2 : 0); }, salla: 0.7, k: [[190, -60, 190], [0, -140, -120], [110, -80, 110], [0, -160, -120], 0.6], isik: u => [{ x: 0, y: -160, z: -60, r: 800, c: [0.5 * (1 - u), 2 * (1 - u), 0.4 * (1 - u)] }], soz: [46, "Hayır! Kafeslerim... hepsi açılıyor!"], nara: "uzun" },
      { sure: 5, f(u, t) { h.z = Math.max(-300, 260 - t * 170); h.poz = h.z > -300 ? 10 + t * 9 % 8 : 30; [0, 1, 2].forEach(i => kalk(t - 1.6, i)); if (t > 1.6 && t < 3.4) n3.forEach((n, i) => s.parca(W_[i].x + rast.uniform(-50, 50), -8, W_[i].z + rast.uniform(-50, 50), 0, -190, 0, 1, 16, [1.8, 1.6, 0.7], 0)); }, k: [[-430, -150, -40], [0, -60, -440], [-260, -120, -140], [0, -100, -440], 0.62], isik: (u, t) => [{ x: 0, y: -200, z: -420, r: 760, c: [1.3 * u, 1.1 * u, 0.6 * u] }], soz: ["ben", "Uyanın! Cadı gitti. Artık özgürsünüz."] },
      { sure: 3, basla() { h.z = -210; h.poz = 0; W_.forEach((w, i) => { w.yat = 0; w.poz = 0; w.yon = _bak(w, h); }); }, k: [[-60, -140, -260], [-240, -140, -480], [-110, -145, -320], [-240, -145, -480], 0.5], soz: ["k" + n3[0], "Aylardır buradaydık... Seni gönderen her kimse, ona borçluyuz."] },
      { sure: 3, k: [[60, -140, -260], [240, -140, -480], [110, -145, -320], [240, -145, -480], 0.5], soz: ["k" + n3[2], "O yaşlı kadına hepimiz inandık. Ama yalnız sen ayakta kaldın."] },
      { sure: 5, f(u, t) { W_.forEach(w => w.poz = 36); h.poz = u > 0.5 ? 36 : 0; h.y = -Math.sin(Math.min(1, u * 1.4) * Math.PI / 2) * 40; for (let i = 0; i < 2; i++) { const a = rast.uniform(0, TAU); s.parca(Math.cos(a) * 90, -rast.uniform(0, 60), -210 + Math.sin(a) * 90, -Math.sin(a) * 130, -240, Math.cos(a) * 130, 1, 15, i ? [0.6, 2, 0.8] : [2, 1.7, 0.7], 0); } }, k: (u, t) => { const a = 0.6 + t * 0.35; return [[Math.sin(a) * 430, -150, -300 + Math.cos(a) * 430], [0, -130, -300], undefined, undefined, 0.62]; }, isik: u => [{ x: 0, y: -160, z: -210, r: 900, c: [1.1 * u, 2 * u, 1 * u] }], fx(S, u, t) { W_.forEach(w => S.serit([w.x, -170, w.z], [0, -140, -210], 24 * u, [0.7, 2, 0.9], 0.8)); S.yer(0, -210, 210 * u, [0.7, 2, 0.9], 1, 7, 1, -4, t); S.nokta(0, -140, -210, 150 * u, [0.7, 2, 0.9], 0.7); }, ses: "runtamam", soz: ["k" + n3[1], "Bu bizim gücümüz ve cadıdan aldığımız büyü. İkisi de artık senin!"] },
      { sure: 6, basla() { efekt_sesi("ulti", o.ses); }, f() { h.poz = 4; h.y = 0; }, k: [[0, -90, 60], [0, -130, -210], [0, -110, 20], [0, -130, -210], 0.62], kararma: () => 0.45, baslik(t) { const q = yumusa(Math.min(1, t * 1.6)); yaz("GİZLİ ÖDÜL AÇILDI", 500, 96, ALTIN, 40 * q + 2, undefined, "baslik"); isik(300, 300, 190, [60, 190, 110]); ciz_orta(kahraman_sprite(23, 250, 4), 300, 300); yaz("KADİM SAVAŞÇI", 300, 456, [190, 255, 210], 26, undefined, true); yaz("Kardeşlik Çağrısı: kurtardığın savaşçılar yardıma koşar", 300, 486, BEYAZ, 14, undefined, undefined, 380); isik(700, 290, 150, [70, 200, 60]); ekran.blit(simge(41, 130), [635, 225]); yaz("CADININ LANETİ", 700, 456, [190, 255, 160], 26, undefined, true); yaz("Gizli yetenek: Yetenekler ekranından kuşan", 700, 486, BEYAZ, 14, undefined, undefined, 360); } },
    ];
  },
  // ---------------- reddedenler: sondan bir an önce ----------------
  cadi_doner(o, s) {
    const kay = _yer3(boss_sprite(45, 100), 0, -360, 0, 340, { y: -20, poz: 30 }), c = _yer3(boss_sprite(46, 100), 220, 60, -0.7, 270, { gizli: true });
    return [
      { arena: BOSLUK, sure: 3, basla() { s.akt = { kay, c }; }, k: [[90, -120, 60], [0, -170, -360], [40, -140, -30], [0, -180, -360], 0.58], soz: [45, "Demek... yazdığım kahraman beni geçti. Bitir artık."] },
      { sure: 3.4, ses: "kahkaha", salla: 1.2, f(u, t) { c.gizli = t < 0.7; c.poz = 4; for (let i = 0; i < 3; i++) s.parca(220 + rast.uniform(-90, 90), -rast.uniform(0, 260), 60 + rast.uniform(-60, 60), rast.uniform(-160, 160), -120, rast.uniform(-160, 160), 0.8, 36, [0.12, 0.42, 0.08], 2); }, k: [[-60, -150, 420], [220, -140, 60], [40, -130, 300], [220, -170, 60], 0.6], sar: 0.7, isik: () => [{ x: 220, y: -200, z: 160, r: 800, c: [0.5, 2.2, 0.4] }], soz: [46, "Beni o taşların arasında yalnız bırakmıştın. Hatırladın mı, evladım?"] },
      { sure: 3, k: [[20, -180, 420], [220, -190, 60], [70, -190, 340], [220, -195, 60], 0.5], soz: [46, "Şimdi yorgunsun, yaralısın. Tam da beklediğim an!"], baslik: _baslik3("İNTİKAM", "CADI MORGANA", "Bu kez hiç acımayacak", [150, 255, 120]), nara: "uzun" },
    ];
  },
  cadi_son(o, s) {
    const c = _yer3(boss_sprite(46, 100), 0, -100, 0, 270), kay = _yer3(boss_sprite(45, 100), 0, -620, 0, 340, { y: -40 });
    return [
      { arena: BOSLUK, sure: 4.4, basla() { s.akt = { c, kay }; }, f(u) { c.erit = Math.min(0.99, u * 1.1); c.gizli = u > 0.9; c.poz = 4; s.parca(rast.uniform(-60, 60), -rast.uniform(0, 260), -100, 0, -260, 0, 1, 34, [0.5, 2, 0.4], 0); }, salla: 0.6, k: [[150, -90, 260], [0, -150, -100], [80, -110, 180], [0, -160, -100], 0.6], soz: [46, "Yenildim... Ama mağaramdaki savaşçıları artık kimse bulamayacak!"], nara: "uzun" },
      { sure: 3, k: [[60, -170, 100], [0, -200, -620], [20, -170, -40], [0, -210, -620], 0.55], soz: ["ben", "O gün ona yardım etseydim... belki onları kurtarabilirdim."] },
      { sure: 2.6, f() { kay.poz = 4; }, k: [[-90, -120, -240], [0, -230, -620], [-50, -150, -330], [0, -240, -620], 0.55], soz: [45, "Her seçimin bir bedeli var. Şimdi yarım kalan işimizi bitirelim."] },
    ];
  },
  iyi_son(o, s) {
    const h = _yer3(kahraman_sprite(o.kostum, 100), 0, 120, Math.PI, 178), kay = _yer3(boss_sprite(45, 100), 0, -240, 0, 330, { y: -10 }), kurt = al(o.stat, "cadi", 0) > 0;
    return [
      { arena: BOSLUK, sure: 4, basla() { s.akt = { h, kay }; }, k: [[330, -120, 120], [0, -150, -80], [210, -140, 60], [0, -160, -120], 0.6], soz: [45, "Yazdığım en iyi hikâye sensin. Kalemi sana bırakıyorum."] },
      { sure: 4.4, f(u, t) { kay.erit = u * 0.99; for (let i = 0; i < 3; i++) s.parca(rast.uniform(-90, 90), -rast.uniform(0, 330), -240, rast.uniform(-40, 40), -200, rast.uniform(20, 160), 1.6, 14, [2, 1.7, 0.8], 0); h.poz = u > 0.6 ? 36 : 0; }, k: [[-160, -80, 330], [0, -190, -200], [-90, -60, 280], [0, -260, -260], 0.62], isik: u => [{ x: 0, y: -260, z: -160, r: 1100, c: [2 * u, 1.7 * u, 0.9 * u] }], soz: ["", "Yaratıcı ışığa karıştı. Altı element ilk kez aynı gökyüzünde buluştu."] },
      { arena: 3, sure: 6, basla() { s.akt = {}; (kurt ? [...SAV3(o).slice(0, 2), o.kostum, SAV3(o)[2], 23] : [o.kostum]).forEach((n, i, L) => s.akt[i] = _yer3(kahraman_sprite(n, 100), (i - (L.length - 1) / 2) * 120, 200, Math.PI, 175)); }, k: [[0, -120, 480], [0, -130, 200], [0, -420, 900], [0, -190, 0], 0.6, 0.72], soz: ["", kurt ? "Mağaradan kurtardığın savaşçılar yanındaydı. Artık kimse yalnız yürümeyecekti." : "Herkes özgürdü. Ama mağaradaki savaşçılardan bir daha haber alınamadı..."], baslik: t => t > 1.5 && yaz("SON", 500, 150, ALTIN, 90, undefined, "baslik") },
    ];
  },
};

Object.assign(Menuler.prototype, {
  sahne_oyna(ad, sonra = null) {
    document.exitPointerLock?.(); Konus.sus(); this.durum = "sahne3"; this.dugmeler = [];
    if (ad === "kurtarma") sonra = () => { this.s3 = null; this.durum = "sahne3"; this.duyuru = ["Savaşçılar kurtuldu! Şimdi Gorm'un sırası.", 4]; this.baslat(); };
    this.sahne3 = new Sahne3(this, ad, sonra);
  },
  /** hikâyede bölüm başı sahneleri; bir oturumda her biri bir kez */
  ara_sahne() {
    if (!this.sahneler || !this.hikaye.acik || this.mod !== "hikaye") return false;
    const g = this.ara_gorulen ??= new Set(), b = this.bolum, k = b === 1 && !g.has("acilis") ? "acilis" : b % 5 === 1 && !g.has("g" + b) ? "gecis" : null;
    if (!k) return false;
    g.add(k === "acilis" ? "acilis" : "g" + b); this.sahne_oyna(k, () => this.baslat()); return true;
  },
});
