"use strict";
// =====================================================================
//     KARAKTER SESLERİ: konuşma, nara, acı, kükreme
//     Bütün insan sesleri gerçek kayıtlardır (kayit_ses.js); üretilmiş ses yoktur.
// =====================================================================
const KADIN = /Cadı|Yaşlı|Kızı|Pembe|Anası|Kraliçe|Athena/;
const LAF_OFKE = ["Yeter artık!", "Şimdi beni kızdırdın!", "Oyun bitti!", "Bunu ödeyeceksin!", "Gerçek gücümü gör!"];

const Konus = {
  kim: null, kisi: null, onem: 0, bitis: 0, kalan: 0, t: 0, laf_t: 6, inle_t: 0, haykir_t: 0, kisiler: {},
  acik() { return !!oyun && oyun.konusma > 0 && (!window.TEST || !!window.TEST_SES); },
  mesgul() { return this.kim !== null; },

  /** her karakterin kendi sesi; biçimi Kayitli.bicim_ içinde */
  kahraman(k) { return this.kisiler["k" + k] ??= { ad: kahraman_sprite(k).ad, kadin: KADIN.test(KARAKTER[k][0]), iri: KARAKTER[k][5].includes("iri"), dev: false, no: k, e: 0 }; },
  boss(n) { return this.kisiler["b" + n] ??= (b => ({ ad: boss_sprite(n, 100).ad, kadin: KADIN.test(b.ad), dev: b.tur >= 3, no: n, dusman: true, e: b.e }))(BOSLAR[n]); },

  /** ekrandaki sözle birlikte karakterin kaydı çalar. onem: 0 savaş, 1 öfke / ulti, 2 sahne */
  de(metin, kisi, onem = 2) {
    if (!this.acik() || kisi.sessiz || (this.mesgul() && onem <= this.onem && onem < 2)) return;
    this.sus();
    const tr = oyun.dil === "tr", s = Kayitli.cal(kisi, tr && metin.length > 14 ? "uzun" : "kisa", 0.85);   // uzun konuşma yalnızca Türkçede
    if (!s) return;
    this.kim = kisi.ad; this.kisi = kisi; this.onem = onem; this.t = 0; this.bitis = s; this.kalan = tr ? Math.min(4.5, metin.length * 0.055) - s : 0;
  },
  /** bossun öfke kükremesi: kaydın yavaş ve kalın hâli */
  kukre(kisi, guc = 0.9) { return Kayitli.cal(kisi, "uzun", guc, -1, 0.74); },
  /** vuruş ve acı sesi; konuşmayı bölmez */
  nara(kisi, guc = 0.7, tip = "kisa") {
    if (this.inle_t > 0 || this.kim === kisi.ad) return;
    this.inle_t = 0.6; Kayitli.cal(kisi, tip, guc);
  },
  /** savaş narası; konuşma varken araya girmez */
  haykir(kisi, tip = "uzun", guc = 0.8) {
    if (this.mesgul() || this.haykir_t > 0) return false;
    this.haykir_t = 1.1;
    return !!Kayitli.cal(kisi, tip, guc);
  },

  bitir() { this.kim = this.kisi = null; this.onem = this.kalan = 0; },
  sus() { if (this.mesgul()) { Kayitli.kes(); this.bitir(); } },
  guncelle(dt) {
    this.inle_t -= dt; this.haykir_t -= dt;
    if (_ses && !Kayitli.basladi) Kayitli.hazirla();
    if (this.mesgul() && (this.t += dt) > this.bitis) {
      const s = this.kalan > 0.8 ? Kayitli.cal(this.kisi, "uzun", 0.8) : 0;
      if (s) { this.t = 0; this.bitis = s; this.kalan -= s; } else this.bitir();
    }
    U3.konusan = this.kim;
    U3.agiz = this.mesgul() ? 0.15 + 0.85 * Math.abs(Math.sin(this.t * 13) * Math.sin(this.t * 7.3 + 1)) : 0;
  },
  /** savaşta arada bir haykırır */
  laf(dt, o) {
    if (!this.acik() || !o.boslar.length || (this.laf_t -= dt) > 0) return;
    this.laf_t = rast.uniform(7, 13);
    this.haykir(Math.random() < 0.35 ? this.kahraman(o.kostum) : this.boss(rast.choice(o.boslar).n), Math.random() < 0.6 ? "uzun" : "kisa");
  },
};
