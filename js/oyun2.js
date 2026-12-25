"use strict";
// =====================================================================
//   2. OYUN: aynı oyun, yalnız 1. şahıs. Kendi kaydı vardır; 1. oyunun
//   kaydına dokunmaz (yalnız dil, ses ve tuş ayarlarını ilk açılışta alır).
// =====================================================================
Kayit.AD = "elementlere_karsi_kayit2";
window.ESKI_KAYIT = null;
if (!localStorage.getItem(Kayit.AD)) try {
  const v = JSON.parse(localStorage.getItem("elementlere_karsi_kayit") || "null"), k = ["dil", "tuslar_ata", "kol_ata", "tuslar_s", "kol_s", "hassas", "kol_hiz", "kol_yardim", "kol_ters", "titresim", "ses", "muzik", "konusma", "sayilar_acik", "kontrol"], a = v && Object.fromEntries(k.filter(q => q in v).map(q => [q, v[q]]));
  if (a) window.ESKI_KAYIT = a;
} catch { /* kayıt okunamadı: temiz başla */ }
G2.mobil = Dokun.telefon();
KALITE[2][1].msaa = 2;                                      // dokulu yüzeylerde iki örnek yeter; kazanılan süre ışığa gider
if (G2.mobil) { KALITE[0][1].olcek = 0.62; KALITE[1][1].olcek = 0.8; KALITE[1][1].msaa = 0; }

const TANRI_ARENA = [5, 8, 1, 16, 0, 10, 2, 4, 12, 7, 15, 9, 13, 14, 11];
{
  const P = Menuler.prototype, kur0 = P.sahis_baslat, onar0 = P.hikaye_onar, bitti0 = P.sahis_bitti, ana0 = P.ana_ciz, geri0 = P.geri, yenildi0 = P.sahis_yenildi;
  P.hikaye_onar = function () { onar0.call(this); this.hikaye.gorus = 1; };
  P.sahis_mi = () => true;
  P.mod_sec = function (m) { this.mod = m; this.gorus_ = 1; this.git(m === "hikaye" && this.hikaye.acik ? "bolumler" : "zorluk"); };
  P.gorus_sec = function () { this.gorus_ = 1; this.git("zorluk"); };
  P.hikaye_ac = function (z) { this.say("hikaye"); this.hikaye = { acik: true, gorus: 1, zorluk: z, bolum: 1, cadi: 0 }; this.bolum = 1; this.savas_akisi = true; this.sakla(); this.git("kostum"); };
  P.geri = function () { if (this.durum === "zorluk") this.durum = "modlar"; else geri0.call(this); };
  /** bütün modlar birinci şahıs */
  P.sahis_baslat = function () {
    if (this.mod === "hikaye" && !this.hikaye.acik) this.hikaye = { acik: true, gorus: 1, zorluk: this.zorluk, bolum: Math.max(1, Math.min(30, this.bolum)), cadi: 0 };
    if (this.mod === "hikaye" || this.mod === "kayra") return kur0.call(this);
    if (!this.acik_mi(this.kostum)) this.kostum = this.bedava();
    this.kullanilabilir(); this.yol = null; this.yatan = []; this.tehlikeler = []; this.boslar = []; this.d.salla = 0; this.koru = 0;
    if (this.mod === "tanri") { this.bolum = 31 + this.tanri; return this.sahis_kur([this.bolum - 1], TANRI_ARENA[this.tanri % 15], {}, "boss_giris"); }
    if (this.mod === "extrem") { this.bolum = 30; this.sahis_kur([4, 9, 14, 19, 24, 29], 17, { sert: 0.34, extrem: 1 }, "boss_giris"); return; }
    this.bolum = 1 + this.rakip; this.sahis_kur([this.rakip], this.harita, {}, "boss_giris");
  };
  P.sahis_yenildi = function () { if (this.mod === "extrem" || this.mod === "tanri" || this.mod === "pvp" || this.mod === "yaratici") { this.say("olum"); this.durum = "kaybettin"; this.sakla(); return; } yenildi0.call(this); };
  P.sahis_bitti = function () {
    if (this.mod === "tanri") { document.exitPointerLock?.(); this.kazandi(); this.s3 = null; if (this.durum === "sonuc" && this.tanri) { this.duyuru = [this.mesaj, 4]; this.baslat(); } return; }
    bitti0.call(this);
  };
  P.ana_ciz = function () { ana0.call(this); const t = this.saat_t; panel([668, 108, 186, 34], [58, 14, 10], 235, [255, 150, 70], 17, 2); yaz(Secim.yazi(3), 761, 125, [255, 226, 170].map(v => Math.min(255, v + 18 * Math.sin(t * 2.4))), 17, undefined, true, 170); };

  /** menülerin arkasında gerçek arena; ana menüde kahraman ve sıradaki tanrı */
  const fon0 = P.arka_plan; P.arka_plan = function (sade, icerik) {
    if (this.durum === "harita" || !G2.hazir) return fon0.call(this, sade, icerik);
    const t = this.saat_t, ana = !!icerik, A = S3.arena(10), L = []; S3.kur?.(); this.fon_a ??= {};
    if (ana) {
      const k = mod(Math.trunc(t / 3.6), 15), p = mod(t, 3.6) / 3.6, koy = (ad, g, ek) => { const a = this.fon_a[ad]; const y = a && a.g.ad === g.ad ? a : (this.fon_a[ad] = { x: 0, y: 0, z: 0, yon: 0, poz: 0 }); return Object.assign(y, { g }, ek); };
      const h = koy("k", kahraman_sprite(this.kostum, 100), { x: -176, z: 0, yon: 0.32, boy: 212, poz: mod(t, 7) > 6 ? 4 : 0 }), b = koy("b", boss_sprite(30 + k, 100), { x: 190, z: -34, yon: -0.36, boy: 240, alfa: Math.min(1, p * 9, (1 - p) * 9) });
      for (const q of [h, b]) if (G2.kisi(q.g.ad).parca.flatMap(m => [m.doku, m.nr]).filter(Boolean).map(a => G2.doku(a).hazir).every(Boolean)) L.push(q);
    }
    const s = Math.sin(t * 0.21); S3.kamera(s * 16, -128, 470, Math.PI + s * 0.028, 0.02, 0, 0.46); S3.isiklar = []; S3.isiklar.push({ x: -260, y: -230, z: 150, r: 460, c: r1(renk(KARAKTER[this.kostum][4])).map(v => v * 0.45) }, { x: 270, y: -230, z: 130, r: 460, c: TANRI_RENK[mod(Math.trunc(t / 3.6), 15)].map(v => v / 255 * 0.45) });
    S3.basla(A, L.map(q => S3.aktor(q, 1 / 60)), { karart: ana ? 0 : 0.35 }); S3.fx_bas(); M.sahne_bitir(S3.gunes(), undefined, 0, 0, [], 0, undefined, null, 0.6, 1.1, 0, ana ? 1 : 0.8);
  };

  // el ışıkları yeni kol duruşunun avucunda
  const ef0 = S3.el_efekti; S3.el_efekti = function (f) { return ef0.call(this, q => { const n0 = q.nokta; q.nokta = function (x, y, z, r, ...k) { return z === 62 || z === 70 ? n0.call(this, x * 0.96, y + 5, z, r * 0.62, ...k) : z === 74 ? n0.call(this, x, y + 4, z, r * 0.42, ...k) : n0.call(this, x, y, z, r, ...k); }; try { f(q); } finally { delete q.nokta; if (q.nokta !== n0) q.nokta = n0; } }); };

  // altı efendi birden: canları bölüşülür, saldırıları sıraya girer
  const Y0 = Sahis.prototype.dusman; Sahis.prototype.dusman = function (n, x, z, ek = {}) {
    const b = Y0.call(this, n, x, z, ek); if (!ek.extrem) return b; const i = [4, 9, 14, 19, 24, 29].indexOf(n), a = (i - 2.5) * 0.42; b.can = b.maks = Math.trunc(3200 * this.zorluk[1]); b.x = Math.sin(a) * 760; b.z = 260 - Math.cos(a) * 900; b.bekle = 1.6 + i * 0.9; return b;
  };

  // savaş, bütün dokular hazır olunca açılır: ilk karede düz renkli karakter görünmez
  const kur1 = P.sahis_kur; P.sahis_kur = function (b, a, ek, giris) { for (const n of b) G2.kisi("boss" + n)?.parca.forEach(m => { if (m.doku) G2.doku(m.doku); if (m.nr) G2.doku(m.nr); }); return kur1.call(this, b, a, ek, giris); };
}
