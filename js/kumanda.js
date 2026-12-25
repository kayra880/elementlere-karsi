"use strict";
// =====================================================================
//                 TUŞ ATAMA ve OYUN KOLU (gamepad)
// =====================================================================
// eylem: [ad, oyunun içindeki karşılığı, klavye/fare (en çok 2), oyun kolu (en çok 2)]
// klavye kodları TUS ile aynı; 331-333 fare düğmeleri. Kol kodları: 0-16 düğmeler, 20-23 sol çubuk (sol, sağ, yukarı, aşağı)
const EYLEM = {
  sol: ["Sola yürü", 0, [97, 302], [20]],
  sag: ["Sağa yürü", 0, [100, 303], [21]],
  asagi: ["Hızlı düş / dalış", 0, [115, 301], [23, 13]],
  zipla: ["Zıpla / uç", TUS.SPACE, [32, 119], [0]],
  egil: ["Eğil / kay", 0, [310, 99], [6]],
  siyril: ["Sıyrıl / yuvarlan", TUS.LSHIFT, [312], [1]],
  yumruk: ["Yumruk", TUS.f, [102], [2]],
  tekme: ["Tekme", TUS.e, [101], [3]],
  ates: ["Ateş et", 0, [331], [7]],
  y1: ["1. yetenek", TUS.n1, [49], [14]],
  y2: ["2. yetenek", TUS.n2, [50], [12]],
  y3: ["3. yetenek", TUS.n3, [51], [15]],
  y4: ["Ulti", TUS.n4, [52], [5]],
  guc: ["Karakter gücü", TUS.r, [114, 333], [4]],
  duraklat: ["Duraklat", TUS.ESCAPE, [112], [9]],
};
const EYLEMLER = Object.keys(EYLEM);

// klavyedeki kalan tuşlar
Object.assign(_KOD, { ControlRight: 310, ShiftRight: 312, Tab: 341, CapsLock: 342, AltLeft: 343, AltRight: 344, Backspace: 345, Delete: 346, Insert: 347, Home: 348, End: 349, PageUp: 350, PageDown: 351,
  Backquote: 352, Minus: 353, Equal: 354, BracketLeft: 355, BracketRight: 356, Backslash: 357, Semicolon: 358, Quote: 359, Comma: 360, Period: 361, Slash: 362, IntlBackslash: 363,
  NumpadAdd: 364, NumpadSubtract: 365, NumpadMultiply: 366, NumpadDivide: 367, NumpadDecimal: 368 });
const TUS_AD = { 32: "Boşluk", 13: "Enter", 27: "Esc", 300: "↑", 301: "↓", 302: "←", 303: "→", 310: "Ctrl", 312: "Shift", 314: "Num Enter", 331: "Sol tık", 332: "Orta tık", 333: "Sağ tık",
  341: "Tab", 342: "Caps Lock", 343: "Alt", 344: "Alt Gr", 345: "Geri silme", 346: "Delete", 347: "Insert", 348: "Home", 349: "End", 350: "Page Up", 351: "Page Down",
  352: "\"", 353: "*", 354: "-", 355: "Ğ", 356: "Ü", 357: ",", 358: "Ş", 359: "İ", 360: "Ö", 361: "Ç", 362: ".", 363: "<", 364: "Num +", 365: "Num −", 366: "Num ×", 367: "Num ÷", 368: "Num ," };
const KOL_AD = {
  xbox: ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "Back", "Start", "L3", "R3", "D-pad ↑", "D-pad ↓", "D-pad ←", "D-pad →", "Xbox"],
  ps: ["✕", "○", "□", "△", "L1", "R1", "L2", "R2", "Share", "Options", "L3", "R3", "Yön ↑", "Yön ↓", "Yön ←", "Yön →", "PS"],
  cubuk: { 20: "Sol çubuk ←", 21: "Sol çubuk →", 22: "Sol çubuk ↑", 23: "Sol çubuk ↓" },
};
// 1. şahıs: ayrı tuş düzeni
const EYLEM_S = {
  ileri: ["İleri", 0, [119, 300], [22]],
  geri: ["Geri", 0, [115, 301], [23]],
  sol: ["Sola", 0, [97, 302], [20]],
  sag: ["Sağa", 0, [100, 303], [21]],
  zipla: ["Zıpla (havada: çift zıpla)", 0, [32], [0]],
  egil: ["Eğil / kay", 0, [310, 99], [6]],
  siyril: ["Sıyrıl", 0, [312], [1]],
  ates: ["Ateş et", 0, [331], [7]],
  run: ["Rün çiz (basılı tut)", 0, [333], [4]],
  yumruk: ["Yumruk / karşıla", 0, [102], [2]],
  tekme: ["Tekme", 0, [101], [3]],
  guc: ["Karakter gücü", 0, [114], [5]],
  hedef: ["Bossa dön", 0, [113], [11]],
  duraklat: ["Duraklat", 0, [112], [9]],
};
const varsayilan3 = i => Object.fromEntries(Object.keys(EYLEM_S).map(e => [e, EYLEM_S[e][i].slice()]));
const varsayilan = i => Object.fromEntries(EYLEMLER.map(e => [e, EYLEM[e][i].slice()]));

const Kumanda = {
  /** kayıttan gelen bozuk ya da eksik atamaları onarır */
  onar(o) {
    const tus = k => k >= 13 && k < 400 && k !== 27 && k !== 320, kol = k => k >= 0 && k <= 23;
    for (const [ad, i, gecer] of [["tuslar_ata", 2, tus], ["kol_ata", 3, kol], ["tuslar_s", 2, tus], ["kol_s", 3, kol]]) {
      const v = (ad.endsWith("_s") ? varsayilan3 : varsayilan)(i);
      for (const e of Object.keys(v)) if (Array.isArray(o[ad]?.[e])) v[e] = o[ad][e].filter(k => Number.isInteger(k) && gecer(k)).slice(0, 2);
      o[ad] = v;
    }
  },
  /** klavye/fare kodunun eylemi */
  bul(k) {
    if (!k) return null;
    const A = oyun.tuslar_ata;
    for (const e of EYLEMLER) if (A[e].includes(k)) return e;
    return k === 27 ? "duraklat" : k === 300 ? "zipla" : null;     // Esc her zaman duraklatır
  },
  // 1. şahıs karşılıkları
  bul3(k) { for (const e in EYLEM_S) if (oyun.tuslar_s[e].includes(k)) return e; return k === 27 ? "duraklat" : null; },
  basili3(e) { return Kol.aktif && oyun.kol_s[e].some(k => Kol.simdi[k]) || oyun.tuslar_s[e].some(k => k > 330 && k < 334 ? girdi.fareler[k - 331] : girdi.tuslar[k]); },
  ad3(e) { const L = Kol.aktif ? oyun.kol_s[e].map(k => Kol.dugme_adi(k)) : oyun.tuslar_s[e].map(k => this.tus_adi(k)); return L[0] || "—"; },
  basili(e) {
    if (Kol.basili(e)) return true;
    const fare = oyun.kontrol === "wasd";
    return oyun.tuslar_ata[e].some(k => k > 330 && k < 334 ? fare && girdi.fareler[k - 331] : girdi.tuslar[k]) || e === "zipla" && !!girdi.tuslar[300] && this.bul(300) === "zipla";
  },
  tus_adi(k) { return TUS_AD[k] ?? (k > 32 && k < 128 ? String.fromCharCode(k).toLocaleUpperCase("en") : "?"); },
  /** ekrandaki ipuçları için: eylemin şu anki tuşu (kol kullanılıyorsa kol düğmesi) */
  ad(e, hepsi = false) {
    const L = Kol.aktif ? oyun.kol_ata[e].map(k => Kol.dugme_adi(k)) : oyun.tuslar_ata[e].map(k => this.tus_adi(k));
    return L.length ? (hepsi ? L.join(" / ") : L[0]) : "—";
  },
  /** hazır metinlerdeki varsayılan tuş adlarını güncel atamalarla değiştirir */
  metin(s) {
    return s.replace(/Ctrl {2}\(ya da C\)/, () => this.ad("egil", true)).replace(/Ctrl|Boşluk|Shift|\bS(?= (?:basılı|ile))/g, k => this.ad({ Ctrl: "egil", Boşluk: "zipla", Shift: "siyril", S: "asagi" }[k]));
  },
  /** yeni atama; tuş başka bir eylemdeyse ikisi yer değiştirir */
  ata(o, ad, e, yer, k) {
    const A = o[ad], eski = A[e][yer];
    if (A[e].includes(k)) { if (eski !== k && eski != null) A[e].reverse(); return o.sakla(); }
    for (const d of Object.keys(A)) {
      const i = A[d].indexOf(k);
      if (i >= 0) eski != null ? A[d][i] = eski : A[d].splice(i, 1);
    }
    A[e][Math.min(yer, A[e].length)] = k;
    o.sakla();
  },
};

/** oyun kolu: her karede okunur, basılan düğmeler oyunun olaylarına çevrilir */
const Kol = {
  aktif: false, var_: false, ps: false, once: new Uint8Array(24), simdi: new Uint8Array(24), sag: [0, 0], nis: null, dolu_t: 0, t_bit: 0, t_guc: 0, tekrar: 0, ses_t: 0, no: 0,
  dugme_adi(k) { return KOL_AD.cubuk[k] ?? (this.ps ? KOL_AD.ps : KOL_AD.xbox)[k] ?? "Düğme " + k; },
  basili(e) { return this.aktif && oyun.kol_ata[e].some(k => this.simdi[k]); },
  oku(dt) {
    let P = null;
    try { P = typeof Dokun !== "undefined" && Dokun.acik() ? [Dokun.pad] : [...(navigator.getGamepads?.() || [])].filter(p => p && p.connected); } catch { return; }   // izin verilmeyen sayfa
    this.var_ = P.length > 0;
    [this.once, this.simdi] = [this.simdi, this.once];
    this.simdi.fill(0);
    if (!this.var_) {                                       // kol çıktı ya da pili bitti: savaş kendiliğinden durur
      if (this.aktif && ["sahis", "oyun"].includes(oyun.durum)) olaylar.push({ type: OLAY.KEYDOWN, key: TUS.ESCAPE, kol: true });
      this.aktif = false; return;
    }
    const p = P.find(q => q.index === this.no && q.buttons.some(b => b.pressed)) || P.find(q => q.buttons.some(b => b.pressed)) || P.find(q => q.index === this.no) || P[0];
    this.no = p.index; this.p = p;
    this.ps = /054c|dualshock|dualsense|playstation/i.test(p.id) || p.id === "Wireless Controller";
    p.buttons.slice(0, 17).forEach((b, i) => { this.simdi[i] = b.pressed || b.value > 0.4 ? 1 : 0; });
    const [lx = 0, ly = 0, rx = 0, ry = 0] = p.axes;
    const es = 0.38;                                        // ölü bölge
    this.simdi[20] = lx < -es; this.simdi[21] = lx > es; this.simdi[22] = ly < -0.55; this.simdi[23] = ly > 0.55;
    this.sag = Math.hypot(rx, ry) > 0.28 ? [rx, ry] : [0, 0];
    if (this.sag[0] || this.sag[1] || this.simdi.some(v => v)) { if (!this.aktif) ses_ac(); this.aktif = true; }
    if (this.aktif) { const s3 = oyun.durum === "sahis"; this.olaylar(dt); if (!s3) this.once.set(this.simdi); }   // menüde sayılan basış savaşta bir daha sayılmaz
  },
  yeni(k) { return this.simdi[k] && !this.once[k]; },
  /** 1. şahıs bakışı: yuvarlak ölü bölge, ince ayar için eğri; çubuk sonuna dayanınca dönüş hızlanır */
  bakis3(dt) {
    const [, , x = 0, y = 0] = this.p?.axes || [], u = Math.min(1, Math.hypot(x, y)), e = 0.13;
    if (u < e) { this.dolu_t = 0; return [0, 0, 0]; }
    this.dolu_t = u > 0.94 ? Math.min(1, this.dolu_t + dt * 2.6) : 0;
    const g = ((u - e) / (1 - e)) ** 1.7 * (1 + this.dolu_t * 0.5), h = Math.hypot(x, y); return [x / h * g, y / h * g, u];
  },
  olaylar(dt) {
    const o = oyun, d = o.durum, tus = k => olaylar.push({ type: OLAY.KEYDOWN, key: k, kol: true });
    if (o.atanan) {
      const k = this.simdi.findIndex((v, i) => v && !this.once[i]);
      if (k < 0) return;
      if (o.atanan[0].startsWith("kol")) { Kumanda.ata(o, o.atanan[0], o.atanan[1], o.atanan[2], k); efekt_sesi("al", o.ses); }
      o.atanan = null;
      return;
    }
    if (d === "sahis") return;                              // 1. şahıs kolu kendisi okur
    if (d === "sahne3" && !o.dugmeler.length) { if (this.yeni(0)) tus(TUS.RETURN); if (this.yeni(9)) tus(TUS.ESCAPE); return; }
    if (d === "oyun") {
      for (const e of EYLEMLER) if (EYLEM[e][1] && o.kol_ata[e].some(k => this.yeni(k))) tus(EYLEM[e][1]);
      return;
    }
    if (["diyalog", "thor", "giris"].includes(d)) {
      if (this.yeni(0)) tus(TUS.RETURN);
      if ((this.yeni(1) || this.yeni(9)) && d === "giris") tus(TUS.ESCAPE);
      return;
    }
    // menüler: çubuk ya da yön tuşları seçimi gezdirir, A seçer, B geri
    if (this.yeni(1) || (this.yeni(9) && d === "duraklat")) return tus(TUS.ESCAPE);
    const R = [...o.dugmeler.map(q => q[0]), ...(d === "yetenek" ? dizi(o.kutular).filter(q => dolu(o.y_acik(q[1]))).map(q => q[0]) : [])];
    if (!R.length) return;
    const bas = (dg, tip) => olaylar.push({ type: tip, button: dg, pos: girdi.fare.slice(), kol: true });
    const ic = R.find(r => r.collidepoint(girdi.fare));
    if (!ic) girdi.fare = R[0].center.slice();
    else if (this.yeni(0)) { bas(1, OLAY.MOUSEBUTTONDOWN); bas(1, OLAY.MOUSEBUTTONUP); }
    else if (this.yeni(2)) bas(3, OLAY.MOUSEBUTTONDOWN);
    const x = (this.simdi[21] || this.simdi[15]) - (this.simdi[20] || this.simdi[14]), y = (this.simdi[23] || this.simdi[13]) - (this.simdi[22] || this.simdi[12]);
    if (!x && !y) { this.tekrar = 0; return; }
    const ilk = [12, 13, 14, 15, 20, 21, 22, 23].some(k => this.yeni(k));
    this.tekrar -= dt;
    if (!ilk && this.tekrar > 0) return;
    this.tekrar = ilk ? 0.38 : 0.13;
    const [fx, fy] = (ic || R[0]).center, yatay = x !== 0 && !y;
    let en = null, ep = 1e9;
    for (const r of R) {
      const dx = r.centerx - fx, dy = r.centery - fy, ileri = yatay ? dx * x : dy * y, yan = Math.abs(yatay ? dy : dx);
      if (ileri < 6) continue;
      const puan = ileri + yan * 2.2;
      if (puan < ep) { ep = puan; en = r; }
    }
    if (en) girdi.fare = en.center.slice();
  },
  /** nişan (dünya koordinatı): sağ çubuk yönü; çubuk boştaysa en yakın boss */
  nisan(o) {
    const [rx, ry] = this.sag, r = Math.hypot(rx, ry);
    let h;
    if (r) { this.elle = 25; h = [o.x + rx / r * (110 + 330 * Math.min(1, r)), o.y + ry / r * (110 + 330 * Math.min(1, r))]; } else if (this.elle > 0 && this.nis) { this.elle--; h = this.nis; } else {
      const b = o.boslar.length ? o.boslar.reduce((a, c) => Math.hypot(c.x - o.x, c.y - o.y) < Math.hypot(a.x - o.x, a.y - o.y) ? c : a) : null;
      h = b ? [b.x, b.y] : [o.x + (o.son_dx || o.bakis || 1) * 260, o.y - 10];
    }
    const n = this.nis || h;
    return this.nis = Math.hypot(n[0] - h[0], n[1] - h[1]) > 900 ? h : [n[0] + (h[0] - n[0]) * 0.35, n[1] + (h[1] - n[1]) * 0.35];
  },
  titre(guc, sure) {
    const z = performance.now(); if (!this.aktif || !oyun.titresim || z < this.t_bit && guc < this.t_guc) return;   // hafif titreşim güçlüyü kesmez
    this.t_bit = z + sure * 1000; this.t_guc = guc;
    this.p?.vibrationActuator?.playEffect?.("dual-rumble", { duration: sure * 1000, strongMagnitude: guc, weakMagnitude: Math.min(1, guc * 1.2) })?.catch?.(() => {});
  },
};
addEventListener("pointermove", e => { if (Math.abs(e.movementX) + Math.abs(e.movementY) > 2) Kol.aktif = false; });
addEventListener("keydown", () => { Kol.aktif = false; });
addEventListener("pointerdown", () => { Kol.aktif = false; });
