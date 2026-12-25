"use strict";
// =====================================================================
//             KARAKTER SESLERİ: konuşma, nara, acı, kükreme
// =====================================================================
// Bilgisayarda Türkçe ses varsa konuşmayı o okur; yoksa ve bütün naralarda oyunun kendi ses üreticisi çalışır.

/** harfleri ağız biçimine çeviren küçük Türkçe ses üreticisi */
const Sentez = {
  // f1, f2, f3, süre (sn), titreşim, hışırtı, hışırtı frekansı, önce sessizlik
  H: {
    a: [750, 1250, 2600, 0.11, 1], e: [520, 1850, 2550, 0.1, 1], ı: [380, 1450, 2400, 0.08, 0.9], i: [290, 2250, 3000, 0.085, 0.9],
    o: [480, 880, 2500, 0.11, 1], ö: [450, 1500, 2300, 0.1, 1], u: [310, 800, 2350, 0.09, 0.9], ü: [290, 1750, 2250, 0.09, 0.9],
    m: [280, 1000, 2200, 0.07, 0.4], n: [280, 1600, 2500, 0.06, 0.4], l: [350, 1300, 2700, 0.06, 0.55], r: [420, 1350, 1750, 0.045, 0.45], y: [290, 2150, 2900, 0.06, 0.55],
    v: [300, 1000, 2200, 0.05, 0.4, 0.05, 3000], z: [300, 1600, 2500, 0.07, 0.3, 0.3, 6500], j: [300, 1700, 2400, 0.08, 0.3, 0.3, 2800],
    s: [300, 1600, 2500, 0.1, 0, 0.5, 6500], ş: [300, 1700, 2400, 0.1, 0, 0.55, 2900], f: [300, 1100, 2200, 0.08, 0, 0.25, 4200], h: [600, 1400, 2500, 0.06, 0.05, 0.25, 1500],
    p: [400, 900, 2200, 0.03, 0, 0.5, 900, 0.05], t: [400, 1700, 2600, 0.03, 0, 0.6, 4500, 0.05], k: [400, 1800, 2400, 0.035, 0, 0.6, 2000, 0.05], ç: [300, 1800, 2500, 0.07, 0, 0.6, 3000, 0.04],
    b: [300, 900, 2200, 0.05, 0.4, 0.1, 900, 0.015], d: [300, 1700, 2600, 0.045, 0.4, 0.12, 4000, 0.015], g: [300, 1700, 2300, 0.05, 0.4, 0.12, 1800, 0.015], c: [300, 1800, 2500, 0.06, 0.35, 0.3, 2900, 0.015],
  },
  /** f0: ses kalınlığı (Hz), boy: gırtlak boyu (küçük = kalın), hiz, sert: pürüz, iniş: perde değişimi */
  uret(metin, { f0 = 125, boy = 1, hiz = 1, sert = 0.05, inis = 0 } = {}) {
    const P = [], s = metin.toLocaleLowerCase("tr").replace(/[âà]/g, "a").replace(/î/g, "i").replace(/û/g, "u");
    for (const h of s) {
      const q = this.H[h];
      if (h === "ğ") { if (P.length) P.at(-1).sure += 0.05; } else if (q) {
        if (q[7]) P.push({ F: P.at(-1)?.F || q, sure: q[7], ses: q[4] ? 0.15 : 0, his: 0, hf: 1000 });
        P.push({ F: q, sure: q[3], ses: q[4], his: q[5] || 0, hf: q[6] || 1000, un: q[4] >= 0.9 });
      } else if (P.length) P.push({ F: P.at(-1).F, sure: ",.!?…".includes(h) ? 0.16 : 0.03, ses: 0, his: 0, hf: 1000 });
    }
    if (!P.length) return new Float32Array(1);
    const son = P.findLastIndex(p => p.un), soru = s.includes("?"), top = P.reduce((a, p) => a + p.sure, 0) / hiz;
    const n = Math.trunc(HZ * (top + 0.08)), v = new Float32Array(n), kare = 110;
    let faz = 0, dal = 0, i = 0, k = 0, kalan = P[0].sure / hiz, perde = f0;
    const F = [P[0].F[0], P[0].F[1], P[0].F[2]], Z = [0, 0, 0, 0, 0, 0, 0, 0], A = [0, 0, 0, 0], B = [0, 0, 0, 0], C = [0, 0, 0, 0], bant = [80, 110, 170, 500], pay = [1, 0.62, 0.3];
    let ses = 0, his = 0;
    while (i < n) {
      const p = P[k], t = i / HZ;
      for (let q = 0; q < 3; q++) F[q] += (p.F[q] - F[q]) * 0.3;
      const f = [F[0] * boy, F[1] * boy, F[2] * boy, Math.min(9500, p.hf)];
      for (let q = 0; q < 4; q++) { const r = Math.exp(-Math.PI * bant[q] / HZ); B[q] = 2 * r * Math.cos(TAU * f[q] / HZ); C[q] = -r * r; A[q] = 1 - B[q] - C[q]; }
      const vurgu = k === son ? (soru ? 1.35 : 1.1) : p.un ? 1.04 : 1;
      perde += (f0 * vurgu * (1.12 - 0.22 * t / top + inis * t / top) * (1 + 0.012 * Math.sin(t * 34)) - perde) * 0.2;
      for (let j = 0; j < kare && i < n; j++, i++) {
        ses += ((k < P.length ? p.ses : 0) - ses) * 0.006; his += (p.his - his) * 0.02;
        faz = (faz + perde * (1 + sert * (Math.random() - 0.5)) / HZ) % 1;
        const g = faz < 0.6 ? Math.sin(faz / 0.6 * Math.PI) ** 2 : 0, ka = (g - dal) * 3.2 + (Math.random() - 0.5) * (0.05 + sert) * ses, x = ka * ses;
        dal = g;
        let y = 0;
        for (let q = 0; q < 3; q++) { const o = A[q] * x * (q ? 6 : 3) + B[q] * Z[q * 2] + C[q] * Z[q * 2 + 1]; Z[q * 2 + 1] = Z[q * 2]; Z[q * 2] = o; y += o * pay[q]; }
        const o = A[3] * (Math.random() - 0.5) * his + B[3] * Z[6] + C[3] * Z[7]; Z[7] = Z[6]; Z[6] = o;
        v[i] = y + o * 0.12;
      }
      kalan -= kare / HZ;
      while (kalan <= 0 && k < P.length - 1) kalan += P[++k].sure / hiz;
      if (kalan <= 0) p.ses = p.his = 0;
    }
    let mx = 1e-6;
    for (let q = 0; q < n; q++) mx = Math.max(mx, Math.abs(v[q]));
    for (let q = 0; q < n; q++) v[q] = Math.tanh(v[q] / mx * 1.6) * 17000 * Math.min(1, (n - q) / 400);
    return v;
  },
};

const KADIN = /Cadı|Yaşlı|Kızı|Pembe|Anası|Kraliçe|Athena/;
// savaş ortasında söylenenler: elementlere, tanrılara ve Kayra'ya göre
const LAF = [
  ["Yan!", "Ateş seni bekliyor!", "Külün bile kalmayacak!", "Sıcak mı geldi?"],
  ["Boğulacaksın!", "Dalga geliyor!", "Derinlere hoş geldin!", "Islanmaktan korkma!"],
  ["Ezileceksin!", "Toprak seni yutacak!", "Kaya gibiyim!", "Altındaki yere dikkat et!"],
  ["Rüzgâra karşı duramazsın!", "Savrul!", "Beni yakalayamazsın!", "Nefesin mi kesildi?"],
  ["Don!", "Kış geldi!", "Kıpırdama, buz tutarsın!", "Üşüdün mü?"],
  ["Çarpıl!", "Şimşekten hızlı mısın?", "Gök gürlüyor!", "Tüylerin diken diken oldu mu?"],
];
const LAF_TANRI = ["Ölümlü, haddini bil!", "Tanrılar affetmez!", "Bu gücü taşıyamazsın!", "Diz çök!", "Göklerin öfkesi bu!"];
const LAF_KAYRA = ["Bu satırı ben yazdım.", "Sonunu biliyorum.", "Kalemim durmadı.", "Hâlâ ayakta mısın? Güzel."];
const LAF_OFKE = ["Yeter artık!", "Şimdi beni kızdırdın!", "Oyun bitti!", "Bunu ödeyeceksin!", "Gerçek gücümü gör!"];
const LAF_KAHRAMAN = ["Buradayım!", "Daha bitmedi!", "Hadi bakalım!", "Bu kadar mı?"];

const Konus = {
  kim: null, onem: 0, soz: null, kaynak: null, bitis: 0, t: 0, laf_t: 6, inle_t: 0, haykir_t: 0, _onbellek: new Map(), kisiler: {},
  acik() { return !!oyun && oyun.konusma > 0 && (!window.TEST || !!window.TEST_SES); },
  mesgul() { return this.kim !== null; },

  /** her karakterin kendi sesi: perde, hız, gırtlak */
  kahraman(k) {
    return this.kisiler["k" + k] ??= (() => {
      const kd = KADIN.test(KARAKTER[k][0]), iri = KARAKTER[k][5].includes("iri"), u = (k * 7 % 11) / 10;
      return { ad: kahraman_sprite(k).ad, kadin: kd, perde: iri ? 0.6 : kd ? 1.35 + u * 0.15 : 0.95 + u * 0.3, hiz: iri ? 0.95 : 1.08 + u * 0.14, f0: iri ? 85 : kd ? 210 + u * 25 : 115 + u * 40, boy: iri ? 0.86 : kd ? 1.16 : 1, dev: false, no: k, iri, e: 0 };
    })();
  },
  boss(n) {
    return this.kisiler["b" + n] ??= (() => {
      const b = BOSLAR[n], kd = KADIN.test(b.ad), u = (n * 5 % 7) / 6, buyuk = b.tur >= 4 || b.tur === 3;
      const pr = n === 45 ? 0.45 : [0.95, 0.8, 0.88, 0.55, 0.5, 0.55][b.tur] ?? 0.5;
      return { ad: boss_sprite(n, 100).ad, kadin: kd, perde: kd ? 0.95 + u * 0.2 : Math.max(0.1, pr + u * 0.14 - 0.05), hiz: n === 45 ? 0.82 : buyuk ? 0.9 + u * 0.08 : 1.02 + u * 0.1, f0: kd ? 175 : buyuk ? 72 + u * 14 : 100 + u * 25, boy: kd ? 1.06 : buyuk ? 0.8 : 0.92, dev: buyuk, no: n, dusman: true, e: b.e };
    })();
  },

  ses_sec(kadin) {
    if (!window.speechSynthesis) return null;
    const L = speechSynthesis.getVoices().filter(v => /^tr\b/i.test(v.lang.replace("_", "-")));
    const puan = v => (/Emel|Seda|Filiz|Yelda|female|kadın/i.test(v.name) === kadin ? 4 : 0) + (v.localService ? 1 : 0);
    return L.sort((a, b) => puan(b) - puan(a))[0] || null;
  },

  /** onem: 0 savaş lafı (konuşan varsa susar), 1 nara / öfke, 2 sahne */
  de(metin, kisi, onem = 2) {
    if (oyun?.dil !== "tr") { if (onem > 0) Kayitli.cal(kisi, "kisa", 0.6); return; }  // sesli konuşma yalnızca Türkçe
    if (!this.acik() || !_ses || (this.mesgul() && onem <= this.onem && onem < 2)) return;
    this.sus();
    metin = metin.replace(/[·—]/g, ",");
    this.kim = kisi.ad; this.onem = onem; this.t = 0;
    this.bitis = 1.2 + metin.length * 0.1 / kisi.hiz;       // tarayıcı haber vermezse
    if (kisi.dev && onem > 0) this.kukre(kisi.f0, 0.5, 0.35);
    const ses = this.ses_sec(kisi.kadin);
    if (!ses || this.bozuk) return this.uret_ve_cal(metin, kisi);
    const s = this.soz = new SpeechSynthesisUtterance(metin);
    s.voice = ses; s.lang = ses.lang; s.pitch = kisi.perde; s.rate = kisi.hiz; s.volume = oyun.konusma / 100;
    s.onstart = () => { s.basladi = true; };
    s.onend = () => { if (this.soz === s) this.bitir(); };
    s.onerror = e => { if (this.soz !== s || ["canceled", "interrupted"].includes(e.error)) return; this.soz = null; this.bozuk = true; this.uret_ve_cal(metin, kisi); };
    speechSynthesis.speak(s);
    s.metin = metin; s.kisi = kisi;
  },
  uret_ve_cal(metin, kisi) {
    const v = this.tampon(metin, { f0: kisi.f0, boy: kisi.boy, hiz: kisi.hiz * 0.95, sert: kisi.dev ? 0.22 : 0.05 });
    this.bitis = this.t + v.duration + 0.1;
    this.kaynak = this.cal(v, 1, kisi.dev);
  },
  tampon(metin, a) {
    const k = metin + JSON.stringify(a);
    let v = this._onbellek.get(k);
    if (!v) {
      if (this._onbellek.size > 60) this._onbellek.delete(this._onbellek.keys().next().value);
      this._onbellek.set(k, v = _tampon(Sentez.uret(metin, a)));
    }
    return v;
  },
  /** yanki: büyük bosslar ve tanrılar yankılı duyulur */
  cal(tampon, guc = 1, yanki = false) {
    const k = _ses.createBufferSource(), g = _ses.createGain();
    k.buffer = tampon; g.gain.value = guc * oyun.konusma / 100;
    k.connect(g).connect(_ses.destination);
    if (yanki) {
      const d = _ses.createDelay(0.5), e = _ses.createGain();
      d.delayTime.value = 0.13; e.gain.value = 0.3;
      g.connect(d).connect(e).connect(_ses.destination);
      k.onended = () => setTimeout(() => { g.disconnect(); d.disconnect(); e.disconnect(); }, 400);
    }
    k.start();
    return k;
  },
  /** boğazdan gelen gürleme */
  kukre(f0, sure = 0.8, guc = 0.6) {
    if (!this.acik() || !_ses || _ses.state !== "running") return;
    const k = "kukre" + Math.round(f0) + sure;
    let v = this._onbellek.get(k);
    if (!v) this._onbellek.set(k, v = this.tampon("oaa" + "a".repeat(Math.round(sure * 7)) + "ı", { f0: f0 * 0.7, boy: 0.68, sert: 0.75, inis: -0.3 }));
    this.cal(v, guc, true);
  },
  /** kısa nara ya da inleme; konuşmayı bölmez */
  nara(metin, kisi, guc = 0.7) {
    if (!this.acik() || !_ses || _ses.state !== "running" || this.inle_t > 0 || this.kim === kisi.ad) return;
    this.inle_t = 0.35;
    if (Math.random() < 0.4 && Kayitli.cal(kisi, "kisa", guc)) return;
    this.cal(this.tampon(metin, { f0: kisi.f0 * 1.25, boy: kisi.boy, hiz: 1.15, sert: kisi.dev ? 0.4 : 0.16, inis: -0.45 }), guc, kisi.dev);
  },

  /** kayıttan savaş narası; konuşma varken araya girmez */
  haykir(kisi, tip = "uzun", guc = 0.8) {
    if (this.mesgul() || this.haykir_t > 0) return false;
    this.haykir_t = 1.1;
    return !!Kayitli.cal(kisi, tip, guc);
  },

  bitir() { this.kim = this.soz = this.kaynak = null; this.onem = 0; },
  sus() {
    if (!this.mesgul()) return;
    if (this.soz) { this.soz = null; speechSynthesis.cancel(); }
    if (this.kaynak) try { this.kaynak.stop(); } catch { /* zaten bitti */ }
    this.bitir();
  },
  guncelle(dt) {
    this.inle_t -= dt; this.haykir_t -= dt;
    if (_ses && !Kayitli.basladi) Kayitli.hazirla();
    if (this.mesgul()) {
      this.t += dt;
      const s = this.soz;
      if (s && !s.basladi && this.t > 2.5) {                // ses motoru yanıt vermedi: kendi sesimizle söyle
        this.soz = null; this.bozuk = true; speechSynthesis.cancel();
        this.uret_ve_cal(s.metin, s.kisi);
      } else if (this.t > this.bitis + (s ? 3 : 0)) this.sus();
    }
    const konusuyor = this.mesgul() && (!this.soz || this.soz.basladi);
    U3.konusan = this.kim;
    U3.agiz = konusuyor ? 0.15 + 0.85 * Math.abs(Math.sin(this.t * 13) * Math.sin(this.t * 7.3 + 1)) : 0;
  },

  /** savaşta arada bir laf atar */
  laf(dt, o) {
    if (!this.acik() || !o.boslar.length || (this.laf_t -= dt) > 0) return;
    this.laf_t = rast.uniform(8, 14);
    if (Math.random() < 0.2 && this.haykir(this.kahraman(o.kostum))) return;
    if (Math.random() < 0.25) return this.de(rast.choice(LAF_KAHRAMAN), this.kahraman(o.kostum), 0);
    const n = rast.choice(o.boslar).n, b = BOSLAR[n];
    if (Math.random() < 0.45 && this.haykir(this.boss(n))) return;
    this.de(rast.choice(n === 45 ? LAF_KAYRA : b.tur === 5 ? LAF_TANRI : LAF[b.e % 6]), this.boss(n), 0);
  },
};
if (window.speechSynthesis) { speechSynthesis.getVoices(); addEventListener("pagehide", () => speechSynthesis.cancel()); }
