"use strict";
// =====================================================================
//                               BAŞLANGIÇ
// =====================================================================
let oyun = null, koptu = false;

function yukleniyor(oran = 0) {
  M.kare_basla(oran);
  ekran.fill([12, 8, 28]);
  isik(500, 270, 420, [110, 60, 160]);
  yaz("ELEMENTLERE KARŞI", 500, 260, ALTIN, 48, true, "baslik");
  yaz("Direct by Kayra Özyer", 500, 320, [255, 232, 160], 20);
  Ciz.rect(ekran, [40, 30, 66], [330, 384, 340, 14], 0, 7);
  Ciz.rect(ekran, ALTIN, [330, 384, Math.max(14, 340 * oran), 14], 0, 7);
  yaz("Hazırlanıyor...", 500, 420, GRI, 16);
  M.goster();
}

function olaylari_isle() {
  while (oyun && olaylar.length) oyun.olay(olaylar.shift());
}

function hata_goster(h) {
  const k = document.getElementById("mesaj");
  k.textContent = "Bir sorun oldu: " + (h && h.message || h) + "\n\nSayfayı yenile. Tekrar ederse tarayıcını ve ekran kartı sürücünü güncelle.";
  k.hidden = false;
  console.error(h);
}

const bir_kare = () => new Promise(r => requestAnimationFrame(r));

async function ana() {
  try {
    await M.pencere();
  } catch (h) { return hata_goster(h); }
  document.getElementById("bekle").hidden = true;
  giris_kur();
  tuval.addEventListener("webglcontextlost", e => {         // sürücü yenilendi: kayıt durur, sayfa kendini toparlar
    e.preventDefault();
    koptu = true;
    if (window.TEST) return;
    const son = +sessionStorage.getItem("koptu") || 0;
    sessionStorage.setItem("koptu", Date.now()); sessionStorage.setItem("tekrar", "1");      // aynı oyun yeniden açılır
    if (Date.now() - son < 60000) return hata_goster("ekran kartı bağlantısı koptu. Grafik ekranından daha düşük bir kalite seçmeyi dene.");
    oyun.sakla();
    oyun.cikti = true;
    setTimeout(() => location.reload(), 800);
  });
  yukleniyor(0.1);
  await bir_kare();
  if (window.OYUN2) {                                       // 2. oyunun zemin ve duvar dokuları
    try { await G2.zeminler(v => { if (!window.TEST) yukleniyor(0.1 + v * 0.85); }); G2.hazir = true; } catch (h) { return hata_goster(h); }
  }
  oyun = new Menuler();
  oyun.kare(0);                                             // ilk karede menünün çizimleri hazırlanır
  M.goster();
  if (window.TEST) { window.HAZIR = true; return; }                                 // sınama kendi karelerini çizdirir
  let once = performance.now();
  const kare = simdi => {
    if (koptu) return;
    const dt = Math.min(Math.max(0, simdi - once) / 1000, 0.05);
    once = simdi;
    try {
      Kol.oku(dt);
      olaylari_isle();
      oyun.kare(dt);
      M.goster();
    } catch (h) { return hata_goster(h); }
    requestAnimationFrame(kare);
  };
  requestAnimationFrame(kare);
}
if (window.TEST) ana(); else Secim.goster();
