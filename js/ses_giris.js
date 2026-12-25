"use strict";
// =====================================================================
//                       SES, MÜZİK, KLAVYE, KAYIT
// =====================================================================
const HZ = 22050;
let _ses = null;
const _sesler = {}, _muzikler = {};
let _calan_ses = 0;

/** tarayıcı sese ancak ilk tuş ya da tıklamadan sonra izin verir */
function ses_ac() {
  _ses ??= new (window.AudioContext || window.webkitAudioContext)();
  if (_ses.state === "suspended") _ses.resume().catch(() => {});
}

function _tampon(v) {
  const t = _ses.createBuffer(1, v.length, HZ), k = t.getChannelData(0);
  for (let i = 0; i < v.length; i++) k[i] = sinirla(v[i], -30000, 30000) / 32768;
  return t;
}

// ad: süre, ilk frekans, son frekans, gürültü payı, güç
const SESLER = {
  ulti: [0.9, 150, 900, 0.1, 5000], patla: [0.45, 110, 40, 0.8, 4500], gelis: [1.2, 40, 120, 0.4, 5000], at: [0.18, 700, 300, 0, 3000],
  olum: [0.8, 400, 60, 0.1, 4500], atis: [0.05, 900, 500, 0, 1100], vur: [0.07, 260, 120, 0.5, 2200], yara: [0.2, 200, 70, 0.3, 4200],
  tik: [0.04, 700, 900, 0, 2200], harf: [0.03, 420, 420, 0, 1500], kazan: [0.6, 390, 790, 0, 3800], zipla: [0.14, 260, 620, 0, 1700],
  inis: [0.12, 130, 50, 0.6, 2600], kac: [0.16, 900, 250, 0.5, 1900], takla: [0.2, 380, 820, 0.25, 1700], savur: [0.08, 640, 220, 0.55, 1500],
  yumruk: [0.1, 210, 70, 0.55, 3600], kombo: [0.28, 520, 1040, 0, 2600], al: [0.24, 520, 1240, 0, 2400], kapi: [1.1, 90, 620, 0.15, 4000],
  run: [0.13, 520, 1500, 0, 1700], runtamam: [0.32, 660, 1760, 0, 2600], isabet: [0.05, 1500, 900, 0.1, 1500], kafa: [0.12, 1900, 2600, 0, 2200], bos: [0.1, 220, 160, 0, 1600], zehir: [1.6, 300, 40, 0.3, 4200], kahkaha: [0.9, 900, 380, 0.05, 2600], kalp: [0.16, 70, 45, 0.1, 6000],
};

function efekt_sesi(tur, ses) {
  if (!ses || !_ses || _ses.state !== "running" || _calan_ses > 15) return;
  if (!_sesler[tur]) {
    const [sure, f0, f1, gur, guc] = SESLER[tur], n = Math.trunc(HZ * sure), v = new Float32Array(n);
    for (let i = 0, faz = 0; i < n; i++) {
      const p = i / n;
      faz += (f0 + (f1 - f0) * p) / HZ;
      v[i] = ((faz % 1 < 0.5 ? 1 : -1) * (1 - gur) + rast.uniform(-1, 1) * gur) * guc * (1 - p);
    }
    _sesler[tur] = _tampon(v);
  }
  const k = _ses.createBufferSource(), g = _ses.createGain();
  k.buffer = _sesler[tur];
  g.gain.value = Math.min(1, ses / 100);
  k.connect(g).connect(_ses.destination);
  _calan_ses++;
  k.onended = () => { _calan_ses--; };
  k.start();
}

/** küçük bir döngü: menüde sakin, savaşta hızlı */
function _muzik_uret(tur) {
  const menu = tur === "menu", vurus = 60 / (menu ? 92 : 138);
  const akorlar = menu ? [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]     // Am F C G
    : [[57, 60, 64], [57, 60, 64], [53, 57, 60], [55, 59, 62], [57, 60, 64], [60, 64, 67], [53, 57, 60], [52, 56, 59]];
  const n = Math.trunc(HZ * vurus * 4 * akorlar.length), v = new Float32Array(n);
  const nota = (bas, sure, midi, gur, dalga) => {
    const f = 440 * 2 ** ((midi - 69) / 12) / HZ, a = Math.trunc(bas * HZ), u = Math.trunc(sure * HZ);
    for (let i = 0; i < u && a + i < n; i++) {
      const faz = i * f % 1, d = dalga === "ucgen" ? 4 * Math.abs(faz - 0.5) - 1 : dalga === "kare" ? (faz < 0.3 ? 1 : -1) : rast.uniform(-1, 1);
      v[a + i] += d * gur * Math.min(1, i / 200) * (1 - i / u);
    }
  };
  akorlar.forEach((akor, o) => {
    const t0 = o * 4 * vurus;
    [0, 1, 2, 1, 0, 2, 1, 2].forEach((s, k) => nota(t0 + k * vurus / 2, vurus * (menu ? 0.9 : 0.42), akor[s] + 12, menu ? 1500 : 1200, menu ? "ucgen" : "kare"));
    for (let k = 0; k < 4; k++) {
      nota(t0 + k * vurus, vurus * 0.9, akor[0] - 12, 2600, "ucgen");
      if (!menu) {
        nota(t0 + k * vurus, 0.09, 36, 2400, k % 2 ? "gurultu" : "ucgen");
        nota(t0 + (k + 0.5) * vurus, 0.03, 0, 900, "gurultu");
      }
    }
  });
  return _tampon(v);
}

const Muzik = {
  calan: null, kaynak: null, kazanc: null, duzey: 0,
  dur() {
    if (this.kaynak) this.kaynak.stop();
    this.kaynak = this.calan = null;
  },
  ayarla(tur, seviye) {
    if (!_ses || _ses.state !== "running") return;
    if (seviye <= 0) return this.dur();
    if (this.calan !== tur) {
      this.dur();
      _muzikler[tur] ??= _muzik_uret(tur);
      this.kaynak = _ses.createBufferSource();
      this.kaynak.buffer = _muzikler[tur];
      this.kaynak.loop = true;
      this.kazanc = _ses.createGain();
      this.kazanc.gain.value = 0;
      this.kaynak.connect(this.kazanc).connect(_ses.destination);
      this.kaynak.start();
      this.calan = tur; this.duzey = -1;
    }
    if (this.duzey !== seviye) {
      this.duzey = seviye;
      this.kazanc.gain.linearRampToValueAtTime(seviye / 100 * 0.8, _ses.currentTime + 0.5);
    }
  },
};

// ---------------- klavye ve fare ----------------
const TUS = { SPACE: 32, RETURN: 13, ESCAPE: 27, UP: 300, DOWN: 301, LEFT: 302, RIGHT: 303, LCTRL: 310, RCTRL: 311, LSHIFT: 312, RSHIFT: 313, KP_ENTER: 314, F11: 320 };
for (let i = 0; i < 26; i++) TUS[String.fromCharCode(97 + i)] = 97 + i;
for (let i = 0; i < 10; i++) TUS["n" + i] = 48 + i;
const OLAY = { QUIT: "cik", KEYDOWN: "bas", KEYUP: "birak", MOUSEBUTTONDOWN: "farebas", MOUSEBUTTONUP: "farebirak", MOUSEWHEEL: "teker", MOUSEMOTION: "kay" };
const _KOD = { Space: 32, Enter: 13, Escape: 27, ArrowUp: 300, ArrowDown: 301, ArrowLeft: 302, ArrowRight: 303, ControlLeft: 310, ControlRight: 311, ShiftLeft: 312, ShiftRight: 313, NumpadEnter: 314, F11: 320 };
for (let i = 0; i < 10; i++) _KOD["Digit" + i] = _KOD["Numpad" + i] = 48 + i;

/** o an basılı tuşlar, fare düğmeleri (sol, orta, sağ) ve fare yeri */
const girdi = { tuslar: new Uint8Array(400), fareler: [0, 0, 0], fare: [500, 300], dx: 0, dy: 0 };
const olaylar = [];

function _tus_no(e) {
  const h = e.key.toLowerCase();                            // harfler klavye düzenine göre, diğerleri yerine göre
  if (/^[a-z]$/.test(h)) return h.charCodeAt(0);
  return _KOD[e.code] ?? (/^Key[A-Z]$/.test(e.code) ? e.code.charCodeAt(3) + 32 : 0);
}

const _basili = {};
function giris_kur() {
  addEventListener("keydown", e => {
    ses_ac();
    const k = _tus_no(e);
    if (!k) return;
    if (!e.metaKey && !(e.ctrlKey && e.shiftKey && "ijcr".includes(e.key.toLowerCase()))) e.preventDefault();   // Ctrl+S, Ctrl+D, boşlukla kayma...
    if (e.repeat) return;
    _basili[e.code] = k;
    girdi.tuslar[k] = 1;
    olaylar.push({ type: OLAY.KEYDOWN, key: k });
  });
  addEventListener("keyup", e => {
    const k = _basili[e.code] || _tus_no(e);
    delete _basili[e.code];
    if (k) { girdi.tuslar[k] = 0; olaylar.push({ type: OLAY.KEYUP, key: k }); }
  });
  const yer = e => { girdi.fare = fare_cevir(e.clientX, e.clientY); return girdi.fare; };
  addEventListener("pointermove", yer);
  addEventListener("mousemove", e => { if (Math.abs(e.movementX) < 400 && Math.abs(e.movementY) < 400) { girdi.dx += e.movementX; girdi.dy += e.movementY; } });
  document.addEventListener("pointerlockchange", () => { if (!document.pointerLockElement && oyun?.durum === "sahis" && !Kol.aktif && !window.TEST) oyun.durum = "duraklat"; });
  addEventListener("pointerdown", e => {
    if (e.target !== tuval && e.target !== document.body) return;
    ses_ac();
    if (M.tam_bekliyor) { M.tam_bekliyor = false; M.tam_ekran(true); }
    girdi.fareler[e.button] = 1;
    e.preventDefault();
    olaylar.push({ type: OLAY.MOUSEBUTTONDOWN, button: e.button + 1, pos: yer(e) });
    olaylari_isle();                                        // tam ekran ve dosya seçme izni tıklama anında verilir
  });
  addEventListener("pointerup", e => {
    girdi.fareler[e.button] = 0;
    olaylar.push({ type: OLAY.MOUSEBUTTONUP, button: e.button + 1, pos: yer(e) });
  });
  addEventListener("wheel", e => { e.preventDefault(); olaylar.push({ type: OLAY.MOUSEWHEEL, y: -Math.sign(e.deltaY) }); }, { passive: false });
  addEventListener("contextmenu", e => e.preventDefault());
  addEventListener("blur", () => { girdi.tuslar.fill(0); girdi.fareler.fill(0); if (oyun && ["oyun", "sahis"].includes(oyun.durum) && !window.TEST) oyun.durum = "duraklat"; });
  addEventListener("beforeunload", e => {                   // yanlışlıkla Ctrl+W: tarayıcı önce sorar
    if (oyun && !oyun.cikti && ["oyun", "sahis", "sahne3", "giris", "diyalog", "duraklat"].includes(oyun.durum)) e.preventDefault();
  });
  document.addEventListener("fullscreenchange", () => {
    if (oyun && oyun.tam !== !!document.fullscreenElement) { oyun.tam = !!document.fullscreenElement; oyun.sakla(); }
  });
}

/** sayfa pikseli -> oyun koordinatı (1000x600) */
function fare_cevir(x, y) {
  const r = tuval.getBoundingClientRect(), o = tuval.width / (r.width || 1);
  return [((x - r.left) * o - M.vp[0]) / M.vk, ((y - r.top) * o - M.vp[1]) / M.vk];
}
const fare_yeri = () => girdi.fare;

// ---------------- kayıt ----------------
const Kayit = {
  AD: "elementlere_karsi_kayit",
  oku() {
    try {
      const v = localStorage.getItem(this.AD);
      return v ? JSON.parse(v) : window.ESKI_KAYIT || null;   // ilk açılışta eski sürümün kaydı
    } catch { return window.ESKI_KAYIT || null; }
  },
  yaz(v) { try { localStorage.setItem(this.AD, JSON.stringify(v)); } catch { /* gizli pencere: kayıt tutulamaz */ } },
  indir(v) {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(v)], { type: "application/json" }));
    a.download = "karsi_kayit.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  /** bilgisayardan karsi_kayit.json seçtirir */
  sec(bitince) {
    const g = document.createElement("input");
    g.type = "file"; g.accept = ".json,application/json";
    g.onchange = async () => {
      try {
        const v = JSON.parse(await g.files[0].text());
        if (typeof v !== "object" || v === null || !("ilerleme" in v)) throw 0;
        bitince(v);
      } catch { bitince(null); }
    };
    g.click();
  },
};
