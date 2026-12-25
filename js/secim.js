"use strict";
// =====================================================================
//     AÇILIŞ: 1. OYUN / 2. OYUN seçimi ve 2. oyunun dosyaları
// =====================================================================
const OYUN2_BETIK = ["js/gercek.js", "js/gercek_kisi.js", "js/gercek_sahne.js", "js/oyun2.js"], OYUN2_VARLIK = ["model", "doku_kisi", "doku_yer"];
// [seçim başlığı, 1. oyun, açıklama, 2. oyun, açıklama, ipucu, yükleniyor, hata, OYUN DEĞİŞTİR, telefonu çevir]
const SECIM_DIL = {
  tr: ["Hangi oyunu oynamak istersin?", "1. OYUN", "Klasik görünüm. 3. şahıs ve 1. şahıs.", "2. OYUN", "Ultra gerçekçi grafikler. Yalnız 1. şahıs.", "Seçmek için dokun, tıkla ya da 1 / 2 tuşuna bas", "Yükleniyor", "Yüklenemedi. Bağlantını denetleyip sayfayı yenile.", "OYUN DEĞİŞTİR", "Oynamak için telefonu yan çevir"],
  en: ["Which game do you want to play?", "GAME 1", "Classic look. Third person and first person.", "GAME 2", "Ultra realistic graphics. First person only.", "Tap, click or press 1 / 2 to choose", "Loading", "Could not load. Check your connection and refresh.", "SWITCH GAME", "Turn your phone sideways to play"],
  de: ["Welches Spiel möchtest du spielen?", "SPIEL 1", "Klassischer Look. Dritte und erste Person.", "SPIEL 2", "Ultrarealistische Grafik. Nur Ego-Perspektive.", "Tippen, klicken oder 1 / 2 drücken", "Wird geladen", "Laden fehlgeschlagen. Verbindung prüfen und neu laden.", "SPIEL WECHSELN", "Drehe dein Handy quer"],
  fr: ["À quel jeu veux-tu jouer ?", "JEU 1", "Style classique. Troisième et première personne.", "JEU 2", "Graphismes ultra réalistes. Première personne uniquement.", "Touche, clique ou appuie sur 1 / 2", "Chargement", "Échec du chargement. Vérifie ta connexion et actualise.", "CHANGER DE JEU", "Tourne ton téléphone à l'horizontale"],
  es: ["¿A qué juego quieres jugar?", "JUEGO 1", "Aspecto clásico. Tercera y primera persona.", "JUEGO 2", "Gráficos ultrarrealistas. Solo primera persona.", "Toca, haz clic o pulsa 1 / 2", "Cargando", "No se pudo cargar. Revisa la conexión y recarga.", "CAMBIAR DE JUEGO", "Gira el teléfono en horizontal"],
  pt: ["Qual jogo você quer jogar?", "JOGO 1", "Visual clássico. Terceira e primeira pessoa.", "JOGO 2", "Gráficos ultrarrealistas. Só primeira pessoa.", "Toque, clique ou pressione 1 / 2", "Carregando", "Falha ao carregar. Verifique a conexão e atualize.", "TROCAR DE JOGO", "Vire o celular de lado"],
  it: ["A quale gioco vuoi giocare?", "GIOCO 1", "Aspetto classico. Terza e prima persona.", "GIOCO 2", "Grafica ultra realistica. Solo prima persona.", "Tocca, clicca o premi 1 / 2", "Caricamento", "Caricamento non riuscito. Controlla la connessione e ricarica.", "CAMBIA GIOCO", "Ruota il telefono in orizzontale"],
  nl: ["Welk spel wil je spelen?", "SPEL 1", "Klassieke stijl. Derde en eerste persoon.", "SPEL 2", "Ultrarealistische graphics. Alleen eerste persoon.", "Tik, klik of druk op 1 / 2", "Laden", "Laden mislukt. Controleer je verbinding en ververs.", "WISSEL VAN SPEL", "Draai je telefoon"],
  pl: ["W którą grę chcesz zagrać?", "GRA 1", "Klasyczny wygląd. Trzecia i pierwsza osoba.", "GRA 2", "Ultrarealistyczna grafika. Tylko pierwsza osoba.", "Dotknij, kliknij lub naciśnij 1 / 2", "Ładowanie", "Nie udało się wczytać. Sprawdź połączenie i odśwież.", "ZMIEŃ GRĘ", "Obróć telefon poziomo"],
  ru: ["В какую игру хочешь сыграть?", "ИГРА 1", "Классический вид. От третьего и от первого лица.", "ИГРА 2", "Ультрареалистичная графика. Только от первого лица.", "Коснись, нажми мышью или клавишу 1 / 2", "Загрузка", "Не удалось загрузить. Проверь соединение и обнови страницу.", "СМЕНИТЬ ИГРУ", "Поверни телефон горизонтально"],
  uk: ["У яку гру хочеш зіграти?", "ГРА 1", "Класичний вигляд. Від третьої та першої особи.", "ГРА 2", "Ультрареалістична графіка. Лише від першої особи.", "Торкнися, клацни або натисни 1 / 2", "Завантаження", "Не вдалося завантажити. Перевір з'єднання та онови сторінку.", "ЗМІНИТИ ГРУ", "Поверни телефон горизонтально"],
  ar: ["أي لعبة تريد أن تلعب؟", "اللعبة 1", "المظهر الكلاسيكي. منظور الشخص الثالث والأول.", "اللعبة 2", "رسومات فائقة الواقعية. منظور الشخص الأول فقط.", "المس أو انقر أو اضغط 1 / 2", "جارٍ التحميل", "تعذر التحميل. تحقق من الاتصال وحدّث الصفحة.", "تغيير اللعبة", "أدر هاتفك أفقيًا"],
  fa: ["کدام بازی را می‌خواهی؟", "بازی ۱", "ظاهر کلاسیک. سوم‌شخص و اول‌شخص.", "بازی ۲", "گرافیک فوق واقع‌گرایانه. فقط اول‌شخص.", "لمس کن، کلیک کن یا 1 / 2 را بزن", "در حال بارگذاری", "بارگذاری نشد. اتصال را بررسی و صفحه را تازه کن.", "تغییر بازی", "گوشی را افقی بگیر"],
  hi: ["कौन सा गेम खेलना चाहते हो?", "गेम 1", "क्लासिक रूप। तीसरा और पहला व्यक्ति।", "गेम 2", "बेहद यथार्थवादी ग्राफ़िक्स। केवल पहला व्यक्ति।", "चुनने के लिए छुएँ, क्लिक करें या 1 / 2 दबाएँ", "लोड हो रहा है", "लोड नहीं हुआ। कनेक्शन जाँचें और पेज ताज़ा करें।", "गेम बदलें", "फ़ोन को आड़ा घुमाएँ"],
  bn: ["কোন গেমটি খেলতে চাও?", "গেম ১", "ক্লাসিক চেহারা। তৃতীয় ও প্রথম পুরুষ।", "গেম ২", "অতি বাস্তব গ্রাফিক্স। শুধু প্রথম পুরুষ।", "ছোঁও, ক্লিক করো বা 1 / 2 চাপো", "লোড হচ্ছে", "লোড হয়নি। সংযোগ দেখে পাতা রিফ্রেশ করো।", "গেম বদলাও", "ফোনটি আড়াআড়ি ঘোরাও"],
  id: ["Mau main game yang mana?", "GAME 1", "Tampilan klasik. Orang ketiga dan pertama.", "GAME 2", "Grafik ultra realistis. Hanya orang pertama.", "Sentuh, klik, atau tekan 1 / 2", "Memuat", "Gagal memuat. Periksa koneksi lalu muat ulang.", "GANTI GAME", "Putar ponsel ke samping"],
  vi: ["Bạn muốn chơi trò nào?", "TRÒ CHƠI 1", "Phong cách cổ điển. Góc nhìn thứ ba và thứ nhất.", "TRÒ CHƠI 2", "Đồ họa siêu thực. Chỉ góc nhìn thứ nhất.", "Chạm, nhấp hoặc nhấn 1 / 2", "Đang tải", "Không tải được. Kiểm tra kết nối và tải lại trang.", "ĐỔI TRÒ CHƠI", "Xoay ngang điện thoại"],
  zh: ["想玩哪个游戏？", "游戏 1", "经典画面。第三人称和第一人称。", "游戏 2", "超写实画面。仅第一人称。", "触摸、点击或按 1 / 2 选择", "加载中", "加载失败。请检查网络并刷新页面。", "切换游戏", "请将手机横过来"],
  ja: ["どちらのゲームで遊びますか？", "ゲーム 1", "クラシックな見た目。三人称と一人称。", "ゲーム 2", "超リアルなグラフィック。一人称のみ。", "タップ、クリック、または 1 / 2 キーで選択", "読み込み中", "読み込めませんでした。接続を確認して再読み込みしてください。", "ゲームを切り替え", "スマホを横向きにしてください"],
  ko: ["어떤 게임을 할까요?", "게임 1", "클래식 그래픽. 3인칭과 1인칭.", "게임 2", "초현실적인 그래픽. 1인칭 전용.", "터치, 클릭 또는 1 / 2 키로 선택", "불러오는 중", "불러오지 못했습니다. 연결을 확인하고 새로고침하세요.", "게임 바꾸기", "휴대폰을 가로로 돌려 주세요"],
};
const Secim = {
  /** kayıttaki dil; yoksa tarayıcının dili */
  dil() {
    for (const a of ["elementlere_karsi_kayit", "elementlere_karsi_kayit2"]) try { const d = JSON.parse(localStorage.getItem(a) || "null")?.dil; if (SECIM_DIL[d]) return d; } catch { /* bozuk kayıt */ }
    return "tr";
  },
  yazi(i) { return (SECIM_DIL[(typeof oyun !== "undefined" && oyun?.dil) || this.dil()] || SECIM_DIL.tr)[i]; },
  /** ayrı dosyayı ya da tek dosyalı sürümde sayfaya gömülü olanı çalıştırır */
  betik(yol) {
    const g = document.getElementById("b_" + yol.replace(/\W/g, "_")), s = document.createElement("script");
    if (g) { s.textContent = g.textContent; document.head.append(s); g.remove(); return Promise.resolve(); }
    return new Promise((tamam, hata) => { s.src = yol; s.onload = () => { s.remove(); tamam(); }; s.onerror = () => { s.remove(); hata(new Error(this.yazi(7))); }; document.head.append(s); });
  },
  async basla(n) {
    if (this.secildi) return; this.secildi = n; const D = document.getElementById("secim");
    try { sessionStorage.setItem("son_oyun", n); } catch { /* gizli pencere */ }
    if (n === 2) {
      window.OYUN2 = true; D?.classList.add("yukle"); const c = document.getElementById("secim_cubuk"), goster = v => { if (c) c.style.width = Math.round(v * 100) + "%"; };
      try {
        let i = 0; goster(0.03); await Promise.all(OYUN2_VARLIK.map(async a => { if (!document.getElementById("v_" + a)) await this.betik("js/varlik/" + a + ".js"); goster(0.03 + ++i * 0.2); }));
        for (const b of OYUN2_BETIK) await this.betik(b);
        await new Promise(r => setTimeout(r, 30)); await G2.yukle(v => goster(0.65 + v * 0.35)); goster(1);
      } catch (h) { this.secildi = 0; window.OYUN2 = false; D?.classList.remove("yukle"); const m = document.getElementById("secim_ipucu"); if (m) { m.textContent = h.message || String(h); m.classList.add("hata"); } console.error(h); if (typeof G2 !== "undefined") return hata_goster(h); return; }
    }
    document.getElementById("bekle").hidden = false; document.getElementById("bekle").textContent = "Elementlere Karşı\n" + this.yazi(6) + "..."; await new Promise(r => setTimeout(r, 30)); D?.remove(); removeEventListener("keydown", this.tus); this.bitti = true; ana();
  },
  goster() {
    const p = new URLSearchParams(location.search).get("oyun"); let don = 0; try { if (sessionStorage.getItem("tekrar")) { don = +sessionStorage.getItem("son_oyun"); sessionStorage.removeItem("tekrar"); } } catch { /* yok */ }
    document.getElementById("bekle").hidden = true; const D = document.getElementById("secim"); if (!D) return this.basla(1);
    const d = this.dil(); if (d === "ar" || d === "fa") D.dir = "rtl"; document.getElementById("secim_soru").textContent = this.yazi(0); document.getElementById("secim_ipucu").textContent = this.yazi(5); document.getElementById("secim_bilgi").textContent = this.yazi(6) + "...";
    const K = [1, 2].map(n => { const k = document.getElementById("kart" + n); k.querySelector("b").textContent = this.yazi(n * 2 - 1); k.querySelector("span").textContent = this.yazi(n * 2); if (typeof SECIM_RESIM !== "undefined") k.querySelector("i").style.backgroundImage = `url(${SECIM_RESIM[n - 1]})`; k.addEventListener("click", () => this.basla(n)); return k; });
    D.hidden = false; if (p === "1" || p === "2") return this.basla(+p); if (don) return this.basla(don);
    let s = 1; try { s = +sessionStorage.getItem("son_oyun") || 1; } catch { /* yok */ } const odak = n => { s = n; K[n - 1].focus({ preventScroll: true }); }; odak(s);
    this.tus = e => { if (e.key === "1" || e.key === "2") this.basla(+e.key); else if (e.key === "ArrowLeft" || e.key === "ArrowUp") odak(1); else if (e.key === "ArrowRight" || e.key === "ArrowDown") odak(2); }; addEventListener("keydown", this.tus);
    let once = true; const kol = () => { if (this.bitti || this.secildi) return; let P = []; try { P = [...(navigator.getGamepads?.() || [])].filter(Boolean); } catch { /* izin yok */ } for (const q of P) { const x = q.axes[0] || 0; if (x < -0.5 || q.buttons[14]?.pressed) odak(1); else if (x > 0.5 || q.buttons[15]?.pressed) odak(2); if (q.buttons[0]?.pressed && !once) this.basla(s); } once = P.some(q => q.buttons[0]?.pressed); requestAnimationFrame(kol); }; kol();
  },
  /** menüden seçim ekranına dönüş */
  degistir() { try { oyun.sakla(); } catch { /* kayıt yok */ } if (oyun) oyun.cikti = true; if (/[?&]oyun=/.test(location.search)) location.href = location.pathname; else location.reload(); },
};
