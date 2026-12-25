"use strict";
// =====================================================================
//   DOKUNMATİK KONTROLLER: telefon ve tablet için sanal oyun kolu.
//   Düğmeler oyuncunun kol atamasına göre çalışır; iki oyunda da aynıdır.
// =====================================================================
const DOKUN_AD = { sol: "◀", sag: "▶", asagi: "▼", ileri: "▲", geri: "▼", zipla: "ZIPLA", egil: "EĞİL", siyril: "SIYRIL", yumruk: "YUMRUK", tekme: "TEKME", ates: "ATEŞ", run: "RÜN", hedef: "HEDEF", guc: "GÜÇ", duraklat: "❚❚", y1: "1", y2: "2", y3: "3", y4: "ULTİ" };
const DOKUN_SIRA = ["ates", "zipla", "siyril", "yumruk", "tekme", "egil", "guc", "run", "hedef", "y4", "gec"];
// düğme yazıları (DOKUN_SIRA düzeninde) ve iki ipucu
const DOKUN_DIL = {
  tr: ["ATEŞ|ZIPLA|SIYRIL|YUMRUK|TEKME|EĞİL|GÜÇ|RÜN|HEDEF|ULTİ|GEÇ", "Sol yarı: yürü  ·  Sağ yarı: bak  ·  Düğmeler: saldır", "RÜN: dokun, sağda okları parmağınla çiz, bırak: büyü atılır"],
  en: ["FIRE|JUMP|DODGE|PUNCH|KICK|DUCK|POWER|RUNE|TARGET|ULTI|SKIP", "Left half: move  ·  Right half: look  ·  Buttons: attack", "RUNE: tap, draw the arrows on the right with your finger, release to cast"],
  de: ["FEUER|SPRUNG|AUSWEICH|SCHLAG|TRITT|DUCKEN|KRAFT|RUNE|ZIEL|ULTI|WEITER", "Links: laufen  ·  Rechts: umsehen  ·  Tasten: angreifen", "RUNE: tippen, rechts die Pfeile zeichnen, loslassen: Zauber"],
  fr: ["TIR|SAUT|ESQUIVE|POING|PIED|BAISSER|POUVOIR|RUNE|CIBLE|ULTI|PASSER", "Gauche : marcher  ·  Droite : regarder  ·  Boutons : attaquer", "RUNE : touche, dessine les flèches à droite, relâche pour lancer"],
  es: ["FUEGO|SALTO|ESQUIVA|PUÑO|PATADA|AGACHAR|PODER|RUNA|BLANCO|ULTI|SALTAR", "Izquierda: caminar  ·  Derecha: mirar  ·  Botones: atacar", "RUNA: toca, dibuja las flechas a la derecha y suelta para lanzar"],
  pt: ["FOGO|PULO|ESQUIVA|SOCO|CHUTE|ABAIXAR|PODER|RUNA|ALVO|ULTI|PULAR", "Esquerda: andar  ·  Direita: olhar  ·  Botões: atacar", "RUNA: toque, desenhe as setas à direita e solte para lançar"],
  it: ["FUOCO|SALTO|SCHIVA|PUGNO|CALCIO|GIÙ|POTERE|RUNA|MIRA|ULTI|SALTA", "Sinistra: cammina  ·  Destra: guarda  ·  Pulsanti: attacca", "RUNA: tocca, disegna le frecce a destra e rilascia per lanciare"],
  nl: ["VUUR|SPRING|ONTWIJK|STOMP|TRAP|BUK|KRACHT|RUNE|DOEL|ULTI|VERDER", "Links: lopen  ·  Rechts: kijken  ·  Knoppen: aanvallen", "RUNE: tik, teken rechts de pijlen en laat los om te toveren"],
  pl: ["OGIEŃ|SKOK|UNIK|CIOS|KOPNIAK|KUCNIJ|MOC|RUNA|CEL|ULTI|POMIŃ", "Lewa: chodzenie  ·  Prawa: patrzenie  ·  Przyciski: atak", "RUNA: dotknij, narysuj strzałki po prawej, puść, by rzucić czar"],
  ru: ["ОГОНЬ|ПРЫЖОК|УВОРОТ|УДАР|ПИНОК|ВНИЗ|СИЛА|РУНА|ЦЕЛЬ|УЛЬТА|ДАЛЬШЕ", "Слева: ходьба  ·  Справа: обзор  ·  Кнопки: атака", "РУНА: коснись, нарисуй стрелки справа и отпусти"],
  uk: ["ВОГОНЬ|СТРИБОК|УХИЛ|УДАР|КОПНЯК|УНИЗ|СИЛА|РУНА|ЦІЛЬ|УЛЬТА|ДАЛІ", "Ліворуч: ходьба  ·  Праворуч: огляд  ·  Кнопки: атака", "РУНА: торкнися, намалюй стрілки праворуч і відпусти"],
  ar: ["نار|اقفز|تفادَ|لكمة|ركلة|انحنِ|قوة|رون|هدف|ألتي|تخطَّ", "اليسار: المشي  ·  اليمين: النظر  ·  الأزرار: الهجوم", "رون: المس، ارسم الأسهم على اليمين ثم ارفع إصبعك"],
  fa: ["آتش|پرش|جاخالی|مشت|لگد|بنشین|قدرت|رون|هدف|اولتی|رد کن", "چپ: راه رفتن  ·  راست: نگاه  ·  دکمه‌ها: حمله", "رون: لمس کن، پیکان‌ها را سمت راست بکش و رها کن"],
  hi: ["फ़ायर|कूदो|बचो|मुक्का|लात|झुको|शक्ति|रून|लक्ष्य|अल्टी|आगे", "बायाँ: चलना  ·  दायाँ: देखना  ·  बटन: हमला", "रून: छुओ, दाईं ओर तीर बनाओ और छोड़ो"],
  bn: ["গুলি|লাফ|এড়াও|ঘুষি|লাথি|নিচু|শক্তি|রুন|লক্ষ্য|আল্টি|এগোও", "বাম: হাঁটা  ·  ডান: দেখা  ·  বোতাম: আক্রমণ", "রুন: ছোঁও, ডানে তীর আঁকো আর ছেড়ে দাও"],
  id: ["TEMBAK|LOMPAT|HINDAR|PUKUL|TENDANG|JONGKOK|KUATAN|RUNE|TARGET|ULTI|LEWATI", "Kiri: jalan  ·  Kanan: lihat  ·  Tombol: serang", "RUNE: sentuh, gambar panah di kanan, lepas untuk merapal"],
  vi: ["BẮN|NHẢY|NÉ|ĐẤM|ĐÁ|CÚI|SỨC|RUNE|MỤC TIÊU|ULTI|BỎ QUA", "Trái: di chuyển  ·  Phải: nhìn  ·  Nút: tấn công", "RUNE: chạm, vẽ mũi tên bên phải rồi thả ra"],
  zh: ["射击|跳跃|闪避|拳击|踢|下蹲|力量|符文|目标|大招|跳过", "左侧：移动  ·  右侧：视角  ·  按钮：攻击", "符文：点一下，在右侧画出箭头，松手施法"],
  ja: ["攻撃|ジャンプ|回避|パンチ|キック|しゃがむ|パワー|ルーン|狙う|必殺|スキップ", "左：移動  ·  右：視点  ·  ボタン：攻撃", "ルーン：タップして右側に矢印を描き、離すと発動"],
  ko: ["발사|점프|회피|주먹|발차기|숙이기|힘|룬|목표|궁극기|건너뛰기", "왼쪽: 이동  ·  오른쪽: 시점  ·  버튼: 공격", "룬: 터치 후 오른쪽에 화살표를 그리고 손을 떼면 발동"],
};
const dokun_ad = e => { const i = DOKUN_SIRA.indexOf(e); return i < 0 ? DOKUN_AD[e] || "" : (DOKUN_DIL[oyun?.dil] || DOKUN_DIL.en)[0].split("|")[i]; };
const DOKUN_TUS = {                                           // [eylem, sağdan, alttan, çap] (kısa kenarın yüzdesi)
  sahis: [["ates", 7, 24, 23], ["zipla", 32, 9, 16], ["run", 33, 29, 17], ["siyril", 13, 6, 14], ["yumruk", 9, 51, 14], ["tekme", 26, 49, 14], ["egil", 51, 7, 13], ["guc", 52, 24, 13], ["hedef", 43, 47, 11]],
  oyun: [["zipla", 8, 24, 22], ["siyril", 32, 9, 16], ["yumruk", 12, 5, 15], ["tekme", 33, 29, 15], ["egil", 51, 8, 13], ["guc", 52, 25, 14], ["y1", 9, 51, 13], ["y2", 24, 51, 13], ["y3", 39, 48, 13], ["y4", 14, 68, 14]],
};
const Dokun = {
  aktif: false, var_: matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0 && /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent),
  pad: { connected: true, id: "dokunmatik", index: 90, axes: [0, 0, 0, 0], buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })) }, tut: new Uint8Array(17), sayi: {}, tip: "", kalan: [], parmak: new Map(),
  acik() { return this.aktif && !!oyun && ["sahis", "oyun"].includes(oyun.durum); },
  gecilir() { return this.aktif && !!oyun && (oyun.durum === "giris" || oyun.durum === "sahne3" && !oyun.dugmeler.length); },
  /** telefon mu? (küçük ekran + dokunma): kalite varsayılanları için */
  telefon() { return this.var_ && matchMedia("(pointer: coarse)").matches; },

  kur() {
    const st = document.createElement("style"); st.textContent = `
#dokun{position:fixed;inset:0;z-index:5;touch-action:none;--k:min(1vh,.62vw);-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#dokun[hidden]{display:none}
#dokun .t{position:absolute;box-sizing:border-box;border-radius:50%;display:grid;place-items:center;color:#fff;font:700 calc(var(--k)*2.7)/1 "Segoe UI",Roboto,Arial,sans-serif;letter-spacing:.02em;text-shadow:0 1px 3px #000;background:radial-gradient(circle at 35% 28%,rgba(255,255,255,.24),rgba(20,16,34,.46) 60%);border:calc(var(--k)*.35) solid rgba(255,255,255,.42);opacity:.78}
#dokun .t.b{background:radial-gradient(circle at 35% 28%,rgba(255,240,190,.75),rgba(214,130,30,.62) 65%);border-color:#ffe08a;opacity:1;transform:scale(.94)}
#dokun .ates{border-color:rgba(255,150,90,.8);font-size:calc(var(--k)*3.6)} #dokun .run{border-color:rgba(170,140,255,.9)}
#dokun .cubuk{position:absolute;width:calc(var(--k)*30);height:calc(var(--k)*30);border-radius:50%;border:calc(var(--k)*.4) solid rgba(255,255,255,.32);background:rgba(10,8,20,.25);transform:translate(-50%,-50%);pointer-events:none}
#dokun .cubuk i{position:absolute;left:50%;top:50%;width:46%;height:46%;border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.7),rgba(150,140,190,.5));transform:translate(-50%,-50%)}
#dokun.gec{pointer-events:none} #dokun.gec .t{pointer-events:auto;width:auto;padding:0 calc(var(--k)*4);border-radius:calc(var(--k)*3)} #dokun.gec .cubuk{display:none}
#dokun .dur{border-radius:28%;font-size:calc(var(--k)*3)}
#cevir{position:fixed;inset:0;z-index:20;display:none;place-items:center;text-align:center;padding:32px;background:#0c081c;color:#ffe8a0;font:700 22px "Segoe UI",Roboto,Arial,sans-serif}
#cevir svg{display:block;margin:0 auto 18px;animation:cevir 2.4s ease-in-out infinite}
@keyframes cevir{0%,25%{transform:rotate(0)}60%,100%{transform:rotate(90deg)}}
@media (prefers-reduced-motion:reduce){#cevir svg{animation:none;transform:rotate(90deg)}}
@media (orientation:portrait){body.dokun #cevir{display:grid}}`;
    document.head.append(st); this.k = Object.assign(document.createElement("div"), { id: "dokun", hidden: true });
    this.sc = document.createElement("div"); this.sc.className = "cubuk"; this.sc.innerHTML = "<i></i>"; this.nc = this.sc.cloneNode(true); this.nc.hidden = true; this.kat = document.createElement("div"); this.k.append(this.sc, this.nc, this.kat); document.body.append(this.k);
    const c = Object.assign(document.createElement("div"), { id: "cevir" }); c.innerHTML = '<div><svg width="72" height="110" viewBox="0 0 72 110" fill="none" stroke="#ffd054" stroke-width="5" aria-hidden="true"><rect x="8" y="4" width="56" height="102" rx="11"/><path d="M30 94h12"/></svg><p></p></div>'; document.body.append(c); this.cy = c.querySelector("p");
    const dur = f => e => { if (e.pointerType === "mouse" && !this.dene) return; e.preventDefault(); e.stopPropagation(); f(e); };
    this.k.addEventListener("pointerdown", dur(e => this.bas(e))); this.k.addEventListener("pointermove", dur(e => this.kaydir(e))); for (const t of ["pointerup", "pointercancel"]) this.k.addEventListener(t, dur(e => this.birak(e)));
    addEventListener("pointerdown", e => { if (e.pointerType === "touch") this.ac(); }, true); addEventListener("keydown", () => { if (!this.dene) this.kapat(); });
    addEventListener("mousemove", e => { if (this.aktif && !this.dene && e.sourceCapabilities && !e.sourceCapabilities.firesTouchEvents && Math.abs(e.movementX) + Math.abs(e.movementY) > 6 && performance.now() - this.son > 1500) this.kapat(); });
    // menülerde parmakla kaydırma tekerlek sayılır
    let ty = null, tk = 0; addEventListener("pointerdown", e => { if (e.pointerType === "touch") { ty = e.clientY; tk = 0; } }); addEventListener("pointermove", e => { if (ty == null || e.pointerType !== "touch" || this.acik()) return; const a = e.clientY - ty - tk; if (Math.abs(a) > 34) { tk += a; olaylar.push({ type: OLAY.MOUSEWHEEL, y: Math.sign(a) }); } }); addEventListener("pointerup", () => { ty = null; });
    document.addEventListener("touchmove", e => e.preventDefault(), { passive: false }); document.addEventListener("gesturestart", e => e.preventDefault());
  },
  ac() {
    this.son = performance.now(); if (this.aktif) return; this.aktif = true; document.body.classList.add("dokun"); this.cy.textContent = Secim.yazi(9);
    this.tam();
  },
  kapat() { if (!this.aktif) return; this.aktif = false; document.body.classList.remove("dokun"); this.k.hidden = true; this.sifirla(); },
  /** tam ekran ve yan duruş (izin veren tarayıcılarda); ilk dokunuşta */
  tam() { const kilit = () => screen.orientation?.lock?.("landscape")?.catch?.(() => {}); if (this.var_ && !document.fullscreenElement && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen({ navigationUI: "hide" }).then(kilit).catch(() => {}); },
  sifirla() { this.parmak.clear(); this.tut.fill(0); this.kalan.length = 0; for (const b of this.pad.buttons) { b.pressed = false; b.value = 0; } this.pad.axes.fill(0); this.cubuk(this.sc, 0, 0); this.nc.hidden = true; this.kat.querySelectorAll(".b").forEach(q => q.classList.remove("b")); this.run_kilit = false; },
  dugme(e) { const A = oyun.durum === "sahis" ? oyun.kol_s : oyun.kol_ata, V = oyun.durum === "sahis" ? EYLEM_S : EYLEM; return (A[e] || []).find(k => k < 17) ?? V[e][3].find(k => k < 17) ?? 0; },
  tus(e, v) { const i = this.dugme(e); if (v) { this.pad.buttons[i].pressed = true; this.pad.buttons[i].value = 1; this.tut[i] = 1; this.kalan = this.kalan.filter(k => k[0] !== i); } else if (this.tut[i] === 1) this.kalan.push([i, 1]); else this.kapa(i); },
  kapa(i) { this.pad.buttons[i].pressed = false; this.pad.buttons[i].value = 0; this.tut[i] = 0; },
  cubuk(d, x, y) { d.firstChild.style.transform = `translate(calc(-50% + ${x * 55}%),calc(-50% + ${y * 55}%))`; },
  yerlestir(t) {
    this.tip = t; this.kat.textContent = ""; this.dil = oyun.dil; this.k.classList.toggle("gec", t === "gec");
    if (t === "gec") { const d = document.createElement("div"); d.className = "t"; d.dataset.e = "gec"; d.textContent = dokun_ad("gec") + " ▶▶"; d.style.cssText = "right:calc(var(--k)*3 + env(safe-area-inset-right,0px));top:calc(var(--k)*3);height:calc(var(--k)*9)"; this.kat.append(d); return; } const s = "env(safe-area-inset-right,0px)", a = "env(safe-area-inset-bottom,0px)";
    for (const [e, x, y, c] of [...DOKUN_TUS[t], ["duraklat", 0, 0, 10]]) { const d = document.createElement("div"); d.className = "t " + e; d.dataset.e = e; d.textContent = dokun_ad(e); d.style.cssText = (d.textContent.length > 6 ? `font-size:calc(var(--k)*${(2.7 * 6.6 / d.textContent.length).toFixed(2)});` : "") + (e === "duraklat" ? t === "oyun" ? "left:50%;top:calc(var(--k)*14);width:calc(var(--k)*9);height:calc(var(--k)*8);margin-left:calc(var(--k)*-4.5)" : "right:calc(var(--k)*2 + env(safe-area-inset-right,0px));top:calc(var(--k)*2);width:calc(var(--k)*9);height:calc(var(--k)*8)" : `right:calc(var(--k)*${x} + ${s});bottom:calc(var(--k)*${y} + ${a});width:calc(var(--k)*${c});height:calc(var(--k)*${c})`); if (e === "duraklat") d.classList.add("dur"); this.kat.append(d); }
    this.sc.style.cssText = "left:calc(var(--k)*23 + env(safe-area-inset-left,0px));bottom:calc(var(--k)*9);transform:translateX(-50%)"; this.dil = oyun.dil;
  },
  olcu() { return Math.min(innerHeight, innerWidth * 0.62) / 100; },
  bas(e) {
    this.son = performance.now(); try { this.k.setPointerCapture(e.pointerId); } catch { /* deneme olayı */ } const h = e.target.closest?.(".t"), p = { x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: performance.now() }; ses_ac();
    if (h?.dataset.e === "gec") { olaylar.push({ type: OLAY.KEYDOWN, key: TUS.ESCAPE, kol: true }); return; }
    if (h) { p.e = h.dataset.e; p.h = h; if (p.e === "run" && this.run_kilit) { this.run_kilit = false; this.tus("run", 0); h.classList.remove("b"); return; } h.classList.add("b"); this.tus(p.e, 1); navigator.vibrate?.(8); } else if (e.clientX < innerWidth * 0.42) { p.sol = true; this.sc.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`; } else { p.bak = true; if (this.tip === "oyun") { this.nc.hidden = false; this.nc.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`; } }
    this.parmak.set(e.pointerId, p);
  },
  kaydir(e) {
    const p = this.parmak.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; const r = this.olcu() * 12;
    const yon = () => { let x = (p.x - p.x0) / r, y = (p.y - p.y0) / r; const u = Math.hypot(x, y); if (u > 1) { x /= u; y /= u; } return [x, y]; };
    if (p.sol) { const [x, y] = yon(); this.pad.axes[0] = sinirla(x * 1.35, -1, 1); this.pad.axes[1] = sinirla(y * 1.35, -1, 1); this.cubuk(this.sc, x, y); } else if (this.tip === "oyun" && p.bak) { const [x, y] = yon(); this.pad.axes[2] = x; this.pad.axes[3] = y; this.cubuk(this.nc, x, y); this.tus_("ates", Math.hypot(x, y) > 0.45); } else if (p.bak || p.e === "ates" || p.e === "run") { const k = 640 / Math.max(320, innerWidth) * 3.1; girdi.dx += dx * k; girdi.dy += dy * k; p.cizdi = (p.cizdi || 0) + Math.hypot(dx, dy); }
  },
  tus_(e, v) { const i = this.dugme(e); if (!!v !== !!this.tut[i]) this.tus(e, v); },
  birak(e) {
    const p = this.parmak.get(e.pointerId); if (!p) return; this.parmak.delete(e.pointerId);
    if (p.sol) { this.pad.axes[0] = this.pad.axes[1] = 0; this.cubuk(this.sc, 0, 0); this.sc.style.cssText = "left:calc(var(--k)*23 + env(safe-area-inset-left,0px));bottom:calc(var(--k)*9);transform:translateX(-50%)"; return; }
    if (p.e) { if (p.e === "run" && performance.now() - p.t < 320 && !(p.cizdi > 20)) { this.run_kilit = true; return; } p.h.classList.remove("b"); this.tus(p.e, 0); return; }
    if (this.tip === "oyun") { this.pad.axes[2] = this.pad.axes[3] = 0; this.nc.hidden = true; this.tus_("ates", 0); } else if (this.run_kilit && p.cizdi > 20) { this.run_kilit = false; this.tus("run", 0); this.kat.querySelector(".run")?.classList.remove("b"); }
  },
  /** her karede kol okunmadan önce: ekranı duruma uydurur */
  hazirla() {
    if (!this.acik() && this.gecilir()) { if (this.tip !== "gec") { this.sifirla(); this.yerlestir("gec"); } this.k.hidden = false; return false; }
    const a = this.acik(), t = a ? oyun.durum : ""; if (a && (t !== this.tip || this.dil !== oyun.dil)) { this.sifirla(); this.yerlestir(t); } if (this.k.hidden === a) { this.k.hidden = !a; if (!a) this.sifirla(); }
    if (a && t === "sahis" && this.run_kilit && !oyun.s3?.run && performance.now() - this.son > 400) { this.run_kilit = false; this.tus("run", 0); this.kat.querySelector(".run")?.classList.remove("b"); }
    return a;
  },
  okundu() { for (let i = 0; i < 17; i++) if (this.tut[i] === 1) this.tut[i] = 2; for (const k of this.kalan.splice(0)) this.kapa(k[0]); },
};
{ // sanal kol, gerçek kolun okunduğu yerden girer
  const oku = Kol.oku, ad = Kumanda.ad, ad3 = Kumanda.ad3, titre = Kol.titre, dugme = Kol.dugme_adi;
  Kol.oku = function (dt) { const a = Dokun.hazirla(); if (a) this.aktif = true; oku.call(this, dt); if (a) Dokun.okundu(); };
  Kumanda.ad = function (e, h) { return Dokun.aktif ? dokun_ad(e) : ad.call(this, e, h); };
  Kumanda.ad3 = function (e) { return Dokun.aktif ? dokun_ad(e) : ad3.call(this, e); };
  Kol.dugme_adi = function (k) { return Dokun.aktif && oyun && !["kontroller"].includes(oyun.durum) ? (k === 0 ? "Dokun" : Object.keys(DOKUN_AD).map(e => [e, (oyun.durum === "sahis" ? oyun.kol_s : oyun.kol_ata)[e]]).find(q => q[1]?.includes(k))?.[0] ? DOKUN_AD[Object.keys(oyun.durum === "sahis" ? oyun.kol_s : oyun.kol_ata).find(e => (oyun.durum === "sahis" ? oyun.kol_s : oyun.kol_ata)[e].includes(k))] : dugme.call(this, k)) : dugme.call(this, k); };
  Kol.titre = function (g, s) { if (Dokun.aktif && oyun?.titresim) navigator.vibrate?.(Math.min(120, s * 500 * g)); else titre.call(this, g, s); };
}
Dokun.kur();
