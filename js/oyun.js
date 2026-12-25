const W = 1000, H = 600;
// ---------------- denge ayarları (istersen buradan değiştir) ----------------
const CAN = 100;
const YETENEK_CARPANI = 1.4;  // yetenek hasarı
const ATIS_CARPANI = 1.3;  // karakterin normal atış hasarı
const GUC_CARPANI = 1.3;  // karakter gücü hasarı
const BEYAZ = [255, 255, 255], SIYAH = [0, 0, 0], ALTIN = [255, 208, 84];
const GRI = [196, 196, 214];

const KUTU_BOY = [[20, 2], [18, 3], [16, 3], [14, 3]];           // konuşma kutusunun yazı boyları
function renk(h) {
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
}

function karistir(a, b, t) {
  return aralik(3).map(i => Math.trunc(a[i] + (b[i] - a[i]) * t));
}

function acik(c, t = 0.35) {
  return karistir(c, BEYAZ, t);
}

function koyu(c, t = 0.4) {
  return karistir(c, SIYAH, t);
}

function sinirla(v, a, b) {
  return v < a ? a : v > b ? b : v;
}

function tr_buyuk(s) {
  return s.replaceAll("i", "İ").replaceAll("ı", "I").toUpperCase();
}
// element: gök üst, orta, ufuk, dağ, zemin, güneş rengi
const TEMA = [
  [[0.05, 0.015, 0.035], [0.26, 0.06, 0.05], [0.86, 0.3, 0.1], [0.23, 0.12, 0.11], [0.2, 0.13, 0.12], [1, 0.58, 0.26]],
  [[0.012, 0.035, 0.11], [0.05, 0.17, 0.32], [0.32, 0.58, 0.7], [0.16, 0.26, 0.35], [0.2, 0.28, 0.32], [0.8, 0.93, 1]],
  [[0.15, 0.1, 0.22], [0.55, 0.29, 0.25], [0.96, 0.68, 0.4], [0.5, 0.3, 0.19], [0.36, 0.25, 0.16], [1, 0.78, 0.48]],
  [[0.07, 0.22, 0.42], [0.3, 0.56, 0.72], [0.8, 0.89, 0.84], [0.3, 0.43, 0.4], [0.27, 0.3, 0.2], [1, 0.95, 0.8]],
  [[0.02, 0.045, 0.16], [0.09, 0.24, 0.44], [0.55, 0.74, 0.86], [0.33, 0.44, 0.58], [0.46, 0.6, 0.7], [0.88, 0.95, 1]],
  [[0.018, 0.014, 0.06], [0.11, 0.09, 0.22], [0.36, 0.3, 0.5], [0.2, 0.18, 0.3], [0.2, 0.19, 0.27], [0.78, 0.8, 1]],
];
const KALITE = [
  ["Düşük", {golge: 0, olcek: 0.75, arka: 0.45, msaa: 0, sprite: 1.3, bloom: 1, huzme: 0, yansima: 0, detay: 0, parca: 0.45}],
  ["Orta", {golge: 1, olcek: 1.0, arka: 0.6, msaa: 2, sprite: 2.0, bloom: 1, huzme: 1, yansima: 1, detay: 1, parca: 0.8}],
  ["Yüksek", {golge: 2, olcek: 1.0, arka: 0.85, msaa: 4, sprite: 2.6, bloom: 1, huzme: 1, yansima: 1, detay: 2, parca: 1.0}],
  ["Ultra", {golge: 3, olcek: 1.25, arka: 1.1, msaa: 4, sprite: 3.2, bloom: 1, huzme: 1, yansima: 1, detay: 3, parca: 1.3}],
];

function panel(r, rk = [18, 14, 36], alfa = 205, kenar = null, yuvarlak = 12, kalin = 2, s = null) {
  let [x, y, en, boy] = r;
  Ciz.rect(ekran, [...rk, alfa], [x, y, en, boy], 0, yuvarlak);
  if (yuvarlak && boy > 30) {
    Ciz.rect(ekran, [255, 255, 255, 11], [x + 3, y + 3, en - 6, Math.min(26, boy * 0.4)], 0, Math.max(2, yuvarlak - 3));
  }
  if (kenar?.length > 0) {
    Ciz.rect(ekran, kenar, [x, y, en, boy], kalin, yuvarlak);
  }
}

function yildiz_noktalari(x, y, r, n = 5, ic = 0.45, don = 0) {
  return aralik(n * 2).map(i => [x + Math.cos(don + i * Math.PI / n) * r * (mod(i, 2) === 0 ? 1 : ic), y + Math.sin(don + i * Math.PI / n) * r * (mod(i, 2) === 0 ? 1 : ic)]);
}

function yildirim(a, b, rk, kalin = 8, s = null, sapma = 20) {
  let p = [a, ...aralik(1, 9).map(i => [a[0] + (b[0] - a[0]) * i / 9 + rast.uniform(-sapma, sapma), a[1] + (b[1] - a[1]) * i / 9 + rast.uniform(-sapma, sapma)]), b];
  for (const [u, v] of esle(p, p.slice(1))) {
    isik_cizgi(u, v, kalin * 3.2, rk, 0.55);
  }
  Ciz.lines(ekran, hdr(acik(rk, 0.35), 1.3), false, p, Math.max(1.5, kalin * 0.55));
  Ciz.lines(ekran, [330, 330, 340], false, p, Math.max(1, kalin * 0.22));
  if (kalin >= 5) {  // yan kollar
    for (let _i of aralik(2)) {
      let i = rast.randint(2, 7);
      let [x, y] = p[i];
      let q = [[x, y]];
      for (let _i = 0; _i < 3; _i++) {
        x = x + rast.uniform(-26, 26); y = y + rast.uniform(4, 26);
        q.push([x, y]);
      }
      Ciz.lines(ekran, acik(rk, 0.3), false, q, Math.max(1, kalin * 0.2));
    }
  }
}
// =====================================================================
//                                VERİLER
// =====================================================================
// element: ad, renk, koyu renk, büyük boss, giriş repliği
const ELEMENT = [
  ["Ateş", [255, 110, 35], [120, 28, 16], "Alev Lordu Pyra", "Küllerin arasından doğdum. Sen de küle döneceksin."],
  ["Su", [55, 150, 255], [14, 50, 120], "Derinlerin Anası Mara", "Okyanus unutmaz. Boğulan her çığlık bende saklı."],
  ["Toprak", [185, 140, 75], [80, 56, 32], "Dağ Devi Gorm", "Bin yıl uyudum. Beni uyandıran pişman olur."],
  ["Hava", [175, 240, 215], [50, 110, 105], "Kasırga Kraliçesi Vayu", "Nefesin bana ait. İstediğim an geri alırım."],
  ["Buz", [150, 225, 255], [40, 90, 150], "Ayaz Kralı Frost", "Zaman bile bende donar. Sıra kalbinde."],
  ["Yıldırım", [255, 228, 65], [110, 88, 10], "Yıldırım Efendisi Volt", "Gözünü kırptığında çoktan vurulmuş olacaksın."],
];
const TANRILAR = "Thor Zeus Poseidon Hades Ares Athena Apollon Odin Loki Anubis Ra Susanoo Shiva Erlik Tengri".split(" ");
const TANRI_RENK = [
  [120, 180, 255],
  [255, 225, 90],
  [40, 200, 200],
  [140, 90, 255],
  [235, 60, 50],
  [110, 170, 230],
  [255, 190, 60],
  [160, 175, 205],
  [70, 215, 100],
  [215, 170, 50],
  [255, 150, 40],
  [90, 110, 235],
  [100, 160, 255],
  [200, 40, 70],
  [110, 205, 255],
];
const TANRI_ELEMENT = [5, 5, 1, 0, 0, 3, 3, 4, 4, 2, 2, 1, 4, 0, 3];
const TANRI_UNVAN = [
  "Gök Gürültüsü Tanrısı",
  "Olimpos'un Kralı",
  "Denizlerin Efendisi",
  "Yeraltının Hükümdarı",
  "Savaş Tanrısı",
  "Bilgelik Tanrıçası",
  "Güneş ve Sanat Tanrısı",
  "Her Şeyin Babası",
  "Hile Tanrısı",
  "Ölülerin Rehberi",
  "Güneş Tanrısı",
  "Fırtına Tanrısı",
  "Yıkım ve Dönüşüm",
  "Yeraltı Hanı",
  "Gök Tanrı",
];
// ---------- her düşmanın kendi sözleri: (giriş satırları, yenilince söylediği) ----------
const BOSS_SOZ = [
  [["Bugün ilk nöbetim. Lütfen çabuk pes et!"], "Ustam bana hiç su içmeyi öğretmemişti..."],
  [["Bu köprüden kül olmadan geçen olmadı."], "Köprü senin. Korkuluklar sıcak, dikkat et."],
  [["Üç gündür dumanını takip ediyorum."], "Avcıydım... av oldum. Ne tuhaf bir gün."],
  [["Zırhım lavda dövüldü. Sen neyle dövüldün?"], "Zırhım çatladı ama gururum hâlâ sıcak."],
  [["Küllerin arasından doğdum. Sen de küle döneceksin.", "Dört adamımı geçtin. Ben beşinci değilim, SONUNCUYUM.", "Sen: O zaman mangalı yakalım."], "Ateşim sönüyor... Kıvılcımımı sen taşı, çocuk."],
  [["Yüzme biliyor musun? Bilmiyorsan kötü oldu."], "Blup... Ben de aslında yüzme bilmiyordum."],
  [["Gelgit benden izin alır, sen almadın."], "Dalga geri çekildi. Ben de çekiliyorum."],
  [["Oklarım ıslak ama keskin."], "Son okum denize düştü. Balıklar güler artık."],
  [["Mercan kapıyı üç yüz yıldır ben tutuyorum."], "Üç yüz yıl... Nihayet oturabileceğim."],
  [["Okyanus unutmaz. Boğulan her çığlık bende saklı.", "Senin çığlığını da rafa kaldıracağım.", "Sen: Rafta yer açma, kalmayacağım."], "Fırtına dindi... Denizi ilk kez bu kadar sessiz duyuyorum."],
  [["Çamur atmayı seviyorum. Hazır mısın?"], "Yüzüm çamura battı. En azından tanıdık."],
  [["Bu taşların hepsine isim verdim. Ezme!"], "Osman'a iyi bak... O gri olan taş."],
  [["Ayak sesin iki kilometre öteden belliydi."], "Bir daha parmak ucunda gel, ayıp oluyor."],
  [["Kalkanım bir dağdan kesildi."], "Dağdan kesilen kalkan... dağa geri dönüyor."],
  [["Bin yıl uyudum. Beni uyandıran pişman olur.", "Kahvaltıdan önce kavga etmeyi hiç sevmem.", "Sen: Alarmı beş dakika erteleyelim mi?"], "Tekrar uyuyacağım... Bu kez bin yıl daha. Ses yapma."],
  [["Uçurtmamı gördün mü? Yok mu? O zaman dövüşelim."], "Uçurtmam... işte orada. Teşekkürler."],
  [["Rüzgâr adını fısıldadı. Beğenmedim."], "Rüzgâr şimdi adını bağırıyor. Tamam, güzelmiş."],
  [["Okumu fırtınaya bırakırım, o seni bulur."], "Rüzgâr yön değiştirdi. Hiç hesaplamamıştım."],
  [["Bulutların kapısı kapalı. Ziyaret saati bitti."], "Kapı açık kaldı. Cereyan yapacak..."],
  [["Nefesin bana ait. İstediğim an geri alırım.", "Bir kanat çırpışımla köyler taşınır.", "Sen: Taşınma işine girsen zengin olurdun."], "Kanatlarım yoruldu. Gökyüzü artık sana emanet."],
  [["B-b-ben üşümüyorum, sen t-t-titriyorsun!"], "İtiraf ediyorum... çok üşüyordum."],
  [["Buzun altında kimler var, bilmek istemezsin."], "Buz çatladı. İçerisi düşündüğümden aydınlıkmış."],
  [["Kar izini örter. Kimse seni bulamaz."], "Kendi izimi kaybettim... Kış ne kadar uzunmuş."],
  [["Buzdan duvarım hiç erimedi."], "Eriyorum. Garip, hoşuma gitti."],
  [["Zaman bile bende donar. Sıra kalbinde.", "Tacım kırağıdan, sabrım buzuldan.", "Sen: Bir battaniye ister misin?"], "Battaniye teklifin... hâlâ geçerli mi?"],
  [["Saçım hep böyle, sorma!"], "Pilim bitti. Gerçekten."],
  [["Bu telin üstünden geçen çarpılır."], "Sigortam attı. Ustayı çağırın."],
  [["Şimşekten kaçılmaz, sadece sayılır: bir, iki..."], "...üç. Sen benden önce saydın."],
  [["Fırtınanın kapısını ben tutarım. Zil de çalışmıyor."], "Buyur geç. Zil artık çalışıyor, duyuyor musun?"],
  [["Gözünü kırptığında çoktan vurulmuş olacaksın.", "Beş efendi düştü. Hepsinin gücü bende toplandı!", "Sen: Fişini çekmeye geldim."], "Işıklar sönüyor... Yukarıda biri seni izliyor. Dikkat et."],
  [["Mjölnir bugün keyifli. Senin için kötü haber.", "Sen: Seni bir yerden tanıyorum.", "Dostluk başka, arena başka!"], "HA! Asgard'da bu gece senin şerefine içilecek!"],
  [["Olimpos'a merdivenle çıkan ilk kişisin.", "Sen: Asansör bozuktu.", "Aşağıyı yıldırımla ineceksin!"], "Tahtımı ısıtmayı bırak da sakalımı topla, oğlum."],
  [["Üç dişli mızrağım, bir de sabrım var. Sabrım bitti.", "Sen: Mızrağı da bitirelim.", "Yedi deniz üstüne gelsin!"], "Denizler sana yol verecek. Sadece... çöp atma."],
  [["Herkes sonunda bana gelir. Sen erken geldin.", "Sen: Randevum yoktu, haklısın.", "Kerberos, misafirimiz var!"], "İlk kez biri kapımdan geri dönüyor. Köpeğim seni sevdi."],
  [["SAVAŞ! Sonunda biri kapıyı tekmeyle açtı!", "Sen: Kapı açıktı aslında.", "Fark etmez! SALDIR!"], "Bin savaş kazandım. En güzeli kaybettiğim buymuş."],
  [["Yedi hamle sonra yenileceksin. Hesapladım.", "Sen: Sekizinci hamleyi de hesapladın mı?", "...Bu soru planda yoktu."], "Hesap hatası bende. Bugün öğretmen sensin."],
  [["Önce bir şarkı, sonra bir güneş patlaması.", "Sen: Şarkıyı geçebilir miyiz?", "Sanata saygısızlık! Güneş çarpsın!"], "Lirimin teli koptu... Yine de güzel bir final oldu."],
  [["Bir gözümü bilgelik için verdim. Seni o gözle gördüm.", "Sen: Peki sonunu da gördün mü?", "Gördüm. Yine de dövüşeceğim."], "Kuzgunlarım bunu dokuz dünyaya anlatacak. Ben zaten biliyordum."],
  [["Ben aslında burada değilim. Ya da öyleyim.", "Sen: Hangisi gerçek?", "Vurduğun olmayan!"], "Yenilmiş gibi yapıyorum... Tamam, yapmıyorum. Acıdı."],
  [["Kalbini tüyle tartacağım.", "Sen: Kahvaltıyı fazla kaçırdım, sayılır mı?", "Terazi şaka anlamaz, ölümlü."], "Terazi dengede. Kalbin tüyden hafif çıktı. Geç."],
  [["Ben doğmazsam sabah olmaz!", "Sen: O zaman öğleye kadar bitirelim.", "Gözüm üstünde. İkisi birden."], "Gün batıyor... Merak etme, yarın yine doğarım."],
  [["Sekiz başlı ejderi kestim. Sen tek başlısın.", "Sen: Tek ama dolu.", "Fırtına, kılıcım ol!"], "Kılıcımı kınına soktum. Rüzgâr sana boyun eğdi."],
  [["Dans başlayınca evren susar.", "Sen: Ben pek dans bilmem.", "O zaman son figürünü öğreneceksin."], "Her yıkım bir başlangıçtır. Bu dansı sen yönettin."],
  [["Dokuz kat yerin altından geldim, güneş gözümü alıyor.", "Sen: Perdeyi çekelim mi?", "Karanlığı ben getirdim, sağ ol."], "Dokuz kat aşağı ineceğim... Merdivenler yine beni bekler."],
  [["Gök benim otağım, yıldızlar çadırımın çivisi.", "Sen: Misafir kabul ediyor musun?", "Önce yiğitliğini göster, sonra kımız içeriz."], "Kut artık sende. Gök, adını yıldızlarla yazacak."],
  [["Seni ben yazdım. Sonunu da ben yazacağım.", "Sen: Kalemi bırakma vakti geldi.", "Son sayfaya hoş geldin."], "Kalemim düştü... Al onu. Bundan sonrasını sen yaz."],
];
const EFENDI_SON = "Altımız birden... ve yine de yetmedi. Elementler sana selam duruyor.";
// =====================================================================
//                 HAREKETLER ve KOMBOLAR  (F yumruk, E tekme)
// =====================================================================
const BOSS_HASAR = 1.5;  // bossların bütün vuruşları için çarpan
// gövdenin özel duruşları: egim (gövde açısı), kayma, bacaklar (diz, ayak), kollar (dirsek, el)
const DURUS = {
  30: {egim: 10, dx: 0, dy: 44, sol: [[116, 246], [120, 272]], sag: [[188, 238], [180, 272]], ksol: [[100, 160], [116, 184]], ksag: [[200, 160], [214, 140]]},
  31: {egim: -46, dx: -14, dy: 50, sol: [[176, 252], [214, 272]], sag: [[192, 250], [240, 264]], ksol: [[92, 160], [84, 186]], ksag: [[200, 150], [222, 130]]},
  32: {egim: 9, dx: 5, dy: 4, sol: [[122, 238], [98, 272]], sag: [[190, 234], [196, 272]], ksol: [[104, 158], [126, 142]], ksag: [[214, 134], [256, 128]]},
  33: {egim: 15, dx: 8, dy: 5, sol: [[124, 238], [100, 272]], sag: [[192, 234], [198, 272]], ksol: [[168, 142], [246, 130]], ksag: [[200, 162], [180, 142]]},
  34: {egim: -20, dx: -6, dy: 0, sol: [[146, 236], [140, 272]], sag: [[204, 186], [258, 158]], ksol: [[98, 158], [82, 134]], ksag: [[204, 160], [192, 184]]},
  35: {egim: 42, dx: -34, dy: -6, sol: [[176, 192], [150, 228]], sag: [[190, 186], [164, 222]], ksol: [[150, 176], [176, 196]], ksag: [[190, 170], [184, 200]]},
  36: {egim: -7, dx: 0, dy: -8, sol: [[138, 232], [126, 266]], sag: [[186, 214], [170, 246]], ksol: [[102, 164], [112, 190]], ksag: [[214, 112], [212, 62]]},
  37: {egim: -30, dx: -16, dy: 0, sol: [[168, 218], [148, 242]], sag: [[194, 232], [236, 268]], ksol: [[94, 128], [72, 102]], ksag: [[206, 130], [228, 104]]},
  38: {egim: -8, dx: 0, dy: 0, sol: [[122, 226], [108, 250]], sag: [[178, 214], [156, 244]], ksol: [[98, 128], [84, 98]], ksag: [[204, 152], [212, 178]]},
  39: {egim: -12, dx: -4, dy: 46, sol: [[128, 246], [130, 272]], sag: [[202, 262], [258, 268]], ksol: [[102, 166], [98, 192]], ksag: [[202, 158], [216, 178]]},
};
// ad, nasıl yapılır, açıklama, gösterim kareleri
const HAREKETLER = [
  ["Eğil", "Ctrl  (ya da C)", "Boyun yarıya iner, yüksek mermiler üstünden geçer.", [0, 30, 30, 30]],
  ["Kayma", "koşarken Ctrl", "Yerde hızla kayarsın, mermilerin altından geç.", [12, 31, 31, 31]],
  ["Ters Takla", "havada Boşluk", "İkinci zıplama: havada ters takla atarsın.", [5, "t", "t", 6]],
  ["Duvar Zıplaması", "duvarda Boşluk", "Kenardaki duvardan takla atarak geri fırlarsın.", [38, "t", "t", 6]],
  ["Duvarda Kayma", "duvara doğru yürü", "Düşerken duvara tutunup yavaşça inersin.", [38, 38, 38, 38]],
  ["Süper Zıplama", "Ctrl basılı + Boşluk", "Biraz çök, sonra çok daha yükseğe sıçra.", [30, 30, 36, 5]],
  ["Geri Takla", "Ctrl + geri yön + Boşluk", "Geriye takla: kısa süre hiçbir şey değmez.", [30, "t", "t", 0]],
  ["Yuvarlanma", "Ctrl + Shift", "Yerde yuvarlanır, mermilerin içinden geçersin.", [30, "y", "y", 30]],
];
// ad, tuşlar, durum, durum yazısı, açıklama, işlev, gösterim kareleri. Uzun olan önce denenir.
const KOMBOLAR = [
  ["Kozmik Bitiriş", "FFEEF", "yer", "", "Dev patlama. En güçlü kombo!", "kozmik", [32, 33, 34, 39, 36]],
  ["Ejder Kükremesi", "EEFFE", "yer", "", "Önüne ateş yelpazesi püskürtür.", "ejder", [34, 39, 32, 33, 34]],
  ["Işık Yumruğu", "FFFE", "yer", "", "Her şeyi delip geçen ışık dalgası.", "isik", [32, 33, 32, 34]],
  ["Kasırga Tekmesi", "FEFE", "yer", "", "Dönerek ilerler, dört kez vurur.", "kasirga", [32, 34, "d", "d"]],
  ["Yıldız Yağmuru", "EFEF", "yer", "", "Hedefi kovalayan beş yıldız.", "yildizlar", [34, 32, 34, 36]],
  ["Üçlü Yumruk", "FFF", "yer", "", "Üçüncü yumruk düşmanı iter.", "uclu", [32, 33, 32, 0]],
  ["Dönen Tekme", "FFE", "yer", "", "Etrafına vurur, yakın mermileri siler.", "donen", [32, 33, "d", 34]],
  ["Aparkat", "EEF", "yer", "", "Aşağıdan yukarı; seni de havaya kaldırır.", "aparkat", [34, 39, 36, 36]],
  ["Yer Sarsan", "EEE", "yer", "", "Yeri titretir, iki yana şok dalgası.", "sarsan", [34, 39, 37, 30]],
  ["Yumruk Fırtınası", "FEF", "yer", "", "Göz açtırmayan altı hızlı yumruk.", "firtina", [32, 33, 32, 33]],
  ["Hava Üçlüsü", "FFF", "hava", "havada", "Havada asılı kalıp üç kez vurur.", "havauclu", [32, 33, 32, 6]],
  ["Hava Değirmeni", "EEF", "hava", "havada", "Havada dönerek çevreye vurur.", "degirmen", [34, "t", "t", 6]],
  ["Yükselen Yumruk", "F", "egik", "Ctrl basılı", "Çömeldiğin yerden göğe yumruk.", "yukselen", [30, 36, 36, 6]],
  ["Süpürme", "E", "egik", "Ctrl basılı", "Yerdeki kutuları ve alçak mermileri süpürür.", "supurme", [30, 39, 39, 30]],
  ["Kayan Kesik", "F", "kay", "kayarken", "Kayarken enerji kesiği.", "kesik", [31, 31, 32, 0]],
  ["Kayan Çelme", "E", "kay", "kayarken", "Vurur ve seni takla ile havaya atar.", "celme", [31, 39, "t", 6]],
  ["Omuz Darbesi", "F", "yuvar", "yuvarlanırken", "Yuvarlanmadan güçlü omuz.", "omuz", ["y", "y", 33, 0]],
  ["Şimşek Yumruk", "F", "siyril", "Shift ardından", "Sıyrılırken çakan yumruk.", "simsek", [12, 32, 32, 0]],
  ["Gölge Geçişi", "E", "siyril", "Shift ardından", "Bossun arkasına ışınlanıp tekmeler.", "golge", [12, 38, 34, 34]],
  ["Takla Yıldızları", "F", "takla", "takla atarken", "Taklanın içinden üç yıldız.", "taklayildiz", ["t", "t", 32, 6]],
  ["Salto Tekmesi", "E", "takla", "takla atarken", "Taklanın hızıyla topuk darbesi.", "salto", ["t", "t", 37, 6]],
  ["Duvar Dalgası", "F", "duvar", "duvar zıplaması ardından", "Duvardan sekip dev dalga atar.", "duvardalga", [38, "t", 32, 6]],
  ["Duvar Roketi", "E", "duvar", "duvar zıplaması ardından", "İmlece doğru roket gibi uçar.", "roket", [38, "t", 37, 37]],
  ["Göktaşı Dalışı", "E", "dalis", "havada S basılı", "Yere çakılır, patlama yapar.", "goktasi", [6, 37, 37, 30]],
];

function _bosslar() {
  let ad, k, unvan;
  let liste = [];
  for (let i = 0; i < 30; i++) {
    let e = Math.floor(i / 5);
    k = mod(i, 5);
    let el = ELEMENT[e];
    if (k === 4) {
      ad = el[3];
      unvan = `${el[0]} Elementinin Efendisi`;
    } else {
      ad = `${el[0]} ${eleman(["Çırağı", "Bekçisi", "Avcısı", "Muhafızı"], k)}`;
      unvan = `${el[0]} Elementi`;
    }
    liste.push({ad: ad, e: e, tur: k, renk: el[1], soz: BOSS_SOZ[i][0], veda: BOSS_SOZ[i][1], unvan: unvan});
  }
  for ([k, ad] of sirali(TANRILAR)) {
    liste.push({ad: ad, e: TANRI_ELEMENT[k], tur: 5, renk: TANRI_RENK[k], unvan: TANRI_UNVAN[k], soz: BOSS_SOZ[30 + k][0], veda: BOSS_SOZ[30 + k][1]});
  }
  liste.push({ad: "Yaratıcı Kayra", e: 5, tur: 6, renk: [255, 215, 110], unvan: "Her Şeyi Yazan", soz: BOSS_SOZ[45][0], veda: BOSS_SOZ[45][1]});
  return liste;
}
const BOSLAR = _bosslar();
const DIYALOG = [
  "Saçın güzelmiş. Yazık olacak.",
  "Kahvemi yarım bıraktırdın.",
  "Yine mi bir kahraman?",
  "Bugün hiç havamda değilim.",
  "O kostümü nereden aldın?",
  "Annen burada olduğunu biliyor mu?",
  "Seni rüyamda görmüştüm.",
  "Kaçmak için son şansın.",
  "Ben ısınmadım bile.",
  "Sessizlik... sonra fırtına.",
  "Geçen kahraman da öyle demişti.",
  "Tuşlara hızlı bas, lazım olacak.",
  "Bu sahne benim!",
  "Hmm. Daha uzun sanıyordum.",
  "Kuralları ben koyarım.",
  "Öğle arasıydı ama neyse.",
  "Cesaretine bir puan.",
  "Gözlerini kırpma.",
  "Müziği duyuyor musun? Güzel, değil mi?",
  "Dostlarım senden bahsetti.",
  "Kaybedersen ağlamak yok.",
  "Hazır ol. Ya da olma.",
  "Bu iş uzayacak gibi.",
];
// ad, saç/başlık, ten, göz, kıyafet, aksesuar, giriş sözü
const KARAKTER = [
  ["Yıldız Büyücüsü", "ffdc46", "ffcda0", "141428", "1ebebe", "", "Yıldızlar bugün benden yana."],
  ["Gece Bekçisi", "222233", "ffcda0", "3355aa", "333355", "kulak pelerin", "Gece uyumaz. Ben de."],
  ["Kızıl Şimşek", "dd2222", "ffcda0", "cc8800", "cc1111", "anten", "Sen göz kırpana kadar biter."],
  ["Demir Muhafız", "aaaabb", "c9a688", "2288aa", "777788", "maske", "Buradan kimse geçemez."],
  ["Gök Kanat", "3366ff", "ffcda0", "141428", "2255cc", "kanat", "Yukarıdan her şey küçük görünür."],
  ["Orman Okçusu", "227733", "ffcda0", "141428", "115522", "pelerin", "Okum hedefini bilir."],
  ["Buz Prensi", "cceeff", "ddeeff", "0066ff", "66bbee", "tac", "Sakin ol. Ya da donarsın."],
  ["Lav Savaşçısı", "ff5500", "bb6644", "ffcc00", "881100", "boynuz", "Ortalık biraz ısınacak!"],
  ["Mor Kahin", "8833cc", "ffcda0", "bb33bb", "5511aa", "tac pelerin", "Sonunu çoktan gördüm."],
  ["Altın Şövalye", "ffcc22", "ffcda0", "141428", "cc9900", "maske pelerin", "Onurum için!"],
  ["Siber Ninja", "111111", "8a8a99", "00aa66", "222233", "maske anten", "Hedef kilitlendi."],
  ["Deniz Muhafızı", "008899", "99ddcc", "001133", "006677", "tac", "Dalgalar arkamda."],
  ["Kedi Çevik", "444444", "ffcda0", "339900", "333333", "kulak", "Dokuz canım var, ya senin?"],
  ["Güneş Kızı", "ffee55", "d99a6c", "442200", "ff8800", "tac kanat uzun", "Gölgeler çekilsin!"],
  ["Kuantum", "00dddd", "ccffff", "aa00aa", "4400cc", "anten kanat", "Aynı anda her yerdeyim."],
  ["Kaya Dev", "776655", "a8988a", "aa6600", "665544", "boynuz iri", "Kaya yerinden oynamaz."],
  ["Pembe Kasırga", "ff55aa", "ffcda0", "141428", "dd3388", "pelerin maske uzun", "Tutunacak bir şey bul!"],
  ["Uzay Kaşifi", "eeeeee", "ffcda0", "0044aa", "dddddd", "anten fanus", "Yeni bir dünya, eski dertler."],
  ["Ejder Ruhu", "118844", "66bb77", "cc2200", "006633", "boynuz kanat", "İçimdeki ejder uyandı."],
  ["Kozmik Kral", "ffffff", "bb99ff", "ddaa00", "221155", "tac kanat pelerin", "Evren benim tahtım."],
  ["İlahi Savaşçı", "ffffaa", "ffcda0", "0099dd", "ddaa22", "tac kanat pelerin", "Işık benimle yürüyor."],
  ["Tanrıların Tanrısı", "ffffff", "ffddaa", "dd0000", "6622cc", "tac kanat boynuz pelerin", "Diz çökme sırası sizde."],
  ["Kayra'nın Mirası", "00ffcc", "eeffff", "cc0088", "003355", "tac kanat anten", "Bu hikayeyi artık ben yazıyorum."],
  ["Kadim Savaşçı", "e8e4ff", "e0b48c", "28c850", "1c6b4a", "tac boynuz pelerin", "Bir daha kimse karanlıkta kalmayacak."],
];
// güç adı, açıklama, bekleme, hız, atış aralığı, atış hasarı, mermi sayısı, zırh
const GUC = [
  ["Yıldız Şifası", "canını yeniler", 18, 1, 0.25, 8, 1, 0],
  ["Gece Kalkanı", "5 sn dokunulmazlık", 16, 1.1, 0.25, 8, 1, 0.1],
  ["Şimşek Temizliği", "tüm mermileri siler", 12, 1.5, 0.15, 5, 1, 0],
  ["Demir Yumruk", "tüm düşmanlara ağır darbe", 14, 0.8, 0.4, 18, 1, 0.35],
  ["Fırtına Kanadı", "düşmanları 4 sn sersemletir", 16, 1.3, 0.3, 6, 2, 0],
  ["Gölge Adımı", "imlece ışınlanır", 6, 1.1, 0.22, 9, 1, 0],
  ["Buz Öfkesi", "6 sn 2 kat hasar", 18, 1, 0.25, 8, 1, 0.1],
  ["Lav Coşkusu", "6 sn çok güçlü, hızlı ateş", 16, 1, 0.3, 9, 1, 0.15],
  ["Kahin Yelpazesi", "imlece 24 mermilik yelpaze", 10, 1, 0.3, 7, 2, 0],
  ["Kutsal Güdüm", "hedef bulan mermiler", 9, 0.9, 0.32, 14, 1, 0.25],
  ["Ok Yağmuru", "imlecin üstüne ok yağar", 12, 1.3, 0.2, 7, 1, 0],
  ["Ağır Zaman", "mermiler 6 sn yavaşlar", 15, 1, 0.3, 6, 3, 0.1],
  ["Dokuz Can", "6 sn vurdukça iyileşir", 18, 1.6, 0.2, 6, 1, 0],
  ["Güneş Aynası", "mermileri geri yollar", 12, 1.1, 0.28, 6, 2, 0.1],
  ["Kuantum Halkası", "her yöne 36 mermi", 11, 1.2, 0.25, 8, 1, 0],
  ["Taş Kardeşler", "8 sn iki yardımcı", 20, 0.75, 0.45, 22, 1, 0.45],
  ["Kasırga Küresi", "imlece dev delici küre", 10, 1.3, 0.2, 6, 2, 0],
  ["Zaman Donması", "mermiler 4 sn durur", 17, 1.2, 0.24, 9, 1, 0],
  ["Ejder Deliği", "imleçte kara delik", 13, 1, 0.35, 9, 3, 0.15],
  ["Kozmik Hüküm", "hasar + şifa + temizlik", 30, 1.1, 0.24, 10, 2, 0.2],
  ["İlahi Işık", "şifa + temizlik + ağır darbe", 12, 1.4, 0.12, 18, 3, 0.5],
  ["Panteon", "tüm tanrıların gücü", 10, 1.4, 0.1, 20, 3, 0.55],
  ["Yaradılış", "her şeyi siler", 10, 1.5, 0.1, 22, 4, 0.6],
  ["Kardeşlik Çağrısı", "kurtardığın savaşçılar yardıma koşar", 14, 1.3, 0.18, 12, 2, 0.35],
];
// yetenek: ad, hasar, bekleme, sınıf, tür, renk, açıklama      (0-21 normal, 22+ ULTİ)
const YET = [
  ["Ateş Topu", 60, 7, "top", "ates", [255, 120, 30], "İmlece uçar ve patlar."],
  ["Buz Mızrağı", 65, 7, "ok", "buz", [140, 220, 255], "İmleç yönüne delip geçen 3 mızrak."],
  ["Kasırga", 70, 8, "takip", "kasirga", [170, 235, 220], "Hortum farenin peşinden gider."],
  ["Gök Gürültüsü", 75, 8, "vurus", "yildirim", [255, 235, 90], "İmlece art arda yıldırım düşer."],
  ["Meteor Yağmuru", 85, 9, "vurus", "meteor", [255, 90, 40], "İmlecin olduğu yere meteor yağar."],
  ["Zehir Sisi", 80, 9, "alan", "bulut", [130, 220, 60], "Fareni izleyen zehirli bulut."],
  ["Kara Delik", 100, 11, "alan", "delik", [150, 70, 255], "Mermileri yutar, düşmanı ezer."],
  ["Kristal Kalkan Patlaması", 90, 10, "vurus", "kristal", [100, 255, 235], "İmleçte kristal patlar, sana kalkan verir."],
  ["Ejder Nefesi", 110, 12, "koni", "ejder", [255, 140, 30], "Fareyle yönlendirdiğin alev."],
  ["Işık Kılıcı", 95, 10, "ok", "kilic", [255, 250, 170], "İmlece 3 ışık kesiği."],
  ["Deprem", 105, 12, "dalga", "deprem", [200, 150, 80], "İmlece doğru kayalar fışkırır."],
  ["Hayalet Okları", 115, 12, "ok", "hayalet", [160, 255, 220], "Fareye kıvrılan hayalet oklar."],
  ["Plazma Halkası", 120, 13, "vurus", "halka", [255, 90, 230], "İmleçten büyüyen plazma halkası."],
  ["Ay Kesiği", 125, 13, "ok", "ay", [200, 210, 255], "İmlece dev hilal."],
  ["Güneş Patlaması", 140, 15, "vurus", "nova", [255, 190, 40], "İmleçte güneş toplanıp patlar."],
  ["Zaman Kırığı", 150, 16, "alan", "saat", [120, 200, 255], "Mermileri dondurur, zamanı kırar."],
  ["Yıldız Zinciri", 160, 17, "dalga", "zincir", [255, 220, 120], "İmleçten düşmanlara sıçrar."],
  ["Boşluk Çivisi", 170, 18, "vurus", "civi", [200, 100, 255], "Çiviler her yandan imlece saplanır."],
  ["Anka Kuşu", 190, 20, "takip", "anka", [255, 130, 40], "Anka, fareni takip ederek yakar."],
  ["Galaksi Girdabı", 210, 22, "alan", "girdap", [120, 120, 255], "İmleçte dönen galaksi."],
  ["Kıyamet Işını", 240, 25, "isin", "kiyamet", [255, 50, 70], "Fareyle gezdirdiğin ışın."],
  ["Büyük Patlama", 300, 30, "vurus", "buyuk", [255, 160, 90], "İmleçte dev patlama."],
  ["Yıldırım Kafesi", 180, 15, "alan", "kafes", [120, 210, 255], "İmleçte elektrik kafesi."],
  ["Kan Ayı", 190, 16, "vurus", "kanay", [230, 30, 50], "Kızıl ay imlecin üstüne düşer."],
  ["Elmas Fırtınası", 200, 17, "ok", "elmas", [170, 250, 255], "İmlece elmas yağmuru."],
  ["Ruh Patlaması", 210, 18, "vurus", "ruh", [120, 255, 190], "İmleçten ruhlar fışkırır."],
  ["Neon Kırbaç", 220, 18, "dalga", "kirbac", [255, 40, 200], "Fareyle savurduğun kırbaç."],
  ["Volkan Öfkesi", 235, 19, "vurus", "volkan", [255, 80, 20], "İmlecin altından volkan patlar."],
  ["Kutup Işığı", 250, 20, "takip", "aurora", [80, 255, 170], "Fareni izleyen ışık perdesi."],
  ["Atom Çekirdeği", 265, 21, "top", "atom", [110, 255, 90], "İmlece gidip nükleer patlar."],
  ["Gölge Klonları", 280, 22, "ok", "klon", [150, 110, 230], "Klonların imlece ateş açar."],
  ["Titan Yumruğu", 300, 23, "top", "yumruk", [230, 170, 110], "Dev yumruk imlece iner."],
  ["Süper Nova", 320, 24, "vurus", "supernova", [140, 190, 255], "İmleçte yıldız patlaması."],
  ["Kader Zinciri", 340, 26, "dalga", "kader", [255, 200, 60], "Altın zincirler düşmanı bağlar."],
  ["Sonsuzluk Mührü", 360, 28, "alan", "muhur", [90, 240, 255], "Fareni izleyen mühür."],
  ["Evren Kesiği", 390, 30, "dalga", "kesik", [220, 120, 255], "İmlece doğru ekranı ikiye böler."],
  ["Yaratılış Işığı", 420, 32, "takip", "sutun", [255, 245, 190], "Gökten inen sütun fareni izler."],
  ["Yokluk", 460, 35, "alan", "yokluk", [90, 30, 140], "İmleçteki her şey silinir."],
  ["Zamanın Sonu", 500, 38, "alan", "son", [255, 90, 120], "Saat durur, zaman çöker."],
  ["OMEGA", 600, 45, "isin", "omega", [255, 255, 255], "Fareyle yönettiğin son ışın."],
  ["Yaratıcının Nefesi", 900, 30, "koni", "yaratici", [255, 215, 90], "Kayra'nın gücü, imlece akar."],
  ["Cadının Laneti", 780, 27, "alan", "muhur", [120, 255, 90], "GİZLİ: cadının kendi büyüsü, bu kez senin elinde."],
];
const IYI_Y = 40, GIZLI_Y = 41;  // iyi sonun yeteneği, kurtarılan savaşçıların armağanı
const ULTI = 22;  // bu numaradan sonrakiler ULTİ
const GOREV = [["bolum", 0], ...[2, 4, 6, 9, 12, 15, 18, 21, 25].map(n => ["bolum", n]), ["oldur", 10], ["oldur", 30], ["oldur", 60], ["oldur", 100], ["bos", 1], ["bos", 3], ["bos", 5], ["olum", 5], ["ulti", 10], ["ulti", 40], ["extrem", 1], ["tanri", 1], ["iyi", 1], ["cadi", 1]];
const GOREV_YAZI = {
  bolum: "bölüm geç",
  oldur: "düşman yen",
  bos: "büyük boss yen",
  olum: "kez öl",
  ulti: "ulti kullan",
  extrem: "Extrem'i bitir",
  tanri: "Tanrı modunu yen",
  iyi: "iyi sonu aç",
  cadi: "cadıyı yen",
};
// ad, düşman canı çarpanı, düşman hasarı çarpanı, saldırı temposu
const ZORLUK = [["Kolay", 0.7, 0.6, 0.82], ["Normal", 1, 1, 1], ["Zor", 1.5, 1.4, 1.16]];
const THOR_SOZ = [
  "Kalk, savaşçı! Hikayen burada bitmiyor.",
  "Ben Thor, gök gürültüsünün efendisiyim.",
  "Sana bir şans daha veriyorum.",
  "Bu bölüm boyunca vuruşların 5 KAT güçlü!",
];
// =====================================================================
//                            FİZİK MOTORU  (2D)
// =====================================================================
const ZEMIN = 505;  // yerin üst çizgisi
const TAVAN = 190;  // ayakların çıkabileceği en üst nokta
const YERCEKIMI = 2100;  // piksel / sn²
const AYAK = 0.433;  // sprite ortasından ayağa uzaklık (boyun oranı)
const KAHRAMAN_BOY = 108;
const KAHRAMAN_AYAK = KAHRAMAN_BOY * AYAK;
const ADIM = 1 / 120;  // en uzun fizik adımı
const EN_YUKARI = 186;  // itilen zemin en çok buraya çıkar

/** yürüyen / zıplayan / uçan gövde: hızlanma, sürtünme, yerçekimi ve zemin (havadaki zeminler: Fizik._zeminler) */
class Karakter {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_(x, ayak, hw, ucan = false, platform = true) {
    this.x = x; this.ay = ayak; this.vx = 0.0; this.vy = 0.0; this.hw = hw;
    this.ucan = ucan; this.platform = platform;
    this.istek = 0.0; this.ivme = 3400; this.cekim = 1.0;
    this.yerde = false; this.inis = 0; this.don = false; this.serbest = false;
    this.boyu = 92;  // ayaktan başa çarpışma boyu
    this.ustunde = null; this.once_x = x; this.once_ay = ayak; this.carpti = false;
    this.kenar = 6;  // yan duvara en fazla bu kadar yaklasir
    this.sag = W;  // dünyanın sağ sınırı (bölüm sonunda yol açılınca büyür)
  }

  zipla(hiz) {
    this.vy = -hiz; this.yerde = false;
  }

  adim(dt, platformlar) {
    if (this.don) {
      return;
    }
    if (!this.serbest) {
      let f = this.ivme * (this.yerde || this.ucan ? 1 : 0.62) * dt;
      this.vx += sinirla(this.istek - this.vx, -f, f);
    }
    if (!this.ucan) {
      this.vy = Math.min(1500, this.vy + YERCEKIMI * this.cekim * (this.vy > 0 ? 1.25 : 1) * dt);
    }
    this.once_ay = this.ay; this.once_x = this.x;
    this.x = sinirla(this.x + this.vx * dt, this.hw + this.kenar, this.sag - this.hw - this.kenar);
    this.ay += this.vy * dt;
    if (this.ay < TAVAN && this.vy < 0) {  // ekranın üstünden çıkılmaz
      this.ay = Math.max(this.ay, TAVAN - 40); this.vy = this.vy * 0.8;
    }
    this.yerde = false; this.tasiyan = this.vy >= 0 ? this.ustunde : null; this.ustunde = null;
    if (this.vy >= 0 && this.ay >= ZEMIN) {
      this._kon(ZEMIN);
    }
  }

  /** havadaki katı zemin: üstüne basılır, altına ve yanına çarpılır. once: zeminin bu adımdan önceki yeri */
  zemin_carp(p, once, dt) {
    let sol = p.x - this.hw, sag = p.x + p.w + this.hw, ust = p.y, alt = p.y + p.h, bas = this.ay - this.boyu;
    if (this.don || this.x <= sol || this.x >= sag || this.ay < ust || bas >= alt) {
      return;
    }
    let orta = p.x + p.w / 2, kon = () => { this._kon(ust); this.ustunde = p; };
    if (this.once_ay <= once + 2) {  // yukarıdan geldi
      if (this.vy >= 0 || this.ay > ust + 2) {
        if (this.x > sol + this.hw * 0.5 && this.x < sag - this.hw * 0.5 || this.istek * (orta - this.x) > 0) kon();
        else this.x += (this.x < p.x ? -1 : 1) * Math.min(3, this.hw);
      }
      return;
    }
    let ic = Math.min(this.x - sol, sag - this.x), yan = this.x - sol < sag - this.x ? -1 : 1;
    if (this.once_ay - this.boyu >= once + p.h - 2) {  // alttan geldi: kafasını vurur
      if (this.platform && ic < 9) {                   // kenara değdiyse sıyrılıp geçer
        this.x += yan * ic;
        return;
      }
      if (alt + this.boyu <= ZEMIN) {
        this.ay = alt + this.boyu;
        if (this.vy < 0) { this.vy = 0; this.carpti = true; }
        return;
      }
    }
    if (this.platform) {
      if (this.ay - ust < 20 && this.vy > -260 && this.istek * yan < 0) {  // ayağı kenara yetişti: üstüne çıkar
        kon(); this.x = sinirla(this.x, sol + this.hw * 0.5 + 1, sag - this.hw * 0.5 - 1);
        return;
      }
      if (ic > 30) {                                   // ışınlanıp içine düştü: en yakın boş yere
        let yukari = this.ay - ust, asagi = alt - bas;
        if (yukari < Math.max(asagi, 60) || alt + this.boyu > ZEMIN) { this.ay = ust; this.vy = Math.min(0, this.vy); } else { this.ay += asagi; this.vy = Math.max(0, this.vy); }
        return;
      }
    } else if (this.ucan) {                            // uçan boss kenarından dolanır
      let yukari = this.ay - this.boyu / 2 < p.y + p.h / 2 || alt + this.boyu > ZEMIN - 6;
      if (yukari && this.ay - ust < 14) { this.ay = ust; this.vy = Math.min(0, this.vy); return; }
      if (!yukari && alt - bas < 14) { this.ay = alt + this.boyu; this.vy = Math.max(0, this.vy); return; }
      this.ay += (yukari ? -420 : 420) * dt;
    }
    this.x += yan * (this.platform ? ic : Math.min(ic, 14));
    if (this.vx * yan < 0) { this.vx = 0; this.carpti = true; }
  }

  _kon(y) {
    if (this.vy > 120) {
      this.inis = this.vy;
    }
    this.ay = y; this.vy = 0.0; this.yerde = true;
  }
}

/** dönebilen katı kutu: köşe teması, sekme, sürtünme, açısal momentum */
class Cisim {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_(x, y, en, boy, rk, tur = "moloz", omur = 4.0, can = 0) {
    this.x = x; this.y = y; this.a = 0.0; this.vx = 0.0; this.vy = 0.0; this.w = 0.0;
    this.en = en; this.boy = boy; this.renk = rk; this.tur = tur; this.omur = omur; this.can = can;
    this.m = Math.max(0.05, en * boy / 900);
    this.I = this.m * (en * en + boy * boy) / 12;
    this.r = Math.min(en, boy) * 0.56;
    this.uyku = 0; this.vurus = 0;
  }

  koseler() {
    let c = Math.cos(this.a), s = Math.sin(this.a), a = this.en / 2, b = this.boy / 2;
    return [[-a, -b], [a, -b], [a, b], [-a, b]].map(([px, py]) => [px * c - py * s, px * s + py * c]);
  }

  durt(jx, jy, donme = 0.0) {
    this.vx += jx / this.m;
    this.vy += jy / this.m;
    this.w += donme;
    this.uyku = 0;
  }

  adim(dt, platformlar) {
    if (this.uyku > 0.5) {
      return;
    }
    let alt = ZEMIN;
    for (const p of platformlar) {
      if (p.left < this.x && this.x < p.right && this.y <= p.top) {
        alt = Math.min(alt, p.top);
      } else if (this.y > p.top && this.y - this.r < p.bottom && this.x + this.r > p.left && this.x - this.r < p.right) {  // altına / yanına çarptı
        if (this.y > p.bottom || p.left < this.x && this.x < p.right) {
          this.y = Math.max(this.y, Math.min(p.bottom + this.r, this.y + 6)); this.vy = Math.abs(this.vy) * 0.3;
        } else {
          let yan = this.x < p.centerx ? -1 : 1;
          this.x += yan * 3; this.vx = yan * Math.abs(this.vx) * 0.4;
        }
      }
    }
    this.vy += YERCEKIMI * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.a += this.w * dt;
    let derin = 0;
    for (const [rx, ry] of this.koseler()) {
      let d = this.y + ry - alt;
      if (d <= 0) {
        continue;
      }
      derin = Math.max(derin, d);
      let vt = this.vx - this.w * ry, vn = this.vy + this.w * rx;
      if (vn <= 0) {
        continue;
      }
      let jn = (1 + (vn > 90 ? 0.34 : 0)) * vn / (1 / this.m + rx * rx / this.I);
      let jt = sinirla(-vt / (1 / this.m + ry * ry / this.I), -0.55 * jn, 0.55 * jn);
      this.vy -= jn / this.m;
      this.vx += jt / this.m;
      this.w -= (rx * jn + ry * jt) / this.I;
    }
    if (derin) {
      this.y -= derin * 0.7;
      this.vx *= 1 - 1.5 * dt;
      this.w *= 1 - 3 * dt;
    }
    if (this.x < this.r || this.x > this.SAG - this.r) {
      this.x = sinirla(this.x, this.r, this.SAG - this.r);
      this.vx *= -0.4;
    }
    let yavas = derin && Math.abs(this.vx) + Math.abs(this.vy) < 34 && Math.abs(this.w) < 0.5;
    this.uyku = yavas ? this.uyku + dt : 0;
  }
}
sinif_verisi(Cisim, {
  SAG: W,
});

/** dünyadaki bütün gövdeleri küçük sabit adımlarla ilerletir */
class Fizik {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_(platformlar = []) {
    this.platformlar = platformlar.slice(); this.karakterler = []; this.cisimler = [];
  }

  guncelle(dt) {
    let n = Math.max(1, Math.ceil(dt / ADIM - 1e-6));
    let k = dt / n;
    for (let _i = 0, _in = n; _i < _in; _i++) {
      for (const c of this.karakterler) {
        c.adim(k, this.platformlar);
      }
      for (const c of this.cisimler) {
        c.adim(k, this.platformlar);
      }
      this._carpis();
      this._zeminler(k);
    }
    for (const c of this.cisimler) {
      c.omur -= dt;
    }
    this.cisimler = this.cisimler.filter(c => c.omur > 0);
  }

  /** havadaki zeminler katıdır; altından geçen iri boss onu yukarı iter, sonra yerine iner */
  _zeminler(dt) {
    for (const p of this.platformlar) {
      p.ev ??= p.y;
      let once = p.y, hedef = p.ev, zorla = 999, orta = p.x + p.w / 2;
      const it = (x, hw, bas, yakin) => {
        let u = Math.abs(x - orta) - p.w / 2 - hw;
        if (u < yakin) hedef = Math.min(hedef, bas - p.h - 3);
        if (u < 0) zorla = Math.min(zorla, bas - p.h);
      };
      for (const k of this.karakterler) {
        if (!k.platform && k.ay > once + p.h && (k.yerde && k.ay >= ZEMIN - 1 || k.once_ay - k.boyu >= once + p.h - 3)) it(k.x, k.hw, k.ay - k.boyu, k.yerde ? 70 : 0);
      }
      for (const q of this.yatan || []) {  // devrilen boss
        let a = radyan(q.aci), uc = -q.yon * Math.sin(a) * q.boy * 0.9, boy = Math.max(q.boy * 0.9 * Math.cos(a), q.hw * 2 * Math.sin(a));
        if (q.ay > once + p.h) it(q.x + uc / 2, Math.abs(uc) / 2 + q.hw * Math.cos(a), q.ay - boy, 40);
      }
      hedef = Math.max(hedef, EN_YUKARI); zorla = Math.max(zorla, EN_YUKARI);
      let y = once + sinirla((hedef - once) * Math.min(1, 14 * dt), -620 * dt, 170 * dt);
      if (Math.abs(hedef - y) < 0.05) y = hedef;
      p.y = Math.min(y, Math.max(zorla, once - 1500 * dt));
      let d = p.y - once;
      if (d) {  // üstündekileri de taşır
        for (const c of this.cisimler) if (p.x < c.x && c.x < p.x + p.w && c.y < once && c.y + c.boy / 2 > once - 5) c.y += d;
        for (const q of this.ganimet || []) if (p.x < q.x && q.x < p.x + p.w && q.y < once && q.y > once - 19) q.y += d;
      }
      for (const k of this.karakterler) {
        if (d && k.tasiyan === p) k.ay = p.y;
        k.zemin_carp(p, once, dt);
      }
    }
  }

  _carpis() {
    let cs = this.cisimler;
    let buyuk = cs.filter(c => c.can);
    for (const a of buyuk) {  // kasa / kaya  <->  her şey
      for (const b of cs) {
        if (a === b || b.can && kimlik(b) < kimlik(a) || a.uyku > 0.5 && b.uyku > 0.5) {
          continue;
        }
        let dx = b.x - a.x, dy = b.y - a.y, r = a.r + b.r;
        if (Math.abs(dx) >= r || Math.abs(dy) >= r) {
          continue;
        }
        let u = uzunluk(dx, dy);
        if (u >= r) {
          continue;
        }
        let [nx, ny] = u > 0.01 ? [dx / u, dy / u] : [0, -1];
        let top_ = 1 / a.m + 1 / b.m;
        let it = (r - u) / top_ * 0.5;
        [a.x, a.y, b.x, b.y] = [a.x - nx * it / a.m, a.y - ny * it / a.m, b.x + nx * it / b.m, b.y + ny * it / b.m];
        let vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
        if (vn < 0) {
          let j = -1.25 * vn / top_;
          a.durt(-nx * j, -ny * j);
          b.durt(nx * j, ny * j);
        }
      }
      for (const k of this.karakterler) {  // karakterler kasaları iter
        let yari = a.en * 0.5, ic = yari + k.hw - Math.abs(a.x - k.x), tepe = a.y - yari;
        if (ic > 0 && k.ay > tepe + (k.platform && k.vy >= 0 ? k.ustte === a ? -10 : -2 : 1) && k.ay - 90 < a.y + yari && !k.ucan && !k.don) {
          let yon = a.x > k.x ? 1 : -1;
          if (k.platform && k.vy >= 0 && k.once_ay <= tepe + 12 && a.y + yari > 60) {  // üstüne basılır
            k._kon(tepe); k.ustte = a; if (Math.abs(a.vx) < 60) { a.vx = 0; a.w = 0; a.a *= 0.8; }
            continue;
          }
          if (k.platform) {                                 // kasa katıdır: içinden geçilmez, itilir
            a.x += yon * ic * 0.35; k.x -= yon * ic * 0.65;
            if (k.vx * yon > 170) k.vx = yon * 170;
          } else {                                          // boss kasayı önüne katar, duvara sıkışanı ezer
            a.x += yon * ic * 0.5;
            if (ic > 14 && (a.x < a.r + 4 || a.x > a.SAG - a.r - 4)) a.vurus += 1;
          }
          let hedef = yon * Math.max(60, Math.abs(k.vx) * 0.8);
          if (a.vx * yon < hedef * yon) {
            a.vx += sinirla(hedef - a.vx, -26, 26);
            a.uyku = 0;
          }
        }
      }
    }
  }

  /** patlamalar etraftaki cisimleri savurur */
  patlama(x, y, r, guc) {
    for (const c of this.cisimler) {
      let dx = c.x - x, dy = c.y - y;
      let u = uzunluk(dx, dy);
      if (u < r) {
        let k = guc * (1 - u / r) / Math.max(0.35, c.m) ** 0.5;
        c.vx += dx / (u + 1) * k;
        c.vy += (dy / (u + 1) - 0.55) * k;
        c.w += rast.uniform(-9, 9) * (1 - u / r);
        c.uyku = 0;
        if (c.can && u < r * 0.7) {  // patlamalar kasaları da kırar
          c.vurus += 1;
        }
      }
    }
  }

  moloz(x, y, n, rk, hiz = 320, boy = 8) {
    let c;
    for (let _i = 0, _in = n; _i < _in; _i++) {
      c = new Cisim(x + rast.uniform(-10, 10), y + rast.uniform(-10, 4), rast.uniform(boy * 0.5, boy * 1.3), rast.uniform(boy * 0.5, boy * 1.1), karistir(rk, rast.choice([[40, 34, 44], [200, 190, 180]]), rast.uniform(0.1, 0.5)), undefined, rast.uniform(2.2, 4));
      let a = rast.uniform(-Math.PI, 0);
      let h = rast.uniform(0.35, 1) * hiz;
      c.vx = Math.cos(a) * h; c.vy = Math.sin(a) * h; c.w = rast.uniform(-14, 14);
      this.cisimler.push(c);
    }
    let kucuk = this.cisimler.filter(c => !c.can);
    for (c of kucuk.slice(0, Math.max(0, kucuk.length - 55))) {
      cikar(this.cisimler, c);
    }
  }
}

// ---------- isabet kutuları ----------
/** noktanın kutuya uzaklığı (içindeyse 0) */
function kutu_uzak(cx, cy, hw, hh, x, y) {
  return uzunluk(Math.max(0, Math.abs(x - cx) - hw), Math.max(0, Math.abs(y - cy) - hh));
}

function uzak(b, x, y) {
  return kutu_uzak(b.x, b.y + b.oy, b.hw, b.hh, x, y);
}

function kutu_cizgi(cx, cy, hw, hh, ax, ay, bx, by, pay) {
  let r = new Rect(0, 0, Math.trunc(2 * (hw + pay)), Math.trunc(2 * (hh + pay)));
  r.center = [Math.trunc(cx), Math.trunc(cy)];
  return Boolean(dolu(r.clipline(ax, ay, bx, by)));
}

function isin_degdi(b, ax, ay, bx, by, pay) {
  return kutu_cizgi(b.x, b.y + b.oy, b.hw, b.hh, ax, ay, bx, by, pay);
}
// =====================================================================
//                    ÇİZİMLER: kahramanlar, bosslar, tanrılar
// =====================================================================
const TW = 300, TH = 300;  // çizim tuvali (mantıksal birim); ayaklar y=280, orta x=150

/** çizimi 3D kuklaya çevirir (model ilk kullanımda üretilir) */
function sprite(anahtar, cizici, boy, poz = 0, ayna = false, px = null, kenar = null) {
  let kr = doluysa(kenar) || [150, 150, 170];
  return new Kukla(anahtar.join(""), cizici, boy, boy, poz, ayna, kr.slice(0, 3).map(c => 0.25 + c / 340));
}

/** ayak altı gölgesi: yükseldikçe küçülür ve silikleşir */
function siluet_ciz(s, g, x, zemin, yuk, alfa = 70, yansima = 0) {
  let p = Math.max(0.2, 1 - yuk / 420);
  let k = U3.golge_boy ? 0.55 : 1;  // asıl gölgeyi ışık düşürür
  Ciz.golge(ekran, x, zemin + 2, g.w * 0.3 * (0.6 + 0.4 * p), 8 * p + 2, 0.75 * p * k);
}

function ciz_orta(g, x, y, s = null) {
  if (g.hacim) {
    ekran.sprite(g, x, y);
  } else {
    ekran.blit(g, [x - g.w / 2, y - g.h / 2]);
  }
}

/** ortak insan: gövde, kumaş ve silahlar 3D parçalara dönüşür */
function insan(T, poz, ...r) {
  insan3(T, ...r);
}

// ---------- silahlar ----------
function mizrak(sap = [120, 80, 45], uc = [220, 225, 235], tip = "mizrak") {
  const f = (T, e, saldiri) => {
    let [x, y] = e;
    let a = [x + (saldiri ? 8 : 2), y - 118];
    let b = [x - (saldiri ? 10 : 2), Math.min(278, y + 78)];
    T.cizgi(sap, a, b, 8);
    let [ax, ay] = a;
    if (tip === "uc") {  // trident
      T.cizgi(uc, [ax - 24, ay + 4], [ax + 24, ay + 4], 8);
      for (const dx of [-24, 0, 24]) {
        T.cizgi(uc, [ax + dx, ay + 4], [ax + dx, ay - 24], 7);
        T.cok(uc, [ax + dx - 8, ay - 20], [ax + dx, ay - 40], [ax + dx + 8, ay - 20]);
      }
    } else if (tip === "iki") {  // Hades'in çatalı
      T.cizgi(uc, [ax - 16, ay + 4], [ax + 16, ay + 4], 9);
      for (const dx of [-16, 16]) {
        T.cizgi(uc, [ax + dx, ay + 4], [ax + dx, ay - 24], 8);
        T.cok(uc, [ax + dx - 8, ay - 20], [ax + dx, ay - 42], [ax + dx + 8, ay - 20]);
      }
    } else if (tip === "balta") {
      T.cok(uc, [ax, ay + 4], [ax + 34, ay - 16], [ax + 40, ay + 16], [ax + 26, ay + 40], [ax, ay + 26]);
      T.cok(uc, [ax - 7, ay + 2], [ax, ay - 30], [ax + 7, ay + 2]);
    } else if (tip === "was") {  // Mısır asası
      T.yol(uc, [[ax, ay + 6], [ax, ay - 14], [ax + 26, ay - 4], [ax + 30, ay + 8]], 8);
      T.cizgi(uc, [ax, ay - 14], [ax - 9, ay - 24], 6);
    } else {
      T.cok(uc, [ax - 11, ay + 6], [ax, ay - 34], [ax + 11, ay + 6], [ax, ay + 14]);
      T.cizgi(koyu(uc, 0.25), [ax, ay - 26], [ax, ay + 8], 3);
    }
  };
  return f;
}

function kilic(c = [210, 220, 235], kabza = [160, 120, 40], uzun = 100, kalin = 16) {
  const f = (T, e, saldiri) => {
    let [x, y] = e;
    let [dx, dy] = saldiri ? [0.82, -0.57] : [0.34, -0.94];
    let a = [x + dx * 16, y + dy * 16];
    let b = [x + dx * uzun, y + dy * uzun];
    let nx = -dy * kalin / 2, ny = dx * kalin / 2;
    T.cizgi(kabza, [x - dx * 18, y - dy * 18], a, 9);
    T.cok(c, [a[0] + nx, a[1] + ny], [b[0] + nx * 0.8, b[1] + ny * 0.8], [b[0] + dx * 20, b[1] + dy * 20], [b[0] - nx * 0.8, b[1] - ny * 0.8], [a[0] - nx, a[1] - ny]);
    T.cizgi(acik(c, 0.5), a, b, 3);
    T.cizgi(kabza, [a[0] + nx * 2.4, a[1] + ny * 2.4], [a[0] - nx * 2.4, a[1] - ny * 2.4], 8);
  };
  return f;
}

function asa(c, sap = [110, 75, 45]) {
  const f = (T, e, saldiri) => {
    let [x, y] = e;
    T.cizgi(sap, [x + 3, y - 80], [x - 4, Math.min(276, y + 74)], 8);
    T.daire(koyu(c, 0.2), [x + 4, y - 94], saldiri ? 19 : 16);
    T.daire(c, [x + 4, y - 94], saldiri ? 14 : 11);
    T.daire(BEYAZ, [x + 1, y - 98], 4);
    for (const dx of [-15, 15]) {
      T.cizgi(sap, [x + 3, y - 74], [x + 4 + dx, y - 92], 5);
    }
  };
  return f;
}

function yay(c, ok = [230, 230, 230]) {
  const f = (T, e, saldiri) => {
    let [x, y] = e;
    let ust_ = [x - 4, y - 66], alt = [x - 4, y + 66];
    T.yol(c, [ust_, [x + 20, y - 44], [x + 26, y - 14], [x + 8, y], [x + 26, y + 14], [x + 20, y + 44], alt], 9);
    T.yol([235, 235, 235], [ust_, saldiri ? [x - 36, y] : [x - 4, y], alt], 2.5);
    if (saldiri) {
      T.cizgi(ok, [x - 36, y], [x + 50, y], 5);
      T.cok(ok, [x + 46, y - 9], [x + 68, y], [x + 46, y + 9]);
    }
  };
  return f;
}

function cekic(T, e, saldiri) {  // Mjölnir
  let [x, y] = e;
  T.cizgi([110, 70, 40], [x, y + 24], [x + 6, y - 40], 11);
  for (let i = 0; i < 3; i++) {
    T.cizgi([200, 160, 70], [x - 5, y + 16 - i * 8], [x + 7, y + 12 - i * 8], 3);
  }
  T.cok([150, 160, 180], [x - 30, y - 72], [x + 42, y - 68], [x + 44, y - 34], [x - 28, y - 38]);
  T.cok([190, 200, 220], [x - 30, y - 72], [x + 42, y - 68], [x + 38, y - 60], [x - 26, y - 63]);
  T.cok([110, 115, 135], [x - 22, y - 38], [x + 38, y - 35], [x + 30, y - 26], [x - 14, y - 29]);
  T.yol([90, 200, 255], [[x - 4, y - 58], [x + 8, y - 44], [x + 4, y - 56], [x + 18, y - 44]], 3);
}

function yuvarlak_kalkan(c, amblem = null, r = 38) {
  const f = (T, e, saldiri) => {
    let p = [e[0] - 6, e[1] - 12];
    T.daire(koyu(c, 0.35), p, r);
    T.daire(c, p, r - 6);
    T.daire(acik(c, 0.3), p, r - 14, 3);
    if (amblem) {
      amblem(T, p);
    }
  };
  return f;
}

// ---------- hayvanlar / süsler ----------
function karga(T, x, y, yon, c = [30, 30, 45]) {
  T.elips(c, x - 13, y - 8, 27, 18);
  T.daire(c, [topla2(x, yon * 10), y - 11], 8);
  T.cok([90, 90, 100], [topla2(x, yon * 15), y - 14], [topla2(x, yon * 28), y - 9], [topla2(x, yon * 15), y - 7]);
  T.cok(c, [x - yon * 10, y], [x - yon * 30, y + 9], [x - yon * 8, y + 8]);
  T.daire([255, 80, 60], [topla2(x, yon * 12), y - 13], 2);
}

function kanatlar(c, buyuk = 1.0) {
  const f = (T) => {
    for (const yon of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        let a = [150 + yon * 26, 136 + i * 7];
        let b = [150 + yon * (138 - i * 13) * buyuk, 62 + i * 33];
        T.cok(karistir(c, [150, 170, 210], i * 0.12), a, [b[0], b[1]], [b[0] - yon * 14, b[1] + 26], [150 + yon * 26, 160 + i * 7]);
      }
    }
  };
  return f;
}

function defne(T, c = [240, 200, 60]) {
  for (const yon of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      let a = radyan(-90 + yon * (16 + i * 15));
      let x = 150 + Math.cos(a) * 33, y = 80 + Math.sin(a) * 31;
      T.cok(c, [x, y], [x + yon * 2, y - 13], [x + yon * 10, y - 5]);
      T.daire(koyu(c, 0.2), [x, y], 3.5);
    }
  }
}

function gunes(T, x, y, r, c, n = 12) {
  for (let i = 0, _in = n; i < _in; i++) {
    let a = i * TAU / n;
    T.cok(c, [x + Math.cos(a - 0.14) * r, y + Math.sin(a - 0.14) * r], [x + Math.cos(a) * r * 1.45, y + Math.sin(a) * r * 1.45], [x + Math.cos(a + 0.14) * r, y + Math.sin(a + 0.14) * r]);
  }
  T.daire(c, [x, y], r);
  T.daire(acik(c, 0.4), [x, y], r - 7);
}

function usekh(T) {  // Mısır gerdanlığı
  for (const [r, c] of [[40, [230, 185, 50]], [31, [40, 90, 190]], [23, [230, 185, 50]], [16, [60, 180, 170]]]) {
    T.elips(c, 150 - r, 114 - r * 0.55, r * 2, r * 1.35);
  }
  T.elips([110, 75, 55], 139, 104, 22, 17);
}

// ---------- TANRILAR (mitolojideki tasvirlerine göre) ----------
function t_thor(T, p) {
  const bas_ustu = (T) => {
    T.cok([170, 180, 200], [116, 70], [118, 50], [132, 38], [150, 34], [168, 38], [182, 50], [184, 70], [150, 62]);
    T.cok([120, 128, 150], [116, 70], [150, 62], [184, 70], [184, 77], [150, 69], [116, 77]);
    T.cizgi([225, 185, 70], [150, 35], [150, 66], 7);
    for (const yon of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        T.cok([245, 245, 250], [150 + yon * 31, 62 - i * 3], [150 + yon * (70 - i * 8), 16 + i * 10], [150 + yon * (50 - i * 5), 48 + i * 6]);
      }
    }
  };
  const zirh = (T) => {
    for (const y of [132, 160]) {
      for (const x of [128, 172]) {
        T.daire([185, 190, 210], [x, y], 12);
        T.daire([115, 120, 140], [x, y], 6);
      }
    }
  };
  insan(T, p, [245, 190, 150], [40, 130, 220], [55, 62, 82], [235, 180, 140], [60, 50, 55], [95, 65, 40], [215, 170, 55], [175, 30, 35], [205, 80, 30], "uzun", [215, 90, 30], "dolgun", undefined, undefined, 44, undefined, undefined, undefined, undefined, bas_ustu, cekic, ((T, e, s) => T.cizgi([140, 145, 160], [e[0] + 3, e[1] - 22], e, 22)), zirh);
}

function t_zeus(T, p) {
  const simsek = (T, e, s) => {
    let [x, y] = e;
    let n = [[x + 22, y - 112], [x - 14, y - 46], [x + 8, y - 48], [x - 18, y + 12], [x + 38, y - 68], [x + 14, y - 66], [x + 46, y - 112]];
    T.cok([255, 215, 40], ...n);
    T.yol([255, 255, 210], [[x + 33, y - 106], [x + 3, y - 56], [x + 18, y - 60], [x - 8, y - 10]], 4);
  };
  const toga = (T) => {
    T.cok([242, 240, 232], [112, 122], [138, 114], [182, 196], [176, 204], [124, 204]);
    T.cizgi([230, 185, 60], [137, 114], [183, 197], 6);
    T.daire([230, 185, 60], [132, 122], 8);
  };
  const kartal = (T, e, s) => {
    let x = 92, y = 122;
    T.elips([105, 70, 40], x - 20, y - 14, 34, 28);
    T.daire([240, 240, 235], [x - 4, y - 20], 10);
    T.cok([240, 180, 40], [x + 2, y - 24], [x + 17, y - 18], [x + 3, y - 15]);
    T.daire(SIYAH, [x - 1, y - 22], 2.2);
    T.cok([80, 50, 30], [x - 14, y - 4], [x - 38, y + 22], [x - 8, y + 12]);
  };
  insan(T, p, [240, 185, 140], [50, 110, 200], [232, 180, 138], [232, 180, 138], [232, 180, 138], [170, 120, 60], [230, 185, 60], undefined, [238, 238, 245], "bukle", [232, 232, 242], "uzun", undefined, undefined, 43, [240, 238, 230], undefined, undefined, undefined, defne, simsek, kartal, toga);
}

function t_poseidon(T, p) {
  const tac = (T) => {
    T.cok([240, 195, 60], [120, 58], [118, 26], [134, 44], [150, 18], [166, 44], [182, 26], [180, 58]);
    for (const [x, y] of [[118, 26], [150, 18], [182, 26]]) {
      T.daire([235, 245, 250], [x, y], 6);
    }
    T.daire([40, 200, 200], [150, 50], 7);
  };
  const pul = (T) => {
    for (const y of [140, 158, 176]) {
      for (const x of [130, 150, 170]) {
        T.yol([60, 150, 140], [[x - 8, y], [x, y + 6], [x + 8, y]], 2.5);
      }
    }
  };
  insan(T, p, [215, 180, 150], [20, 150, 160], [210, 172, 142], [210, 172, 142], [190, 160, 135], [40, 110, 110], [240, 195, 60], undefined, [45, 120, 140], "uzun", [70, 155, 170], "uzun", undefined, undefined, 45, [25, 130, 140], undefined, undefined, undefined, tac, mizrak([200, 160, 60], [245, 205, 70], "uc"), undefined, pul);
}

function t_hades(T, p) {
  const arka = (T) => {
    for (const yon of [-1, 1]) {
      let x = 150 + yon * 72;
      T.cok([70, 110, 255], [x - 14, 130], [x - 6, 96], [x, 108], [x + 6 * yon, 70], [x + 14, 105], [x + 16, 132]);
      T.cok([170, 220, 255], [x - 6, 128], [x + 2 * yon, 98], [x + 8, 128]);
    }
  };
  const tac = (T) => {
    T.cok([60, 55, 75], [118, 58], [108, 20], [130, 42], [138, 8], [150, 38], [162, 8], [170, 42], [192, 20], [182, 58]);
    T.daire([150, 80, 255], [150, 50], 6);
  };
  const kerberos = (T, e, s) => {  // üç başlı köpek
    let c = [45, 35, 45];
    T.elips(c, 42, 236, 62, 34);
    for (const x of [52, 66, 90]) {
      T.cizgi(c, [x, 256], [x, 274], 9);
    }
    for (const [x, y] of [[48, 228], [72, 216], [97, 229]]) {
      T.cizgi(c, [73, 248], [x, y], 14);
      T.daire(c, [x, y], 13);
      T.cok(c, [x - 12, y - 6], [x - 10, y - 21], [x - 2, y - 10]);
      T.cok(c, [x + 12, y - 6], [x + 10, y - 21], [x + 2, y - 10]);
      for (const dx of [-5, 5]) {
        T.daire([255, 60, 50], [x + dx, y - 2], 2.6);
      }
    }
  };
  insan(T, p, [190, 195, 215], [120, 70, 255], [45, 35, 58], undefined, undefined, undefined, [130, 80, 190], undefined, [25, 20, 35], "uzun", [25, 20, 35], "sivri", undefined, undefined, 41, undefined, [34, 26, 44], arka, undefined, tac, mizrak([60, 55, 80], [170, 175, 200], "iki"), kerberos, ((T) => [T.yol([140, 90, 200], [[116, 122], [150, 162], [184, 122]], 5), T.daire([120, 180, 255], [150, 164], 8)]));
}

function t_ares(T, p) {
  let tunc = [190, 130, 60], tunc_k = [130, 85, 40];
  const migfer = (T) => {  // Korint miğferi
    T.cok([200, 30, 30], [104, 62], [100, 30], [122, 8], [158, 2], [192, 18], [202, 56], [188, 92], [180, 46], [156, 30], [128, 36], [116, 62]);
    for (let i = 0; i < 8; i++) {
      let a = radyan(200 + i * 22);
      T.cizgi([140, 15, 20], [150 + Math.cos(a) * 34, 66 + Math.sin(a) * 34], [150 + Math.cos(a) * 56, 62 + Math.sin(a) * 56], 3);
    }
    T.cok(tunc, [116, 90], [116, 58], [130, 43], [150, 39], [170, 43], [184, 58], [184, 90], [172, 118], [160, 120], [158, 90], [142, 90], [140, 120], [128, 118]);
    T.cok([25, 15, 15], [122, 76], [146, 80], [146, 90], [126, 88]);
    T.cok([25, 15, 15], [178, 76], [154, 80], [154, 90], [174, 88]);
    T.cizgi(acik(tunc, 0.4), [150, 42], [150, 92], 6);
    for (const x of [134, 166]) {
      T.daire([255, 90, 40], [x, 83], 3);
    }
  };
  const kas_zirh = (T) => {
    T.elips(acik(tunc, 0.2), 118, 124, 30, 26);
    T.elips(acik(tunc, 0.2), 152, 124, 30, 26);
    for (const y of [156, 170, 184]) {
      T.cizgi(tunc_k, [138, y], [162, y], 3);
    }
    T.cizgi(tunc_k, [150, 150], [150, 190], 3);
  };
  insan(T, p, [215, 150, 110], undefined, tunc, [215, 150, 110], [215, 150, 110], tunc, [90, 30, 30], [180, 25, 30], undefined, undefined, undefined, undefined, undefined, undefined, 46, [130, 45, 35], undefined, undefined, undefined, migfer, mizrak(), yuvarlak_kalkan(tunc, ((T, q) => T.yol([150, 20, 20], [[q[0] - 14, q[1] + 16], [q[0], q[1] - 18], [q[0] + 14, q[1] + 16]], 8)), 42), kas_zirh);
}

function t_athena(T, p) {
  const migfer = (T) => {
    T.cok([60, 130, 210], [112, 30], [136, 6], [172, 4], [200, 26], [204, 70], [190, 80], [184, 36], [160, 24], [134, 28]);
    T.cok([225, 180, 70], [116, 64], [120, 42], [136, 30], [164, 30], [180, 42], [184, 64], [160, 52], [140, 52]);
    for (const x of [130, 170]) {
      T.elips([60, 40, 20], x - 9, 38, 18, 9);
    }
    T.cizgi([250, 215, 110], [150, 30], [150, 58], 7);
  };
  const aigis = (T) => {  // Medusa başlı göğüslük
    T.cok([220, 175, 60], [114, 122], [186, 122], [170, 158], [150, 170], [130, 158]);
    for (let i = 0; i < 8; i++) {
      let a = radyan(i * 45);
      T.yol([60, 140, 90], [[150, 144], [150 + Math.cos(a) * 17, 144 + Math.sin(a) * 17], [150 + Math.cos(a + 0.5) * 22, 144 + Math.sin(a + 0.5) * 22]], 3);
    }
    T.daire([150, 190, 140], [150, 144], 11);
    for (const x of [146, 154]) {
      T.daire([200, 30, 30], [x, 141], 2.2);
    }
  };
  const baykus = (T, q) => {
    let x = 96, y = 118;
    T.elips([150, 115, 75], x - 15, y - 16, 30, 36);
    T.elips([215, 190, 150], x - 9, y - 2, 18, 18);
    T.cok([150, 115, 75], [x - 14, y - 10], [x - 12, y - 24], [x - 3, y - 15]);
    T.cok([150, 115, 75], [x + 14, y - 10], [x + 12, y - 24], [x + 3, y - 15]);
    for (const dx of [-6, 6]) {
      T.daire([255, 215, 50], [topla2(x, dx), y - 7], 6);
      T.daire(SIYAH, [topla2(x, dx), y - 7], 2.5);
    }
    T.cok([230, 160, 40], [x - 3, y - 2], [x + 3, y - 2], [x, y + 4]);
  };
  const kalkan_ve_baykus = (T, e, s) => {
    yuvarlak_kalkan([200, 165, 90], ((T, q) => gunes(T, q[0], q[1], 9, [240, 230, 180], 8)), 36)(T, e, s);
    baykus(T, e);
  };
  insan(T, p, [245, 195, 160], [90, 120, 140], [235, 232, 225], [245, 195, 160], undefined, undefined, [220, 175, 60], undefined, [105, 65, 35], "uzun", undefined, undefined, "duz", undefined, 34, undefined, [232, 230, 222], undefined, undefined, migfer, mizrak([150, 110, 60], [230, 200, 110]), kalkan_ve_baykus, aigis);
}

function t_apollon(T, p) {
  const lir = (T, e, s) => {
    let x = e[0] - 10, y = e[1] - 22;
    T.elips([180, 120, 50], x - 24, y + 10, 48, 28);
    for (const yon of [-1, 1]) {
      T.yol([230, 180, 60], [[x + yon * 18, y + 18], [x + yon * 30, y - 8], [x + yon * 20, y - 34], [x + yon * 30, y - 46]], 8);
    }
    T.cizgi([230, 180, 60], [x - 24, y - 30], [x + 24, y - 30], 6);
    for (const dx of [-10, -3, 4, 11]) {
      T.cizgi([255, 250, 220], [x + dx, y - 28], [x + dx, y + 20], 1.8);
    }
  };
  insan(T, p, [245, 195, 150], [40, 120, 210], [245, 240, 225], [240, 188, 145], [240, 188, 145], [215, 165, 55], [235, 185, 55], [235, 120, 40], [250, 200, 60], "bukle", undefined, undefined, "duz", "gul", 36, [245, 238, 215], undefined, ((T) => gunes(T, 150, 78, 48, [255, 185, 45], 16)), undefined, defne, yay([235, 185, 55], [255, 235, 140]), lir, ((T) => T.cizgi([235, 185, 55], [116, 124], [178, 192], 9)));
}

function t_odin(T, p) {
  const sapka = (T) => {
    T.elips([60, 66, 90], 92, 50, 116, 24);
    T.cok([70, 78, 104], [118, 60], [124, 28], [160, 8], [172, 30], [182, 60]);
    T.cizgi([40, 42, 60], [120, 56], [180, 56], 7);
    T.cok([20, 18, 24], [153, 76], [172, 73], [170, 91], [156, 91]);  // göz bandı
    T.cizgi([20, 18, 24], [118, 70], [182, 88], 3);
    T.daire([120, 220, 255], [137, 83], 3);
  };
  const kargalar = (T) => {
    karga(T, 80, 112, 1);
    karga(T, 218, 106, -1);
  };
  insan(T, p, [225, 180, 150], [60, 150, 220], [75, 82, 105], undefined, undefined, undefined, [160, 130, 70], [40, 46, 70], [175, 178, 190], "uzun", [195, 198, 210], "uzun", undefined, undefined, 43, undefined, [52, 62, 92], undefined, undefined, ((T) => [sapka(T), kargalar(T)]), mizrak([105, 75, 50], [215, 225, 240]), undefined, ((T) => T.yol([200, 170, 90], [[122, 126], [150, 150], [178, 126]], 6)));
}

function t_loki(T, p) {
  const boynuz = (T) => {  // uzun kıvrık boynuzlu miğfer
    T.cok([225, 180, 55], [118, 72], [120, 50], [136, 38], [150, 36], [164, 38], [180, 50], [182, 72], [164, 56], [150, 70], [136, 56]);
    for (const yon of [-1, 1]) {
      let n = [[150 + yon * 24, 50], [150 + yon * 52, 30], [150 + yon * 66, 2], [150 + yon * 54, -2]];
      T.yol([230, 190, 65], n.slice(0, 2), 14);
      T.yol([230, 190, 65], n.slice(1, 3), 10);
      T.yol([230, 190, 65], n.slice(2), 6);
    }
  };
  const hancer = (T, e, s) => {
    kilic([200, 255, 220], [40, 60, 40], 52, 12)(T, e, s);
  };
  insan(T, p, [232, 205, 185], [40, 200, 90], [30, 75, 45], undefined, [25, 30, 28], [20, 20, 22], [215, 170, 55], [30, 130, 60], [20, 25, 25], "uzun", undefined, undefined, undefined, "sirit", 33, undefined, undefined, undefined, undefined, boynuz, hancer, ((T, e, s) => T.cok([200, 255, 220], [e[0] - 6, e[1]], [e[0] - 26, e[1] + 44], [e[0] + 6, e[1] + 6])), ((T) => [T.yol([215, 170, 55], [[116, 124], [150, 178], [184, 124]], 6), T.cizgi([215, 170, 55], [150, 178], [150, 196], 5)]));
}

function t_anubis(T, p) {
  let siyah = [32, 28, 40];
  const cakal = (T) => {
    for (const yon of [-1, 1]) {
      T.cok([220, 175, 50], [150 + yon * 26, 50], [150 + yon * 38, 118], [150 + yon * 14, 118]);  // nemes örtüsü
      for (let i = 0; i < 4; i++) {
        T.cizgi([40, 80, 170], [150 + yon * (24 + i), 66 + i * 14], [150 + yon * (32 + i), 70 + i * 14], 5);
      }
      T.cok(siyah, [150 + yon * 8, 56], [150 + yon * 34, -2], [150 + yon * 32, 64]);
      T.cok([220, 175, 50], [150 + yon * 17, 48], [150 + yon * 30, 14], [150 + yon * 28, 52]);
    }
    T.elips(siyah, 122, 46, 56, 54);
    T.cok(siyah, [132, 80], [168, 80], [160, 122], [150, 128], [140, 122]);
    T.elips([85, 70, 90], 142, 115, 16, 11);
    for (const yon of [-1, 1]) {
      T.cok([255, 205, 40], [150 + yon * 6, 76], [150 + yon * 23, 68], [150 + yon * 17, 80]);
      T.cizgi([255, 205, 40], [150 + yon * 22, 70], [150 + yon * 32, 72], 2.5);
    }
  };
  insan(T, p, [48, 40, 52], undefined, [52, 44, 56], [52, 44, 56], [52, 44, 56], [220, 175, 50], [220, 175, 50], undefined, undefined, undefined, undefined, undefined, undefined, undefined, 40, [240, 232, 205], undefined, undefined, cakal, undefined, mizrak([220, 175, 50], [240, 200, 70], "was"), ankh, usekh);
}

function ankh(T, e, s) {
  let [x, y] = e;
  let c = [245, 205, 70];
  T.elips(c, x - 11, y - 2, 22, 28, 6);
  T.cizgi(c, [x, y + 24], [x, y + 52], 8);
  T.cizgi(c, [x - 14, y + 29], [x + 14, y + 29], 8);
}

function t_ra(T, p) {
  const sahin = (T) => {
    for (const yon of [-1, 1]) {
      T.cok([40, 90, 170], [150 + yon * 24, 52], [150 + yon * 40, 122], [150 + yon * 14, 122]);
      for (let i = 0; i < 4; i++) {
        T.cizgi([225, 180, 50], [150 + yon * (24 + i), 70 + i * 13], [150 + yon * (33 + i), 73 + i * 13], 4);
      }
    }
    T.elips([175, 115, 55], 119, 46, 62, 62);
    T.elips([245, 235, 210], 130, 74, 40, 36);
    T.cok([240, 180, 40], [139, 88], [161, 88], [156, 104], [150, 118], [146, 104]);
    T.cok([60, 40, 30], [146, 104], [154, 104], [150, 118]);
    for (const yon of [-1, 1]) {
      T.daire([255, 140, 20], [150 + yon * 15, 76], 7);
      T.daire(SIYAH, [150 + yon * 15, 76], 3.5);
      T.yol([40, 25, 15], [[150 + yon * 6, 70], [150 + yon * 26, 70], [150 + yon * 33, 76]], 3);
      T.cizgi([40, 25, 15], [150 + yon * 17, 82], [150 + yon * 21, 96], 3);
    }
  };
  const disk = (T) => {  // güneş diski + kobra
    T.daire([245, 195, 50], [150, 20], 31);
    T.daire([235, 70, 30], [150, 20], 24);
    T.daire([255, 140, 50], [143, 13], 8);
    T.yol([60, 170, 90], [[121, 40], [120, 20], [128, 2], [136, -1]], 6);
    T.yol([245, 195, 50], [[128, 46], [150, 52], [172, 46]], 6);
  };
  insan(T, p, [190, 120, 70], undefined, [190, 120, 70], [190, 120, 70], [190, 120, 70], [225, 180, 50], [225, 180, 50], undefined, undefined, undefined, undefined, undefined, undefined, undefined, 42, [245, 238, 215], undefined, ((T) => kanatlar([235, 160, 50], 0.85)(T)), sahin, disk, mizrak([225, 180, 50], [255, 215, 80], "was"), ankh, usekh);
}

function t_susanoo(T, p) {
  const saclar = (T) => {
    T.cok([18, 18, 30], [118, 84], [96, 74], [110, 62], [92, 40], [122, 46], [120, 18], [142, 40], [156, 12], [166, 40], [196, 22], [182, 52], [212, 56], [188, 72], [204, 98], [182, 88], [176, 62], [160, 58], [148, 68], [134, 58], [124, 66]);
    T.cizgi([230, 230, 240], [120, 62], [180, 62], 7);
    T.daire([200, 40, 40], [150, 62], 6);
  };
  const magatama = (T) => {
    for (const [i, x] of sirali(aralik(122, 179, 11))) {
      let y = 122 + Math.sin(i / 5 * Math.PI) * 22;
      T.daire([70, 220, 170], [x, y], 6);
    }
  };
  const hakama = (T) => {
    T.cok([35, 40, 85], [120, 198], [150, 198], [146, 262], [104, 266]);
    T.cok([35, 40, 85], [150, 198], [180, 198], [196, 266], [154, 262]);
    T.yol([245, 245, 250], [[130, 116], [150, 150], [170, 116]], 8);
  };
  insan(T, p, [238, 188, 148], [60, 40, 40], [48, 58, 120], [48, 58, 120], [35, 40, 85], [190, 170, 130], [235, 235, 240], undefined, [18, 18, 30], "uzun", [20, 20, 30], "sivri", undefined, undefined, 42, undefined, undefined, undefined, undefined, saclar, kilic([225, 235, 250], [120, 30, 30], 112, 14), undefined, ((T) => [hakama(T), magatama(T)]));
}

function t_shiva(T, p) {
  let mavi = [90, 150, 225];
  const arka = (T) => {  // arkadaki ikinci kol çifti
    for (const yon of [-1, 1]) {
      T.cizgi(koyu(mavi, 0.2), [150 + yon * 30, 140], [150 + yon * 82, 134], 17);
      T.cizgi(koyu(mavi, 0.2), [150 + yon * 82, 134], [150 + yon * 92, 90], 14);
      T.cizgi([225, 180, 50], [150 + yon * 84, 126], [150 + yon * 86, 116], 17);
      T.daire(mavi, [150 + yon * 93, 82], 10);
    }
    T.cok([150, 90, 40], [58, 66], [78, 66], [62, 88], [74, 88]);  // damaru davulu
    T.cok([150, 90, 40], [58, 76], [78, 76], [68, 66]);
    T.daire([255, 140, 40], [242, 68], 11);
    T.cok([255, 210, 70], [232, 68], [242, 40], [252, 68]);
  };
  const saclar = (T) => {
    T.cok([35, 25, 30], [119, 72], [120, 52], [138, 42], [130, 20], [150, 4], [172, 18], [164, 42], [180, 52], [182, 72], [164, 58], [150, 62], [136, 58]);
    for (const y of [20, 32]) {
      T.cizgi([150, 90, 50], [132, y], [170, y], 5);
    }
    T.daire([240, 245, 255], [180, 30], 15);  // hilal
    T.daire([35, 25, 30], [187, 25], 13);
    T.elips([255, 235, 120], 145, 58, 10, 18);  // üçüncü göz
    T.elips([160, 30, 30], 148, 62, 4, 10);
    for (const y of [60, 66, 72]) {
      T.cizgi([245, 245, 250], [128, y - 3], [142, y - 3], 2);
      T.cizgi([245, 245, 250], [158, y - 3], [172, y - 3], 2);
    }
  };
  const yilan = (T) => {
    T.yol([60, 130, 70], [[186, 184], [194, 150], [178, 122], [150, 116], [122, 122], [112, 146], [126, 164], [118, 188]], 11);
    T.yol([60, 130, 70], [[186, 184], [204, 170], [212, 148]], 10);
    T.elips([75, 160, 85], 200, 128, 28, 26);
    for (const x of [208, 220]) {
      T.daire([255, 200, 40], [x, 138], 3);
    }
    T.cizgi([220, 40, 60], [214, 152], [214, 164], 3);
    for (let i = 0; i < 9; i++) {
      T.daire([120, 60, 35], [128 + i * 5.5, 138 + Math.sin(i / 8 * Math.PI) * 20], 4.5);
    }
  };
  const post = (T) => {
    for (const [x, y] of [[132, 212], [158, 220], [172, 206], [146, 232], [126, 232], [170, 234]]) {
      T.cok([60, 35, 15], [x - 8, y - 3], [x + 2, y], [x + 9, y - 2], [x, y + 6]);
    }
  };
  insan(T, p, mavi, [30, 20, 60], mavi, mavi, mavi, [225, 180, 50], [120, 60, 30], undefined, [35, 25, 30], "uzun", undefined, undefined, "duz", undefined, 38, [215, 140, 50], undefined, arka, undefined, saclar, mizrak([190, 150, 80], [230, 235, 245], "uc"), undefined, ((T) => [post(T), yilan(T)]));
}

function t_erlik(T, p) {
  const boynuz = (T) => {
    for (const yon of [-1, 1]) {
      T.yol([95, 70, 60], [[150 + yon * 24, 58], [150 + yon * 58, 42], [150 + yon * 72, 14]], 15);
      T.yol([120, 95, 80], [[150 + yon * 72, 14], [150 + yon * 62, -2]], 8);
      T.cizgi([95, 70, 60], [150 + yon * 58, 40], [150 + yon * 84, 40], 8);
    }
    T.cizgi([150, 20, 30], [122, 60], [178, 60], 8);
    for (const yon of [-1, 1]) {
      T.daire([255, 50, 30], [150 + yon * 13 + 1, 83], 5);
    }
  };
  const kurk = (T) => {
    for (let i = 0; i < 9; i++) {
      let x = 106 + i * 11;
      T.cok([55, 40, 38], [x - 10, 116], [x + 10, 116], [x, 140 + mod(i, 2) * 9]);
    }
    for (const y of [156, 176]) {
      T.daire([200, 190, 170], [132, y], 5);
    }
  };
  insan(T, p, [150, 135, 135], [220, 40, 30], [62, 42, 38], undefined, undefined, undefined, [150, 120, 60], [95, 20, 30], [12, 10, 14], "uzun", [15, 12, 16], "uzun", undefined, undefined, 47, undefined, [40, 28, 30], undefined, undefined, boynuz, kilic([150, 150, 170], [110, 30, 30], 108, 24), ((T, e, s) => [T.daire([225, 215, 195], [e[0], e[1] + 16], 16), T.daire(SIYAH, [e[0] - 6, e[1] + 13], 4), T.daire(SIYAH, [e[0] + 6, e[1] + 13], 4), T.kutu([225, 215, 195], e[0] - 8, e[1] + 26, 16, 10, 2)]), kurk, [12, 10, 14]);
}

function t_tengri(T, p) {
  let gok = [60, 150, 225];
  const arka = (T) => {
    gunes(T, 150, 76, 58, [255, 220, 110], 20);
    T.daire([150, 210, 255], [150, 76], 50);
    T.daire([245, 250, 255], [52, 56], 24);  // ay
    T.daire([0, 0, 0, 0], [64, 48], 21);
    gunes(T, 250, 56, 16, [255, 200, 60], 8);  // güneş
  };
  const bork = (T) => {  // Türk börkü
    T.cok([245, 245, 250], [120, 60], [132, 22], [152, 0], [170, 24], [180, 60]);
    T.cok(gok, [150, 8], [164, 34], [150, 56], [136, 34]);
    T.kutu([230, 185, 60], 114, 54, 72, 14, 6);
    T.daire([200, 40, 50], [150, 61], 6);
  };
  const motif = (T) => {
    T.cizgi([230, 185, 60], [150, 118], [150, 270], 7);
    for (const y of [138, 168, 232, 256]) {
      T.cok([230, 185, 60], [150, y - 10], [162, y], [150, y + 10], [138, y]);
    }
    for (const yon of [-1, 1]) {
      T.yol([230, 185, 60], [[150 + yon * 34, 124], [150 + yon * 16, 146], [150 + yon * 30, 160]], 4);
    }
  };
  const kartal = (T, e, s) => {
    let x = e[0] - 4, y = e[1] - 26;
    T.cok([120, 80, 45], [x, y - 4], [x - 46, y - 34], [x - 36, y - 6], [x - 48, y - 4], [x - 16, y + 8]);
    T.elips([140, 95, 55], x - 18, y - 12, 34, 30);
    T.daire([245, 245, 240], [x + 10, y - 14], 10);
    T.cok([240, 185, 40], [x + 16, y - 18], [x + 30, y - 11], [x + 16, y - 9]);
    T.daire(SIYAH, [x + 12, y - 16], 2);
  };
  insan(T, p, [235, 195, 160], [40, 120, 220], gok, undefined, undefined, undefined, [230, 185, 60], undefined, [240, 244, 255], "uzun", [240, 244, 255], "uzun", "duz", undefined, 45, undefined, [45, 120, 200], arka, undefined, bork, asa([150, 230, 255], [230, 185, 60]), kartal, motif);
}
const TANRI_CIZ = [t_thor, t_zeus, t_poseidon, t_hades, t_ares, t_athena, t_apollon, t_odin, t_loki, t_anubis, t_ra, t_susanoo, t_shiva, t_erlik, t_tengri];

// ---------- element savaşçıları ----------
/** element rozeti / arması */
function element_susu(T, e, x, y, b = 1.0) {
  let c = ELEMENT[e][1];
  let r = 13 * b;
  if (e === 0) {
    T.cok(c, [x - r, y + r * 0.4], [x - r * 0.5, y - r * 0.3], [x - r * 0.2, y + r * 0.1], [x + r * 0.1, y - r * 1.4], [x + r, y + r * 0.4], [x + r * 0.4, y + r], [x - r * 0.5, y + r]);
    T.daire([255, 220, 90], [x, y + r * 0.4], r * 0.4);
  } else if (e === 1) {
    T.daire(c, [x, y + r * 0.25], r * 0.75);
    T.cok(c, [x - r * 0.7, y], [x, y - r * 1.3], [x + r * 0.7, y]);
  } else if (e === 2) {
    T.cok(c, [x - r, y + r], [x - r * 0.2, y - r], [x + r * 0.2, y], [x + r * 0.5, y - r * 0.4], [x + r, y + r]);
  } else if (e === 3) {
    for (let i = 0; i < 3; i++) {
      T.yol(c, [[x - r, y - r * 0.6 + i * r * 0.6], [x + r * 0.4, y - r * 0.6 + i * r * 0.6], [x + r, y - r + i * r * 0.6]], 3.5 * b);
    }
  } else if (e === 4) {
    for (let i = 0; i < 3; i++) {
      let a = i * Math.PI / 3;
      T.cizgi(c, [x - Math.cos(a) * r, y - Math.sin(a) * r], [x + Math.cos(a) * r, y + Math.sin(a) * r], 3.5 * b);
    }
  } else {
    T.cok(c, [x + r * 0.4, y - r * 1.3], [x - r * 0.8, y + r * 0.2], [x, y + r * 0.2], [x - r * 0.4, y + r * 1.3], [x + r * 0.8, y - r * 0.3], [x, y - r * 0.3]);
  }
}

/** omuz arkasındaki element efekti */
function element_arka(T, e, buyuk = false) {
  let c = ELEMENT[e][1], k = ELEMENT[e][2];
  for (const yon of [-1, 1]) {
    let x = 150 + yon * (buyuk ? 50 : 40);
    if (e === 0) {
      T.cok([255, 80, 20], [x - 16, 140], [x + yon * 30, 66], [x + yon * 8, 104], [x + yon * 46, 96], [x + 16, 140]);
      T.cok([255, 190, 50], [x - 7, 134], [x + yon * 18, 94], [x + 9, 132]);
    } else if (e === 1) {
      T.cok(c, [x, 130], [x + yon * 48, 82], [x + yon * 36, 118], [x + yon * 52, 122], [x + yon * 12, 150]);
    } else if (e === 2) {
      T.cok([130, 110, 90], [x - 20, 130], [x - 8, 92], [x + yon * 22, 104], [x + yon * 28, 134]);
      T.cok([90, 160, 70], [x - 10, 100], [x, 88], [x + yon * 16, 102]);
    } else if (e === 3) {
      for (let i = 0; i < 3; i++) {
        T.cok(acik(c, i * 0.2), [x, 128 + i * 8], [x + yon * (60 - i * 10), 84 + i * 30], [x + yon * 10, 150 + i * 6]);
      }
    } else if (e === 4) {
      for (const [dx, h] of [[0, 60], [18, 44], [-14, 40]]) {
        T.cok([200, 240, 255], [x + yon * dx - 9, 132], [x + yon * dx + yon * 14, 132 - h], [x + yon * dx + 9, 134]);
      }
    } else {
      T.yol([255, 235, 80], [[x, 128], [x + yon * 30, 110], [x + yon * 14, 98], [x + yon * 46, 70]], 7);
    }
  }
}

function hizmetkar(e, rutbe) {
  let [ad, c, k] = ELEMENT[e].slice(0, 3);
  let ten = [[240, 170, 130], [170, 215, 235], [200, 165, 120], [225, 235, 215], [200, 225, 250], [245, 210, 165]][e];
  const ciz = (T, p) => {
    let metal = karistir(c, [120, 125, 145], 0.55);
    if (rutbe === 0) {  // çırak: kukuletalı genç büyücü
      const kukuleta = (T) => {
        T.cok(k, [114, 96], [112, 62], [130, 40], [150, 28], [170, 40], [188, 62], [186, 96], [176, 68], [162, 58], [150, 62], [138, 58], [124, 68]);
        element_susu(T, e, 150, 46, 0.8);
      };
      insan(T, p, ten, undefined, koyu(c, 0.25), undefined, undefined, undefined, c, undefined, koyu(c, 0.5), undefined, undefined, undefined, "duz", undefined, 30, undefined, k, undefined, undefined, kukuleta, asa(c), undefined, ((T) => element_susu(T, e, 150, 150)));
    } else if (rutbe === 1) {  // bekçi: miğfer + büyük kalkan
      const migfer = (T) => {
        T.cok(metal, [118, 76], [120, 52], [136, 40], [150, 36], [164, 40], [180, 52], [182, 76], [158, 66], [154, 94], [146, 94], [142, 66]);
        T.cok(c, [142, 40], [150, 12], [158, 40]);
        for (const yon of [-1, 1]) {
          T.cizgi(acik(metal, 0.3), [150 + yon * 30, 68], [150 + yon * 8, 62], 4);
        }
      };
      const kalkan = (T, e_, s) => {
        let x = e_[0] - 4, y = e_[1] - 20;
        T.cok(koyu(metal, 0.3), [x - 34, y - 44], [x + 34, y - 44], [x + 30, y + 26], [x, y + 56], [x - 30, y + 26]);
        T.cok(k, [x - 26, y - 36], [x + 26, y - 36], [x + 23, y + 22], [x, y + 45], [x - 23, y + 22]);
        element_susu(T, e, x, y, 1.5);
      };
      insan(T, p, ten, undefined, metal, undefined, koyu(metal, 0.35), koyu(metal, 0.5), k, undefined, undefined, undefined, undefined, undefined, undefined, undefined, 44, undefined, undefined, undefined, undefined, migfer, kilic(acik(c, 0.5), k, 70, 18), kalkan, ((T) => element_susu(T, e, 150, 152)));
    } else if (rutbe === 2) {  // avcı: maskeli okçu
      const yuz = (T) => {
        T.cok(k, [116, 90], [116, 58], [132, 38], [152, 32], [172, 44], [186, 62], [184, 90], [174, 66], [150, 58], [126, 66]);
        T.cok(koyu(c, 0.45), [122, 94], [178, 94], [168, 116], [150, 122], [132, 116]);
        T.cok(c, [164, 36], [196, 12], [176, 46]);
      };
      const sadak = (T) => {
        T.cok([110, 75, 45], [178, 108], [206, 96], [192, 178], [170, 170]);
        for (const dx of [0, 10, 20]) {
          T.cizgi([230, 230, 230], [182 + dx, 106 - dx * 0.4], [188 + dx, 76 - dx * 0.3], 3);
          T.cok(c, [182 + dx, 80 - dx * 0.3], [188 + dx, 66 - dx * 0.3], [194 + dx, 80 - dx * 0.3]);
        }
      };
      insan(T, p, ten, undefined, karistir(k, [90, 65, 45], 0.4), undefined, [55, 45, 45], undefined, c, k, undefined, undefined, undefined, undefined, undefined, undefined, 33, undefined, undefined, sadak, undefined, yuz, yay(c, acik(c, 0.5)), undefined, ((T) => [T.cizgi([110, 75, 45], [118, 124], [180, 190], 9), element_susu(T, e, 134, 138, 0.8)]));
    } else {
      const migfer = (T) => {
        T.cok(koyu(metal, 0.15), [116, 98], [116, 54], [134, 40], [166, 40], [184, 54], [184, 98], [168, 114], [132, 114]);
        T.cok([20, 14, 24], [124, 76], [176, 76], [170, 88], [130, 88]);
        for (const yon of [-1, 1]) {
          T.daire(acik(c, 0.3), [150 + yon * 13, 82], 4.5);
          T.yol(c, [[150 + yon * 28, 56], [150 + yon * 52, 40], [150 + yon * 54, 14]], 11);
        }
        for (const x of [140, 150, 160]) {
          T.cizgi([40, 34, 50], [x, 94], [x, 110], 3);
        }
      };
      const omuz = (T) => {
        for (const yon of [-1, 1]) {
          T.elips(metal, 150 + yon * 46 - 22, 114, 44, 34);
          T.cok(c, [150 + yon * 46 - 7, 118], [150 + yon * 56, 92], [150 + yon * 46 + 8, 118]);
        }
        element_susu(T, e, 150, 156, 1.3);
      };
      insan(T, p, ten, undefined, metal, koyu(metal, 0.15), koyu(metal, 0.25), koyu(metal, 0.5), c, k, undefined, undefined, undefined, undefined, undefined, undefined, 47, undefined, undefined, ((T) => element_arka(T, e, true)), undefined, migfer, mizrak(koyu(k, 0.1), acik(c, 0.3), "balta"), undefined, omuz);
    }
  };
  return ciz;
}

// ---------- element efendileri ----------
function l_pyra(T, p) {
  const bas_ustu = (T) => {
    for (const yon of [-1, 1]) {
      T.yol([60, 30, 25], [[150 + yon * 24, 58], [150 + yon * 56, 42], [150 + yon * 58, 8]], 15);
    }
    T.cok([255, 90, 20], [118, 66], [108, 34], [128, 44], [132, 8], [146, 34], [158, -4], [168, 34], [186, 12], [180, 46], [196, 38], [182, 68], [150, 54]);
    T.cok([255, 210, 60], [132, 56], [136, 32], [148, 46], [156, 18], [166, 44], [176, 32], [168, 58], [150, 52]);
    for (const yon of [-1, 1]) {
      T.daire([255, 220, 60], [150 + yon * 13 + 1, 83], 5.5);
    }
  };
  const lav = (T) => {
    for (const n of [[[124, 126], [140, 150], [132, 168], [146, 194]], [[178, 130], [162, 148], [170, 172]], [[150, 122], [152, 140], [164, 158]]]) {
      T.yol([255, 140, 20], n, 5);
    }
    T.daire([255, 200, 60], [150, 154], 11);
  };
  insan(T, p, [215, 90, 55], [255, 180, 0], [95, 28, 22], [175, 60, 40], [70, 25, 22], [45, 20, 18], [255, 150, 30], [200, 60, 15], undefined, undefined, undefined, undefined, undefined, "sirit", 50, undefined, undefined, ((T) => element_arka(T, 0, true)), undefined, bas_ustu, kilic([255, 130, 30], [90, 30, 20], 118, 28), undefined, lav);
}

function l_mara(T, p) {
  const tac = (T) => {
    for (const yon of [-1, 1]) {
      T.yol([245, 110, 110], [[150 + yon * 12, 52], [150 + yon * 22, 26], [150 + yon * 38, 14]], 7);
      T.cizgi([245, 110, 110], [150 + yon * 20, 32], [150 + yon * 14, 12], 5);
    }
    T.kutu([245, 205, 90], 122, 48, 56, 9, 4);
    T.daire([240, 250, 255], [150, 45], 9);
  };
  const saclar = (T) => {
    for (const yon of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        let x = 150 + yon * (32 + i * 14);
        T.yol(karistir([20, 130, 150], [90, 210, 210], i / 2), [[150 + yon * 24, 70], [x + yon * 14, 110], [x - yon * 4, 150], [x + yon * 18, 196 - i * 14]], 15 - i * 2);
      }
    }
  };
  const dalga = (T) => {
    for (const y of [222, 248]) {
      for (let x = 102; x < 196; x += 22) {
        T.yol([120, 220, 235], [[x, y], [x + 8, y - 7], [x + 16, y]], 4);
      }
    }
    for (let i = 0; i < 9; i++) {
      T.daire([245, 250, 255], [122 + i * 7, 120 + Math.sin(i / 8 * Math.PI) * 16], 4);
    }
  };
  insan(T, p, [175, 225, 230], [10, 90, 140], [20, 90, 150], undefined, undefined, undefined, [245, 205, 90], undefined, [20, 130, 150], "uzun", undefined, undefined, undefined, "gul", 38, undefined, [16, 70, 130], saclar, undefined, tac, mizrak([230, 235, 240], [120, 230, 240], "uc"), ((T, e, s) => [T.daire([120, 210, 255], [e[0] - 6, e[1] - 26], 22), T.daire([230, 250, 255], [e[0] - 13, e[1] - 33], 6)]), dalga);
}

function l_gorm(T, p) {
  gorm3(T);
}

function l_vayu(T, p) {
  const tac = (T) => {
    T.yol([230, 240, 250], [[122, 60], [136, 46], [150, 52], [164, 46], [178, 60]], 6);
    for (const [x, y] of [[136, 34], [150, 24], [164, 34]]) {
      T.cok([140, 240, 220], [x, y - 10], [x + 6, y + 6], [x, y + 18], [x - 6, y + 6]);
    }
  };
  const yelpaze = (T, e, s) => {
    let [x, y] = e;
    let a0 = s ? -150 : -125;
    for (let i = 0; i < 7; i++) {
      let a = radyan(a0 + i * 19);
      let b = radyan(a0 + i * 19 + 17);
      T.cok(karistir([200, 255, 235], [60, 170, 160], mod(i, 2) * 0.5), [x, y], [x + Math.cos(a) * 60, y + Math.sin(a) * 60], [x + Math.cos(b) * 60, y + Math.sin(b) * 60]);
    }
  };
  insan(T, p, [240, 225, 215], [30, 160, 150], [140, 215, 200], undefined, undefined, undefined, [235, 245, 250], undefined, [225, 240, 245], "uzun", undefined, undefined, "duz", "gul", 34, undefined, [105, 190, 180], kanatlar([225, 250, 245], 1.0), undefined, tac, yelpaze, undefined, ((T) => [element_susu(T, 3, 150, 150, 1.4), T.yol([235, 245, 250], [[118, 124], [150, 134], [182, 124]], 5)]));
}

function l_frost(T, p) {
  const tac = (T) => {
    for (const [x, h] of [[122, 34], [136, 52], [150, 70], [164, 52], [178, 34]]) {
      T.cok([190, 235, 255], [x - 9, 60], [x, 60 - h], [x + 9, 60]);
      T.cizgi(BEYAZ, [x, 62 - h], [x - 3, 54], 2.5);
    }
    T.kutu([110, 170, 220], 114, 54, 72, 11, 4);
  };
  const kurk = (T) => {
    for (let i = 0; i < 10; i++) {
      T.daire([240, 248, 255], [105 + i * 10, 120 + Math.sin(i / 9 * Math.PI) * 8], 11);
    }
    element_susu(T, 4, 150, 186, 1.1);
  };
  insan(T, p, [165, 200, 240], [20, 60, 170], [60, 110, 175], undefined, undefined, undefined, [200, 235, 255], [35, 62, 120], [225, 245, 255], "uzun", [235, 250, 255], "uzun", undefined, undefined, 47, undefined, [45, 90, 150], ((T) => element_arka(T, 4, true)), undefined, tac, asa([180, 240, 255], [190, 220, 245]), undefined, kurk);
}

function l_volt(T, p) {
  const bas_ustu = (T) => {
    for (const yon of [-1, 1]) {
      T.yol([255, 235, 80], [[150 + yon * 26, 60], [150 + yon * 54, 46], [150 + yon * 42, 30], [150 + yon * 68, 4]], 9);
      T.daire([200, 250, 255], [150 + yon * 13 + 1, 83], 5.5);
    }
    T.cok([45, 40, 60], [116, 96], [150, 110], [184, 96], [176, 116], [150, 124], [124, 116]);
  };
  const zirh = (T) => {
    T.cok([255, 215, 40], [108, 120], [140, 130], [150, 196], [130, 170], [114, 144]);
    T.cok([255, 215, 40], [192, 120], [160, 130], [150, 196], [170, 170], [186, 144]);
    element_susu(T, 5, 150, 146, 1.5);
  };
  const bicak = (T, e, s) => {
    let [x, y] = e;
    let dx = s ? 46 : 22;
    T.cok([255, 245, 130], [x - 6, y], [x + dx, y - 56], [x + dx * 0.5, y - 52], [x + dx + 18, y - 108], [x + 12, y - 48], [x + 22, y - 50], [x + 6, y]);
  };
  insan(T, p, [245, 205, 160], [0, 180, 230], [50, 45, 68], undefined, [45, 40, 62], [255, 215, 40], [255, 215, 40], [95, 60, 160], [255, 230, 60], "diken", undefined, undefined, undefined, "sirit", 43, undefined, undefined, ((T) => element_arka(T, 5, true)), undefined, bas_ustu, bicak, bicak, zirh);
}

function b_kayra(T, p) {
  let altin = [255, 205, 80], mor = [50, 35, 110];
  const arka = (T) => {
    for (const [r, c] of [[112, [130, 100, 210]], [92, altin]]) {
      T.daire(c, [150, 108], r, 4);
    }
    for (let i = 0; i < 12; i++) {
      let a = i * TAU / 12;
      T.cok(altin, ...yildiz_noktalari(150 + Math.cos(a) * 102, 108 + Math.sin(a) * 102, 8, 4, 0.3));
    }
  };
  const yuz = (T) => {
    T.cok(mor, [108, 122], [110, 62], [130, 34], [150, 26], [170, 34], [190, 62], [192, 122], [170, 104], [130, 104]);
    T.elips([12, 6, 28], 122, 52, 56, 62);
    for (const x of [137, 163]) {
      T.elips([90, 250, 255], x - 9, 74, 18, 10);
      T.daire(BEYAZ, [x, 79], 3);
    }
    T.yol(altin, [[110, 122], [112, 62], [131, 35], [150, 27], [169, 35], [188, 62], [190, 122]], 4);
    T.cok(altin, [120, 22], [116, -4], [134, 10], [150, -10], [166, 10], [184, -4], [180, 22]);
    T.daire([255, 60, 120], [150, 12], 6);
  };
  const tuy = (T, e, s) => {
    let [x, y] = e;
    T.cok([245, 248, 255], [x - 4, y - 10], [x + 6, y - 52], [x + 28, y - 100], [x + 58, y - 122], [x + 48, y - 84], [x + 30, y - 48], [x + 10, y - 20]);
    T.cizgi([140, 120, 200], [x - 10, y + 16], [x + 52, y - 114], 4);
    T.daire([90, 250, 255], [x - 12, y + 18], 6);
  };
  const kitap = (T, e, s) => {
    let x = e[0] - 8, y = e[1] - 16;
    T.cok([140, 40, 60], [x - 42, y - 22], [x, y - 12], [x + 42, y - 22], [x + 42, y + 22], [x, y + 32], [x - 42, y + 22]);
    T.cok([250, 240, 215], [x - 37, y - 22], [x - 2, y - 14], [x - 2, y + 24], [x - 37, y + 16]);
    T.cok([235, 225, 200], [x + 37, y - 22], [x + 2, y - 14], [x + 2, y + 24], [x + 37, y + 16]);
    for (let i = 0; i < 4; i++) {
      T.cizgi([120, 100, 90], [x - 30, y - 12 + i * 9], [x - 9, y - 7 + i * 9], 2);
      T.cizgi([120, 100, 90], [x + 9, y - 7 + i * 9], [x + 30, y - 12 + i * 9], 2);
    }
  };
  insan(T, p, [225, 200, 230], undefined, mor, undefined, undefined, undefined, altin, [70, 35, 130], undefined, undefined, undefined, undefined, undefined, undefined, 42, undefined, [36, 24, 84], arka, yuz, undefined, tuy, kitap, ((T) => [T.cizgi(altin, [150, 116], [150, 272], 6), T.cok(...[altin], ...yildiz_noktalari(150, 156, 18, 4, 0.3))]));
}
const LORD_CIZ = [l_pyra, l_mara, l_gorm, l_vayu, l_frost, l_volt];
const _hizmetkarlar = {};

function boss_cizici(n) {
  let b = BOSLAR[n];
  if (b.ciz) return b.ciz;
  if (b.tur === 5) {
    return eleman(TANRI_CIZ, n - 30);
  }
  if (b.tur === 6) {
    return b_kayra;
  }
  if (b.tur === 4) {
    return LORD_CIZ[b.e];
  }
  if (!(n in _hizmetkarlar)) {
    _hizmetkarlar[n] = hizmetkar(b.e, b.tur);
  }
  return _hizmetkarlar[n];
}
const BOSS_BOY = [150, 172, 168, 188, 218, 222, 232];

function boss_sprite(n, boy = null, poz = 0, ayna = true, px = null) {
  return sprite(["boss", n], boss_cizici(n), Math.trunc(boy || eleman(BOSS_BOY, eleman(BOSLAR, n).tur)), poz, ayna, px, BOSLAR[n].renk);
}
const _olculer = {};

/** bossun gövde kutusu (yarım en, yarım boy, kayma): silah, pelerin ve kanat sayılmaz */
function govde_olcusu(n, boy) {
  return _olculer[n + "," + boy] ??= U3.olcu(boss_sprite(n, boy), boy);
}

// ---------- kahramanlar ----------
function kahraman_cizici(i) {
  let [ad, s, ten, goz, giysi, aks, ] = KARAKTER[i];
  s = renk(s); ten = renk(ten); goz = renk(goz); giysi = renk(giysi);
  const ciz = (T, p) => {
    const arka = (T) => {
      if (aks.includes("kanat")) {
        kanatlar([225, 240, 255], 0.82)(T);
      }
    };
    const ust = (T) => {
      if (aks.includes("kulak")) {
        for (const yon of [-1, 1]) {
          T.cok(s, [150 + yon * 10, 50], [150 + yon * 36, 16], [150 + yon * 34, 66]);
          T.cok([240, 150, 160], [150 + yon * 18, 47], [150 + yon * 31, 29], [150 + yon * 30, 55]);
        }
      }
      if (aks.includes("boynuz")) {
        for (const yon of [-1, 1]) {
          T.yol([245, 200, 70], [[150 + yon * 22, 56], [150 + yon * 46, 40], [150 + yon * 44, 14]], 10);
        }
      }
      if (aks.includes("maske")) {
        T.cok(koyu(s, 0.15), [117, 74], [183, 74], [181, 91], [158, 93], [150, 86], [142, 93], [119, 91]);
        for (const x of [137, 163]) {
          T.elips(BEYAZ, x - 8, 78, 16, 10);
          T.daire(goz, [x + 1, 83], 4);
        }
      }
      if (aks.includes("tac")) {
        T.cok([255, 210, 70], [124, 52], [120, 22], [137, 38], [150, 12], [163, 38], [180, 22], [176, 52]);
        T.daire([220, 50, 80], [150, 40], 5);
      }
      if (aks.includes("anten")) {
        T.cizgi([190, 195, 215], [163, 50], [182, 14], 5);
        T.daire(acik(giysi, 0.5), [183, 12], 9);
      }
      if (aks.includes("fanus")) {
        T.daire([170, 220, 255], [150, 82], 46, 5);
        T.yol(BEYAZ, [[119, 68], [128, 52], [142, 43]], 5);
      }
    };
    const gogus = (T) => {
      T.cok(acik(giysi, 0.55), ...yildiz_noktalari(150, 152, 15, 4 + mod(i, 3), 0.45, -Math.PI / 2));
      T.cizgi(koyu(giysi, 0.3), [116, 122], [150, 138], 5);
      T.cizgi(koyu(giysi, 0.3), [184, 122], [150, 138], 5);
    };
    const eldiven = (T, e, saldiri) => {
      T.daire(acik(giysi, 0.25), e, saldiri ? 16 : 13);
      if (saldiri) {
        T.daire(acik(giysi, 0.7), [e[0] + 20, e[1] - 5], 13);
        T.daire(BEYAZ, [e[0] + 20, e[1] - 5], 7);
      }
    };
    insan(T, p, ten, goz, giysi, undefined, koyu(giysi, 0.45), koyu(giysi, 0.62), karistir(s, [120, 90, 40], 0.35), aks.includes("pelerin") ? ![8, 19, 21].includes(i) ? [190, 35, 55] : [110, 40, 160] : null, s, aks.includes("uzun") ? "uzun" : [2, 7, 14].includes(i) ? "diken" : "kisa", undefined, undefined, mod(i, 2) === 0 ? "duz" : "ofke", mod(i, 3) === 0 ? "gul" : "duz", aks.includes("iri") ? 46 : 35, undefined, undefined, arka, undefined, ust, eldiven, undefined, gogus);
  };
  return ciz;
}

function kahraman_sprite(i, boy = 104, poz = 0, ayna = false, px = null) {
  return sprite(["kah", i], kahraman_cizici(i), Math.trunc(boy), poz, ayna, px, acik(renk(KARAKTER[i][4]), 0.2));
}

/** ekran kartında parıldayan (255 üstü) renk */
function hdr(c, k) {
  return [c[0] * k, c[1] * k, c[2] * k];
}
const DOKU_BOY = [130, 210, 320, 460, 640, 860, 1100];

function ciz_boy(g, x, y, en, boy, alfa = 1.0) {
  g = g.copy();
  g.w = en; g.h = boy; g.alfa = alfa;
  ekran.blit(g, [x, y]);
}
const _nesneler = {};

const GANIMET = {
  can: ["CAN", [90, 255, 130], 28],
  bomba: ["BOMBA!", [255, 90, 50], 24],
  enerji: ["YETENEKLER HAZIR", [120, 190, 255], 13],
  guc: ["2 KAT HASAR", [255, 170, 60], 13],
  hiz: ["HIZLANDIN", [120, 255, 240], 11],
  yildiz: ["+60 TECRÜBE", [255, 220, 90], 11],
};

function ganimet_ciz(q, t) {
  let x = q.x, y = q.y + Math.sin(t * 4 + q.x) * 2.5, c = GANIMET[q.tur][1];
  if (q.tur === "bomba") {
    let p = 1 - Math.max(0, q.fitil) / 1.5;
    let yan = mod(Math.trunc(t * (6 + p * 22)), 2);
    Ciz.circle(ekran, [255, 80, 50, 70 + 90 * yan], [x, q.y], 135, 2);
    Ciz.golge(ekran, x, ZEMIN + 4, 20, 5, 0.7);
    isik(x, q.y, 50 + 40 * p, [255, 90, 40]);
    let b = 15 + 3 * p * yan;
    U3.esya_ciz("bomba", x, q.y, b / 10, 0, {ek: [0.7 * yan, 0.05 * yan, 0], golge: true, kenar: [1, 0.4, 0.2]});
    isik(x + 18, q.y - 21, 20, [420, 260, 90]);
    Ciz.circle(ekran, [500, 420, 200], [x + 18 + rast.uniform(-1, 1), q.y - 21], 3);
    return;
  }
  if (q.omur < 3 && mod(Math.trunc(t * 9), 2)) {
    return;
  }
  isik(x, y, 54, c);
  Ciz.circle(ekran, [...koyu(c, 0.72), 190], [x, y], 17);
  Ciz.circle(ekran, hdr(c, 1.25), [x, y], 17, 2.4);
  Ciz.ellipse(ekran, [255, 255, 255, 60], [x - 11, y - 14, 22, 11]);
  if (q.tur === "can") {
    for (const dx of [-4, 4]) {
      Ciz.circle(ekran, [255, 80, 100], [x + dx, y - 2.5], 5.2);
    }
    Ciz.polygon(ekran, [255, 80, 100], [[x - 8.8, y - 0.4], [x + 8.8, y - 0.4], [x, y + 9.5]]);
  } else if (q.tur === "enerji") {
    Ciz.polygon(ekran, [220, 240, 255], [[x + 4, y - 11], [x - 7, y + 2], [x - 1, y + 2]]);
    Ciz.polygon(ekran, [220, 240, 255], [[x - 4, y + 11], [x + 7, y - 2], [x + 1, y - 2]]);
  } else if (q.tur === "guc") {
    Ciz.line(ekran, [255, 240, 210], [x - 6, y + 7], [x + 7, y - 8], 4);
    Ciz.line(ekran, c, [x - 8, y + 1], [x - 1, y + 8], 3);
  } else if (q.tur === "hiz") {
    for (const dx of [-6, 0, 6]) {
      Ciz.lines(ekran, BEYAZ, false, [[x + dx - 3, y - 6], [x + dx + 2, y], [x + dx - 3, y + 6]], 2.4);
    }
  } else {
    Ciz.polygon(ekran, [255, 245, 190], yildiz_noktalari(x, y, 11, 5, 0.45, t * 2));
  }
}

function kapi_ciz(x, c, t, ac = 1.0) {
  let p, q;
  let y = ZEMIN - 126;
  isik(x, y, 300, hdr(c, 0.55 * ac));
  Ciz.ellipse(ekran, [...koyu(c, 0.82), 245], [x - 70, y - 104, 140, 232]);
  for (let k = 0; k < 6; k++) {  // dönen girdap
    p = mod(t * 0.35 + k / 6, 1);
    q = 1 - p;
    Ciz.ellipse(ekran, [...hdr(c, 1.5), 210 * Math.sin(p * Math.PI) * ac], [x - 68 * q, y + 10 - 112 * q, 136 * q, 224 * q], 3 + 4 * q);
  }
  for (let k = 0; k < 26; k++) {
    let a = k * 2.4 + t * (1.2 + mod(k, 3) * 0.5), u = mod(k * 0.137 + t * 0.22, 1);
    q = 1 - u;
    Ciz.circle(ekran, hdr(acik(c, 0.4), 1.5), [x + Math.cos(a) * 64 * q, y + 8 + Math.sin(a) * 106 * q], 1 + 2 * q);
  }
  isik(x, y + 6, 90, hdr(acik(c, 0.5), 1.1 * ac));
  U3.esya_ciz("kapi", x, ZEMIN, 1, 0, {kenar: c.map(v => v / 160), ton: karistir(BEYAZ, c, 0.12).map(v => v / 255), golge: true});
  for (const yon of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      isik(x + yon * 88, ZEMIN - 40 - i * 40, 13 + 4 * Math.sin(t * 3 + i), hdr(c, 1.4));
    }
  }
}

/** yeteneklerin içinde yaşadığı alan: savaşta gerçek, yetenek ekranında küçük önizleme */
class Dunya {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_(en = W, boy = H, zemin = ZEMIN) {
    this.W = en; this.H = boy; this.zemin = zemin;
    this.kx = 150; this.ky = 320; this.mx = 600; this.my = 300;
    this.dusmanlar = []; this.mermiler = []; this.yetenekler = [];
    this.parcalar = []; this.sayilar = []; this.halkalar = [];
    this.carpan = 1; this.yet_carpan = 1; this.salla = 0; this.kalkan_iste = 0;
    this.ses = 0; this.sayi_goster = true; this.fizik = null;
    this.dumanlar = []; this.soklar = [];
  }

  vur(b, hasar, yetenek = true) {
    if (b.can <= 0) {
      return;
    }
    let h = hasar * this.carpan * (yetenek ? this.yet_carpan : 1);
    b.can -= h;
    b.birikim = al(b, "birikim", 0) + h;
    b.vuruldu = 0.12;
  }

  patla(x, y, rk, n, hiz = 260, boy = 5, yer = 200, omur = 0.8) {
    if (this.fizik && n >= 30) {
      this.fizik.patlama(x, y, 90 + hiz * 0.3, hiz * 1.3);
    }
    if (n >= 30) {  // duman ve ateş topu
      this.halkalar.push([x, y, acik(rk, 0.5), 30 + n * 0.9, 0, 0.16, -1]);
      for (let _i = 0, _in = Math.trunc(n * 0.14 * M.ayar.parca); _i < _in; _i++) {
        this.dumanlar.push([x + rast.uniform(-20, 20), y + rast.uniform(-20, 20), rast.uniform(-60, 60), rast.uniform(-90, -10), 0, rast.uniform(0.7, 1.5), rast.uniform(18, 40), karistir(rk, [40, 36, 46], 0.72)]);
      }
    }
    for (let _i = 0, _in = Math.max(1, Math.trunc(n * M.ayar.parca)); _i < _in; _i++) {
      let a = rast.uniform(0, TAU), h = rast.uniform(hiz * 0.2, hiz);
      this.parcalar.push([x, y, Math.cos(a) * h, Math.sin(a) * h, rast.uniform(omur * 0.35, omur), rk, rast.uniform(boy * 0.5, boy), yer]);
    }
  }

  parca(x, y, vx, vy, omur, rk, boy, yer = 0) {
    this.parcalar.push([x, y, vx, vy, omur, rk, boy, yer]);
  }

  halka(x, y, rk, r, omur = 0.35, kalin = 10) {
    this.halkalar.push([x, y, rk, r, 0, omur, kalin]);
    if (r >= 120) {
      this.soklar.push([x, y, 0, Math.min(0.05, r / 9000)]);
    }
  }

  mermi_sil(kosul) {
    let kalan = [];
    for (const m of this.mermiler) {
      if (m.bekle <= 0 && kosul(m)) {
        this.parca(m.x, m.y, 0, -30, 0.35, m.renk, 6);
      } else {
        kalan.push(m);
      }
    }
    dilim_ata(this.mermiler, 0, this.mermiler.length, dizi(kalan));
  }

  guncelle(dt) {
    for (const y of this.yetenekler) {
      y.t += dt;
      y.adim(this, dt);
    }
    this.yetenekler = this.yetenekler.filter(y => !y.bitti);
    for (const p of this.parcalar) {
      p[0] += p[2] * dt;
      p[1] += p[3] * dt;
      p[3] += p[7] * dt;
      p[4] -= dt;
      if (p[1] > this.zemin && p[3] > 0) {  // kıvılcımlar yerden seker
        p[1] = this.zemin; p[2] = p[2] * 0.6; p[3] = p[3] * -0.42;
      }
    }
    this.parcalar = this.parcalar.filter(p => p[4] > 0).slice(-700);
    for (const h of this.halkalar) {
      h[4] += dt;
    }
    this.halkalar = this.halkalar.filter(h => h[4] < h[5]);
    for (const b of this.dusmanlar) {
      b.vuruldu = Math.max(0, al(b, "vuruldu", 0) - dt);
      b.birikim_t = al(b, "birikim_t", 0) - dt;
      if (al(b, "birikim", 0) >= 1 && b.birikim_t <= 0) {
        if (this.sayi_goster) {
          this.sayilar.push([b.x + rast.randint(-28, 28), b.y + b.oy - b.hh - 8, Math.trunc(b.birikim), 0.9]);
        }
        b.birikim = 0; b.birikim_t = 0.22;
      }
    }
    for (const s of this.sayilar) {
      s[1] -= 45 * dt;
      s[3] -= dt;
    }
    this.sayilar = this.sayilar.filter(s => s[3] > 0).slice(-40);
    this.salla = Math.max(0, this.salla - dt);
    this.duman_guncelle(dt);
  }

  ciz(s, sayi = true) {
    let p;
    for (const [x, y, , , t, omur, boy, rk] of this.dumanlar) {
      p = t / omur;
      Ciz.golge(ekran, x, y, boy * (0.6 + p * 1.5), boy * (0.6 + p * 1.5), 0.42 * (1 - p) * Math.min(1, p * 8), rk);
    }
    for (const y of this.yetenekler) {
      y.ciz(ekran, this);
    }
    for (const [x, y, rk, r, t, omur, kalin] of this.halkalar) {
      p = t / omur;
      if (kalin < 0) {  // patlama parlaması
        isik(x, y, r * (1.2 + p), hdr(rk, 2.6 * (1 - p)));
        continue;
      }
      let u = Math.max(2, r * (1 - (1 - p) ** 2));
      let isik_kalin = Math.max(1, kalin * (1 - p));
      Ciz.circle(ekran, [...rk, 60 * (1 - p)], [x, y], u + isik_kalin * 0.6, isik_kalin * 1.7);
      Ciz.circle(ekran, [...hdr(acik(rk, 0.3), 1.15), 220 * (1 - p)], [x, y], u, isik_kalin * 0.32);
    }
    for (const [x, y, vx, vy, omur, rk, boy, ] of this.parcalar) {
      let f = Math.min(1, omur * 2.5);
      let b = boy * f;
      if (vx * vx + vy * vy > 26000 && boy < 13) {  // hızlı kıvılcım: iz bırakır
        isik_cizgi([x - vx * 0.03, y - vy * 0.03], [x, y], b * 0.85, rk, 1.0, 1);
      } else {
        Ciz.golge(ekran, x, y, b * 1.15, b * 1.15, 0.9 * f, rk);
      }
    }
    if (sayi) {
      this.sayi_ciz(ekran);
    }
  }

  sayi_ciz(s) {
    for (const [x, y, n, t] of this.sayilar) {
      if (Array.isArray(n)) {  // ganimet yazısı
        yaz(n[0], x, y, n[1], 17, undefined, true);
        continue;
      }
      let buyu = 1 + Math.max(0, t - 0.78) * 5;
      yaz(String(n), x, y, n < 150 ? [255, 240, 120] : [255, 170, 70], Math.trunc((n >= 100 ? 20 : 16) * buyu), undefined, true);
    }
  }

  duman_guncelle(dt) {
    for (const q of this.dumanlar) {
      q[0] += q[2] * dt;
      q[1] += q[3] * dt;
      q[2] *= 1 - 1.2 * dt;
      q[4] += dt;
    }
    this.dumanlar = this.dumanlar.filter(q => q[4] < q[5]).slice(-90);
    for (const q of this.soklar) {
      q[2] += dt;
    }
    this.soklar = this.soklar.filter(q => q[2] < 0.6).slice(-4);
  }
}

function _aci(d, x, y) {
  return Math.atan2(d.my - y, d.mx - x);
}

function _yaklas(x, y, hx, hy, adim) {
  let dx = hx - x, dy = hy - y;
  let u = uzunluk(dx, dy);
  if (u <= adim) {
    return [hx, hy];
  }
  return [x + dx / u * adim, y + dy / u * adim];
}

function _dogru_uzaklik(px, py, ax, ay, bx, by) {
  let dx = bx - ax, dy = by - ay;
  let t = sinirla(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
  return uzunluk(px - ax - dx * t, py - ay - dy * t);
}

class Yet {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_(d, j) {
    let [ad, hasar, , , tur, rk, ] = YET[j];
    this.j = j; this.tur = tur; this.c = rk;
    this.hasar = hasar * YETENEK_CARPANI;
    this.ulti = j >= ULTI;
    this.t = 0; this.bitti = false; this.verilen = {};
    this.kur(d);
  }

  kur(d) {
  }

  /** her düşman bir yetenekten en fazla yeteneğin toplam hasarını yer */
  ver(d, b, miktar) {
    let m = Math.min(miktar, this.hasar - al(this.verilen, kimlik(b), 0));
    if (m > 0) {
      this.verilen[kimlik(b)] = al(this.verilen, kimlik(b), 0) + m;
      d.vur(b, m);
    }
  }

  alan(d, x, y, r, miktar) {
    for (const b of d.dusmanlar) {
      if (uzak(b, x, y) < r) {
        this.ver(d, b, miktar);
      }
    }
  }

  /** her 'aralik' saniyede bir True */
  aralikla(aralik_) {
    if (this.t >= ozellik(this, "_sonraki", 0)) {
      this._sonraki = this.t + aralik_;
      return true;
    }
    return false;
  }
}

// ---------- imlece uçup patlayanlar ----------
class Top extends Yet {

  kur(d) {
    this.x = d.kx + 30; this.y = d.ky - 10;
    this.hx = d.mx; this.hy = d.my;
    this.a = Math.atan2(this.hy - this.y, this.hx - this.x);
    this.patladi = 0;
    this.R = {ates: 90, atom: 170, yumruk: 140}[this.tur];
  }

  adim(d, dt) {
    if (this.patladi) {
      this.patladi += dt;
      this.bitti = this.patladi > 0.5;
      return;
    }
    let hiz = {ates: 720, atom: 520, yumruk: 640}[this.tur];
    let onceki = uzunluk(this.hx - this.x, this.hy - this.y);
    this.x += Math.cos(this.a) * hiz * dt;
    this.y += Math.sin(this.a) * hiz * dt;
    d.parca(this.x + rast.uniform(-9, 9), this.y + rast.uniform(-9, 9), -Math.cos(this.a) * 60, -Math.sin(this.a) * 60, 0.3, this.c, 9);
    let carpti = d.dusmanlar.some(b => uzak(b, this.x, this.y) < 20);
    if (carpti || onceki <= hiz * dt || this.t > 2) {
      this.patladi = 0.001;
      this.alan(d, this.x, this.y, this.R, this.hasar);
      d.patla(this.x, this.y, this.c, !this.ulti ? 45 : 100, 420, 9);
      d.patla(this.x, this.y, [255, 240, 180], 20, 260, 6);
      d.halka(this.x, this.y, this.c, this.R * 1.25, 0.45, 16);
      if (this.tur === "atom") {
        d.halka(this.x, this.y, BEYAZ, this.R * 1.8, 0.65, 8);
      }
      d.salla = Math.max(d.salla, this.ulti ? 0.45 : 0.2);
      efekt_sesi("patla", d.ses);
    }
  }

  ciz(s, d) {
    let x = this.x, y = this.y, t = this.t;
    if (this.patladi) {
      isik(x, y, this.R * 1.6 * (1 - this.patladi), this.c, s);
      return;
    }
    if (this.tur === "ates") {
      isik(x, y, 55, this.c, s);
      for (const [r, c] of [[19, [255, 90, 20]], [13, [255, 180, 40]], [7, [255, 245, 190]]]) {
        Ciz.circle(s, c, [x + rast.uniform(-2, 2), y + rast.uniform(-2, 2)], r);
      }
    } else if (this.tur === "atom") {
      isik(x, y, 65, this.c, s);
      Ciz.circle(s, this.c, [x, y], 14);
      Ciz.circle(s, BEYAZ, [x, y], 7);
      for (let k = 0; k < 3; k++) {
        let a = k * Math.PI / 3;
        let pts = [];
        for (let i = 0; i < 20; i++) {
          let u = i / 20 * TAU;
          let ex = Math.cos(u) * 36, ey = Math.sin(u) * 12;
          pts.push([x + ex * Math.cos(a) - ey * Math.sin(a), y + ex * Math.sin(a) + ey * Math.cos(a)]);
        }
        Ciz.lines(s, acik(this.c, 0.4), true, pts, 2);
        Ciz.circle(s, BEYAZ, pts[mod(Math.trunc(t * 30 + k * 7), 20)], 4);
      }
    } else {
      isik(x, y, 90, this.c, s);
      let ca = Math.cos(this.a), sa = Math.sin(this.a);
      const n = (px, py) => {
        return [x + px * ca - py * sa, y + px * sa + py * ca];
      };
      Ciz.polygon(s, koyu(this.c, 0.2), [n(-120, -24), n(-30, -34), n(-30, 34), n(-120, 24)]);
      Ciz.polygon(s, this.c, [n(-34, -44), n(28, -44), n(46, -26), n(46, 30), n(28, 44), n(-34, 44)]);
      for (let k = 0; k < 4; k++) {
        Ciz.circle(s, acik(this.c, 0.25), n(36, -30 + k * 20), 12);
        Ciz.circle(s, koyu(this.c, 0.45), n(36, -30 + k * 20), 12, 2);
      }
      Ciz.circle(s, acik(this.c, 0.15), n(-4, 36), 15);
    }
  }
}

// ---------- imleç yönüne delip geçenler ----------
class Ok extends Yet {

  kur(d) {
    [this.n, this.yay, this.hiz, this.ara, this.gudum, this.bolen] = this.AYAR[this.tur];
    this.atilan = 0; this.oklar = [];
  }

  kaynak(d, k) {
    if (this.tur === "klon") {
      let [dx, dy] = [[-50, -85], [20, 0], [-50, 85]][mod(k, 3)];
      return [d.kx + dx, d.ky + dy];
    }
    return [d.kx + 25, d.ky - 6];
  }

  adim(d, dt) {
    while (this.atilan < this.n && this.t >= this.atilan * this.ara) {
      let k = this.atilan;
      let [x, y] = this.kaynak(d, k);
      let a = _aci(d, x, y) + (this.n > 1 ? (k / Math.max(1, this.n - 1) - 0.5) * this.yay : 0);
      if (this.tur === "hayalet") {
        a = _aci(d, x, y) + (mod(k * 4, this.n) / (this.n - 1) - 0.5) * this.yay;
      }
      this.oklar.push([x, y, a, 0, new Set()]);
      this.atilan += 1;
    }
    for (const o of this.oklar) {
      o[3] += dt;
      if (this.gudum && o[3] < 1.1) {
        let fark = mod(Math.atan2(d.my - o[1], d.mx - o[0]) - o[2] + Math.PI, TAU) - Math.PI;
        if (uzunluk(d.mx - o[0], d.my - o[1]) > 40) {
          o[2] += sinirla(fark, -this.gudum * dt, this.gudum * dt);
        }
      }
      o[0] += Math.cos(o[2]) * this.hiz * dt;
      o[1] += Math.sin(o[2]) * this.hiz * dt;
      let r = this.tur === "ay" ? 62 : 14;
      for (const b of d.dusmanlar) {
        if (!o[4].has(kimlik(b)) && uzak(b, o[0], o[1]) < r) {
          o[4].add(kimlik(b));
          this.ver(d, b, this.hasar / this.bolen);
          d.patla(o[0], o[1], this.c, 10, 220, 6);
        }
      }
      if (["ay", "kilic"].includes(this.tur)) {
        d.mermi_sil(((m) => uzunluk(m.x - o[0], m.y - o[1]) < r + 10));
      }
    }
    this.oklar = this.oklar.filter(o => -150 < o[0] && o[0] < Math.max(d.W, d.kx + W) + 150 && (-150 < o[1] && o[1] < d.H + 150) && o[3] < 2.6);
    this.bitti = this.atilan >= this.n && !(this.oklar.length > 0);
  }

  ciz(s, d) {
    let a, pts, x, y, yas;
    let c = this.c;
    if (this.tur === "klon") {
      for (let k = 0; k < 3; k++) {
        [x, y] = this.kaynak(d, k);
        if (this.t < 1.3) {
          isik(x, y, 46, c, s);
          Ciz.circle(s, koyu(c, 0.5), [x, y - 16], 14);
          Ciz.polygon(s, koyu(c, 0.5), [[x - 17, y - 2], [x + 17, y - 2], [x + 11, y + 34], [x - 11, y + 34]]);
          for (const dx of [-5, 6]) {
            Ciz.circle(s, acik(c, 0.6), [x + dx, y - 18], 3);
          }
        }
      }
    }
    for ([x, y, a, yas, ] of this.oklar) {
      let ca = Math.cos(a), sa = Math.sin(a);
      const n = (px, py) => {
        return [x + px * ca - py * sa, y + px * sa + py * ca];
      };
      if (this.tur === "buz") {
        isik(x, y, 34, c, s);
        Ciz.polygon(s, c, [n(34, 0), n(2, -9), n(-42, 0), n(2, 9)]);
        Ciz.polygon(s, BEYAZ, [n(32, 0), n(2, -3), n(-30, 0), n(2, 3)]);
      } else if (this.tur === "kilic") {
        isik(x, y, 55, c, s);
        pts = aralik(13).map(i => -1.5 + i * 0.25).map(u => n(Math.cos(u) * 22, Math.sin(u) * 56));
        pts.push(...aralik(13).map(i => 1.5 - i * 0.25).map(u => n(Math.cos(u) * 4, Math.sin(u) * 50)));
        Ciz.polygon(s, c, pts);
        Ciz.lines(s, BEYAZ, false, pts.slice(0, 13), 4);
      } else if (this.tur === "ay") {
        isik(x, y, 130, c, s);
        pts = aralik(18).map(i => -1.7 + i * 0.2).map(u => n(Math.cos(u) * 62, Math.sin(u) * 82));
        pts.push(...aralik(18).map(i => 1.7 - i * 0.2).map(u => n(Math.cos(u) * 20 - 6, Math.sin(u) * 72)));
        Ciz.polygon(s, c, pts);
        Ciz.lines(s, BEYAZ, false, pts.slice(0, 18), 5);
      } else if (this.tur === "elmas") {
        isik(x, y, 26, c, s);
        Ciz.polygon(s, c, [n(15, 0), n(0, -9), n(-15, 0), n(0, 9)]);
        Ciz.polygon(s, BEYAZ, [n(8, 0), n(0, -4), n(-8, 0), n(0, 4)]);
      } else if (this.tur === "hayalet") {
        isik(x, y, 30, c, s);
        for (let k = 1; k < 4; k++) {
          Ciz.circle(s, koyu(c, k * 0.2), n(-k * 13, Math.sin(yas * 18 + k) * 5), 7 - k);
        }
        Ciz.polygon(s, acik(c, 0.4), [n(18, 0), n(-6, -8), n(0, 0), n(-6, 8)]);
        Ciz.line(s, c, n(-22, 0), n(4, 0), 3);
      } else {
        isik(x, y, 24, c, s);
        Ciz.line(s, c, n(-20, 0), n(8, 0), 6);
        Ciz.circle(s, BEYAZ, n(8, 0), 5);
      }
    }
  }
}
sinif_verisi(Ok, {
  AYAR: {buz: [3, 0.12, 900, 0.08, 0, 2], kilic: [3, 0, 950, 0.17, 0, 2.5], hayalet: [9, 1.5, 540, 0.05, 6, 5], ay: [1, 0, 600, 0, 0, 1], elmas: [18, 0.6, 820, 0.035, 1.5, 8], klon: [15, 0.12, 760, 0.07, 0, 8]},
});

// ---------- fareyi takip edenler ----------
class Takip extends Yet {

  kur(d) {
    [this.sure, this.hiz, this.R] = this.AYAR[this.tur];
    this.x = d.kx + 40; this.y = d.ky;
    if (this.tur === "sutun") {
      this.x = d.mx; this.y = d.my;
    }
    this.yon = 1;
  }

  adim(d, dt) {
    let ex = this.x;
    [this.x, this.y] = _yaklas(this.x, this.y, d.mx, d.my, this.hiz * dt);
    if (Math.abs(this.x - ex) > 0.5) {
      this.yon = this.x > ex ? 1 : -1;
    }
    if (this.aralikla(0.15)) {
      let miktar = this.hasar / (this.sure / 0.15 * 0.45);
      if (this.tur === "sutun") {
        for (const b of d.dusmanlar) {
          if (Math.abs(b.x - this.x) < this.R + b.hw) {
            this.ver(d, b, miktar);
          }
        }
        d.mermi_sil(((m) => Math.abs(m.x - this.x) < this.R));
      } else {
        this.alan(d, this.x, this.y, this.R, miktar);
      }
    }
    if (Math.random() < dt * 60) {
      d.parca(this.x + rast.uniform(-this.R, this.R) * 0.6, this.y + rast.uniform(-40, 40), rast.uniform(-40, 40), rast.uniform(-120, -20), 0.5, this.c, 6);
    }
    if (this.ulti) {
      d.salla = Math.max(d.salla, 0.08);
    }
    this.bitti = this.t > this.sure;
  }

  ciz(s, d) {
    let w, xx;
    let x = this.x, y = this.y, t = this.t, c = this.c;
    let g = Math.min(1, t * 4, (this.sure - t) * 3 + 0.1);
    if (this.tur === "kasirga") {
      isik(x, y, 90 * g, koyu(c, 0.3), s);
      for (let k = 0; k < 10; k++) {
        let p = k / 9;
        w = (18 + p * 95) * g;
        xx = x + Math.sin(t * 9 + k * 0.8) * (4 + p * 12);
        Ciz.ellipse(s, karistir(c, BEYAZ, mod(k, 3) * 0.25), [xx - w / 2, y + 62 - k * 15, w, 13 + p * 8], 4);
      }
    } else if (this.tur === "anka") {
      isik(x, y, 120 * g, c, s);
      let kanat = Math.sin(t * 13) * 38;
      let f = this.yon;
      for (const yon of [-1, 1]) {
        let pts = [[x, y - 4], [x + yon * 40, y - 30 - kanat], [x + yon * 100, y - 34 - kanat * 1.4], [x + yon * 72, y - 6 - kanat * 0.7], [x + yon * 88, y + 6 - kanat * 0.5], [x + yon * 48, y + 10 - kanat * 0.2], [x + yon * 52, y + 24], [x, y + 14]];
        Ciz.polygon(s, c, pts);
        Ciz.polygon(s, [255, 215, 70], [[x, y], [x + yon * 44, y - 22 - kanat * 0.9], [x + yon * 62, y - 14 - kanat * 0.7], [x, y + 10]]);
      }
      for (const k of [-1, 0, 1]) {
        Ciz.line(s, [255, 90, 30], [x - f * 8, y + 10], [x - f * 76, y + 30 + k * 24 + Math.sin(t * 9 + k) * 8], 7);
      }
      Ciz.ellipse(s, [255, 170, 40], [x - 24, y - 12, 48, 30]);
      Ciz.circle(s, [255, 220, 90], [x + f * 26, y - 12], 13);
      Ciz.polygon(s, [200, 70, 20], [[x + f * 36, y - 17], [x + f * 54, y - 9], [x + f * 36, y - 6]]);
      Ciz.circle(s, SIYAH, [x + f * 29, y - 15], 3);
    } else if (this.tur === "aurora") {
      for (let k = -6; k < 7; k++) {
        xx = x + k * 14;
        let h = (130 + 60 * Math.sin(t * 5 + k * 0.7)) * g;
        let rk = karistir(c, [120, 110, 255], (Math.sin(t * 3 + k * 0.5) + 1) / 2);
        isik(xx, y - h * 0.4, 30, koyu(rk, 0.45), s);
        Ciz.line(s, rk, [xx, y - h], [xx + Math.sin(t * 6 + k) * 16, y + 45], 6);
      }
    } else {
      w = this.R * 2 * g * (1 + 0.08 * Math.sin(t * 30));
      Ciz.rect(s, koyu(c, 0.35), [x - w / 2, 0, w, d.zemin]);
      Ciz.rect(s, c, [x - w * 0.32, 0, w * 0.64, d.zemin]);
      Ciz.rect(s, BEYAZ, [x - w * 0.14, 0, w * 0.28, d.zemin]);
      for (let k = 0; k < 4; k++) {
        let yy = mod(t * 500 + k * d.zemin / 4, d.zemin);
        Ciz.ellipse(s, BEYAZ, [x - w * 0.65, yy, w * 1.3, 22], 3);
      }
      isik(x, d.zemin, 120, c, s);
    }
  }
}
sinif_verisi(Takip, {
  AYAR: {kasirga: [2.6, 420, 58], anka: [3.0, 470, 75], aurora: [3.2, 360, 85], sutun: [3.0, 400, 60]},
});

// ---------- imleçte kalıcı alanlar ----------
class Alan extends Yet {

  kur(d) {
    [this.R, this.sure] = this.AYAR[this.tur];
    this.x = d.mx; this.y = d.my;
  }

  adim(d, dt) {
    [this.x, this.y] = _yaklas(this.x, this.y, d.mx, d.my, 210 * dt);
    let x = this.x, y = this.y, R = this.R;
    if (this.aralikla(0.2)) {
      this.alan(d, x, y, R * 0.8, this.hasar / (this.sure / 0.2 * 0.55));
    }
    if (["delik", "yokluk", "girdap"].includes(this.tur)) {
      for (const m of d.mermiler) {
        let u = uzunluk(x - m.x, y - m.y);
        if (m.bekle <= 0 && u < R * 2) {
          [m.x, m.y] = _yaklas(m.x, m.y, x, y, 420 * dt);
        }
      }
      d.mermi_sil(((m) => uzunluk(m.x - x, m.y - y) < (this.tur === "yokluk" ? R * 0.9 : 34)));
    } else if (["saat", "son"].includes(this.tur)) {
      for (const m of d.mermiler) {
        if (this.tur === "son" || uzunluk(m.x - x, m.y - y) < R * 1.4) {
          m.don = 0.1;
        }
      }
    }
    if (["saat", "son", "kafes", "muhur"].includes(this.tur)) {
      for (const b of d.dusmanlar) {
        if (uzak(b, x, y) < R) {
          b.sersem = Math.max(al(b, "sersem", 0), 0.15);
        }
      }
    }
    if (this.ulti) {
      d.salla = Math.max(d.salla, 0.06);
    }
    this.bitti = this.t > this.sure;
    if (this.bitti) {
      d.halka(x, y, this.c, R * 1.2, 0.4);
      d.patla(x, y, this.c, 30, 300, 7);
    }
  }

  ciz(s, d) {
    let a, k, pts, r, u;
    let x = this.x, y = this.y, t = this.t, c = this.c;
    let g = Math.min(1, t * 3.5);
    let R = this.R * g;
    let tur = this.tur;
    if (tur === "bulut") {
      for (k = 0; k < 13; k++) {
        a = k * 2.4 + t * 0.9; u = R * (0.2 + mod(k, 4) * 0.2);
        let px = x + Math.cos(a) * u, py = y + Math.sin(a) * u * 0.65;
        isik(px, py, 46, koyu(c, 0.45), s);
        Ciz.circle(s, karistir(c, [90, 40, 130], mod(k, 3) * 0.35), [px, py], 17 + 5 * Math.sin(t * 6 + k), 3);
      }
      Ciz.circle(s, acik(c, 0.75), [x, y - 4], 14);
      Ciz.rect(s, acik(c, 0.75), [x - 8, y + 5, 16, 10], undefined, 3);
      for (const dx of [-6, 6]) {
        Ciz.circle(s, [25, 40, 15], [x + dx, y - 4], 4);
      }
    } else if (["delik", "yokluk"].includes(tur)) {
      isik(x, y, R * 1.5, c, s);
      for (k = 0; k < 7; k++) {
        r = R * (1 - mod(t * 1.1 + k / 7, 1));
        Ciz.arc(s, acik(c, 0.25), [x - r, y - r * 0.6, r * 2, r * 1.2], t * 6 + k, t * 6 + k + 3.6, 4);
      }
      for (k = 0; k < 22; k++) {
        a = k * 1.7 + t * 4; u = R * (1 - mod(t * 0.9 + k * 0.137, 1));
        Ciz.circle(s, acik(c, 0.6), [x + Math.cos(a) * u, y + Math.sin(a) * u * 0.7], 3);
      }
      Ciz.circle(s, SIYAH, [x, y], R * (tur === "yokluk" ? 0.42 : 0.26));
      Ciz.circle(s, acik(c, 0.4), [x, y], R * (tur === "yokluk" ? 0.42 : 0.26) + 3, 3);
    } else if (["saat", "son"].includes(tur)) {
      isik(x, y, R * 1.3, koyu(c, 0.45), s);
      Ciz.circle(s, c, [x, y], R, 5);
      Ciz.circle(s, acik(c, 0.5), [x, y], R * 0.86, 2);
      for (k = 0; k < 12; k++) {
        a = k * TAU / 12;
        Ciz.line(s, BEYAZ, [x + Math.cos(a) * R * 0.72, y + Math.sin(a) * R * 0.72], [x + Math.cos(a) * R * 0.9, y + Math.sin(a) * R * 0.9], 4);
      }
      let geri = tur === "son" ? -1 : 1;
      for (const [hiz, boy, kal] of [[7 * geri, 0.72, 4], [1.3 * geri, 0.48, 7]]) {
        Ciz.line(s, BEYAZ, [x, y], [x + Math.cos(t * hiz) * R * boy, y + Math.sin(t * hiz) * R * boy], kal);
      }
      for (k = 0; k < 6; k++) {
        a = k * 1.05 + 0.4;
        Ciz.lines(s, c, false, [[x, y], [x + Math.cos(a) * R * 0.5, y + Math.sin(a + 0.2) * R * 0.5], [x + Math.cos(a + 0.1) * R * g, y + Math.sin(a) * R * g]], 2);
      }
    } else if (tur === "girdap") {
      isik(x, y, R * 1.3, koyu(c, 0.3), s);
      for (let kol = 0; kol < 4; kol++) {
        for (let i = 0; i < 18; i++) {
          u = i / 18;
          a = kol * TAU / 4 + u * 4.2 + t * 3.5;
          Ciz.circle(s, karistir(BEYAZ, mod(kol, 2) ? [255, 100, 220] : c, u), [x + Math.cos(a) * u * R, y + Math.sin(a) * u * R * 0.62], 7 * (1 - u) + 2);
        }
      }
      isik(x, y, 46, [255, 240, 200], s);
    } else if (tur === "kafes") {
      isik(x, y, R * 1.25, koyu(c, 0.45), s);
      for (k = 0; k < 8; k++) {
        a = k * TAU / 8 + t;
        let b = (k + 1) * TAU / 8 + t;
        let p = [x + Math.cos(a) * R, y + Math.sin(a) * R], q = [x + Math.cos(b) * R, y + Math.sin(b) * R];
        yildirim(p, q, c, 5, s, 9);
        Ciz.circle(s, BEYAZ, p, 7);
        if (mod(Math.trunc(t * 14) + k, 4) === 0) {
          yildirim(p, [x + rast.uniform(-30, 30), y + rast.uniform(-30, 30)], c, 3, s, 14);
        }
      }
    } else {
      isik(x, y, R * 1.35, koyu(c, 0.4), s);
      for ([r, k] of [[R, 3], [R * 0.72, 2]]) {
        Ciz.circle(s, c, [x, y], r, k + 1);
      }
      for (const yon of [1, -1]) {
        pts = aralik(3).map(i => [x + Math.cos(i * TAU / 3 + t * yon * 1.6) * R * 0.72, y + Math.sin(i * TAU / 3 + t * yon * 1.6) * R * 0.72]);
        Ciz.polygon(s, acik(c, 0.3), pts, 3);
      }
      pts = [];
      for (let i = 0; i < 41; i++) {
        u = i / 40 * TAU;
        k = R * 0.42 / (1 + Math.sin(u) ** 2);
        pts.push([x + Math.cos(u) * k, y + Math.sin(u) * Math.cos(u) * k]);
      }
      Ciz.lines(s, BEYAZ, true, pts, 5);
    }
  }
}
sinif_verisi(Alan, {
  AYAR: {bulut: [95, 3.2], delik: [120, 2.6], saat: [135, 2.6], girdap: [140, 3.0], kafes: [105, 2.6], muhur: [125, 2.8], yokluk: [160, 3.0], son: [200, 3.2]},
});

// ---------- imlece inen darbeler ----------
class Vurus extends Yet {

  kur(d) {
    this.x = d.mx; this.y = d.my;
    this.olay = 0; this.sey = [];
  }

  adim(d, dt) {
    let f = ozellik(this, "a_" + this.tur);
    f(d, dt);
  }

  bum(d, x, y, r, miktar, n = 40, salla = 0.2, ses = true) {
    this.alan(d, x, y, r, miktar);
    d.patla(x, y, this.c, n, 420, 8);
    d.halka(x, y, this.c, r * 1.2, 0.4, 12);
    d.salla = Math.max(d.salla, salla);
    if (ses) {
      efekt_sesi("patla", d.ses);
    }
  }

  a_yildirim(d, dt) {
    if (this.olay < 3 && this.t >= 0.08 + this.olay * 0.22) {
      this.olay += 1;
      this.sey.push([d.mx, d.my, this.t]);
      this.bum(d, d.mx, d.my, 62, this.hasar / 2.5, 18, 0.15, false);
      efekt_sesi("vur", d.ses);
    }
    this.bitti = this.t > 1;
  }

  a_meteor(d, dt) {
    while (this.olay < 11 && this.t >= this.olay * 0.08) {
      this.sey.push([d.mx + rast.uniform(-75, 75) * (mod(this.olay, 3) > 0), d.my + rast.uniform(-50, 50) * (mod(this.olay, 3) > 0), 0]);
      this.olay += 1;
    }
    for (const m of this.sey) {
      if (m[2] < 0.45 && 0.45 <= m[2] + dt) {
        this.bum(d, m[0], m[1], 55, this.hasar / 5, 16, 0.15, false);
        efekt_sesi("vur", d.ses);
      }
      m[2] += dt;
    }
    this.bitti = this.t > 1.5;
  }

  a_halka(d, dt) {
    let r = 240 * Math.min(1, this.t / 0.6);
    this.alan(d, this.x, this.y, r, this.hasar);
    d.mermi_sil(((m) => uzunluk(m.x - this.x, m.y - this.y) < r));
    this.bitti = this.t > 0.9;
  }

  _nova(d, dt, R, bekle) {
    if (this.t < bekle) {
      [this.x, this.y] = _yaklas(this.x, this.y, d.mx, d.my, 300 * dt);
      let a = rast.uniform(0, TAU), u = rast.uniform(90, R);
      d.parca(this.x + Math.cos(a) * u, this.y + Math.sin(a) * u, -Math.cos(a) * u * 3, -Math.sin(a) * u * 3, 0.3, this.c, 6);
    } else if (!this.olay) {
      this.olay = 1;
      this.bum(d, this.x, this.y, R, this.hasar, 110, 0.6);
      d.halka(this.x, this.y, BEYAZ, R * 1.6, 0.6, 9);
    }
    this.bitti = this.t > bekle + 0.6;
  }

  a_nova(d, dt) {
    this._nova(d, dt, 160, 0.7);
  }

  a_buyuk(d, dt) {
    this._nova(d, dt, 240, 0.85);
  }

  a_supernova(d, dt) {
    this._nova(d, dt, 220, 0.8);
  }

  a_kristal(d, dt) {
    if (!this.olay && this.t >= 0.3) {
      this.olay = 1;
      this.bum(d, this.x, this.y, 125, this.hasar, 50, 0.3);
      d.kalkan_iste = 2.0;
      d.mermi_sil(((m) => uzunluk(m.x - this.x, m.y - this.y) < 180));
    }
    this.bitti = this.t > 0.9;
  }

  a_civi(d, dt) {
    if (this.t < 0.55) {
      [this.x, this.y] = _yaklas(this.x, this.y, d.mx, d.my, 500 * dt);
    } else if (!this.olay) {
      this.olay = 1;
      this.bum(d, this.x, this.y, 85, this.hasar, 60, 0.35);
    }
    this.bitti = this.t > 1.1;
  }

  a_kanay(d, dt) {
    if (this.t < 0.85) {
      [this.x, this.y] = _yaklas(this.x, this.y, d.mx, d.my, 280 * dt);
    } else if (!this.olay) {
      this.olay = 1;
      this.bum(d, this.x, this.y, 170, this.hasar, 100, 0.55);
    }
    this.bitti = this.t > 1.4;
  }

  a_ruh(d, dt) {
    if (!this.olay && this.t >= 0.25) {
      this.olay = 1;
      this.bum(d, this.x, this.y, 165, this.hasar, 45, 0.3);
    }
    this.bitti = this.t > 1.4;
  }

  a_volkan(d, dt) {
    if (this.t < 0.35) {
      this.x = d.mx;
    } else {
      if (this.aralikla(0.2) && this.t < 1.4) {
        for (const b of d.dusmanlar) {
          if (Math.abs(b.x - this.x) < 80 + b.hw) {
            this.ver(d, b, this.hasar / 3);
          }
        }
        efekt_sesi("vur", d.ses);
      }
      if (this.t < 1.4) {
        for (let _i = 0; _i < 3; _i++) {
          d.parca(this.x + rast.uniform(-25, 25), d.zemin, rast.uniform(-220, 220), rast.uniform(-720, -300), 1.1, rast.choice([[255, 80, 20], [255, 170, 30], [90, 50, 40]]), rast.uniform(6, 13), 700);
        }
        d.salla = Math.max(d.salla, 0.15);
      }
    }
    this.bitti = this.t > 1.7;
  }

  ciz(s, d) {
    let a, ca, dx, dy, p, px, py, r, sa, u;
    let x = this.x, y = this.y, t = this.t, c = this.c, tur = this.tur;
    if (tur === "yildirim") {
      for (const [mx, my, bas] of this.sey) {
        if (t - bas < 0.28) {
          yildirim([mx + rast.uniform(-40, 40), 0], [mx, my], c, 11, s, 24);
          isik(mx, my, 90, c, s);
        }
      }
      if (t < 0.6) {
        Ciz.circle(s, c, [d.mx, d.my], 30 + 6 * Math.sin(t * 30), 2);
      }
    } else if (tur === "meteor") {
      for (const [mx, my, yas] of this.sey) {
        if (yas < 0.45) {
          p = yas / 0.45;
          px = mx + 220 * (1 - p); py = my - 520 * (1 - p);
          Ciz.line(s, [255, 150, 40], [px + 44, py - 104], [px, py], 9);
          isik(px, py, 40, c, s);
          Ciz.circle(s, [110, 60, 45], [px, py], 14);
          Ciz.circle(s, [255, 130, 30], [px - 3, py + 3], 8);
          Ciz.circle(s, c, [mx, my], 26 * (1 - p) + 8, 2);
        } else if (yas < 0.65) {
          isik(mx, my, 90 * (1 - (yas - 0.45) * 4), c, s);
        }
      }
    } else if (tur === "halka") {
      r = 240 * Math.min(1, t / 0.6);
      let sol = Math.max(0, 1 - Math.max(0, t - 0.6) / 0.3);
      for (let k = 0; k < 3; k++) {
        Ciz.circle(s, karistir(c, BEYAZ, k * 0.3), [x, y], Math.max(2, r - k * 16), Math.max(1, Math.trunc((14 - k * 3) * sol)));
      }
      for (let k = 0; k < 14; k++) {
        a = k * TAU / 14 + t * 5;
        isik(x + Math.cos(a) * r, y + Math.sin(a) * r, 26 * sol + 4, c, s);
      }
    } else if (["nova", "buyuk", "supernova"].includes(tur)) {
      let bekle = {nova: 0.7, buyuk: 0.85, supernova: 0.8}[tur];
      if (t < bekle) {
        p = t / bekle;
        isik(x, y, 30 + 90 * p, c, s);
        Ciz.circle(s, acik(c, 0.5), [x, y], 8 + 30 * p);
        Ciz.circle(s, c, [x, y], 200 * (1 - p) + 30, 3);
        if (tur !== "nova") {
          for (let k = 0; k < 8; k++) {
            a = k * TAU / 8 + t * 3;
            Ciz.line(s, c, [x + Math.cos(a) * 60, y + Math.sin(a) * 60], [x + Math.cos(a) * 130 * (1 - p * 0.5), y + Math.sin(a) * 130 * (1 - p * 0.5)], 4);
          }
        }
      } else {
        p = Math.min(1, (t - bekle) / 0.6);
        let R = {nova: 160, buyuk: 240, supernova: 220}[tur];
        isik(x, y, R * 1.7 * (1 - p), c, s);
        Ciz.circle(s, karistir(BEYAZ, c, p), [x, y], Math.max(1, R * 0.7 * (1 - p)));
        Ciz.polygon(s, c, yildiz_noktalari(x, y, R * (0.6 + p * 0.7), tur === "supernova" ? 12 : 8, 0.3, t * 2), Math.max(1, Math.trunc(12 * (1 - p))));
      }
    } else if (tur === "kristal") {
      if (t < 0.3) {
        for (let k = 0; k < 8; k++) {
          a = k * TAU / 8 + t * 8;
          u = 150 * (1 - t / 0.3) + 20;
          px = x + Math.cos(a) * u; py = y + Math.sin(a) * u;
          Ciz.polygon(s, c, [[px, py - 16], [px + 8, py], [px, py + 16], [px - 8, py]]);
        }
      } else {
        p = Math.min(1, (t - 0.3) / 0.6);
        for (let k = 0; k < 12; k++) {
          a = k * TAU / 12;
          u = 40 + p * 160;
          let n = 34 * (1 - p);
          ca = Math.cos(a); sa = Math.sin(a);
          Ciz.polygon(s, acik(c, 0.3), [[x + ca * (u + n), y + sa * (u + n)], [x + ca * u - sa * n * 0.4, y + sa * u + ca * n * 0.4], [x + ca * (u - n), y + sa * (u - n)], [x + ca * u + sa * n * 0.4, y + sa * u - ca * n * 0.4]]);
        }
        Ciz.polygon(s, c, yildiz_noktalari(x, y, 120, 3, 0.5, -Math.PI / 2), Math.max(1, Math.trunc(8 * (1 - p))));
        isik(x, y, 150 * (1 - p), c, s);
      }
    } else if (tur === "civi") {
      if (t < 0.55) {
        p = (t / 0.55) ** 2;
        for (let k = 0; k < 16; k++) {
          a = k * TAU / 16;
          u = 300 * (1 - p) + 12;
          ca = Math.cos(a); sa = Math.sin(a);
          Ciz.polygon(s, c, [[x + ca * u, y + sa * u], [x + ca * (u + 55) - sa * 7, y + sa * (u + 55) + ca * 7], [x + ca * (u + 55) + sa * 7, y + sa * (u + 55) - ca * 7]]);
        }
        Ciz.circle(s, c, [x, y], 36, 2);
      } else {
        isik(x, y, 180 * Math.max(0, 1 - (t - 0.55) * 2), c, s);
      }
    } else if (tur === "kanay") {
      if (t < 0.85) {
        p = (t / 0.85) ** 3;
        py = -90 + (y + 90) * p;
        isik(x, py, 150, c, s);
        Ciz.circle(s, c, [x, py], 62);
        for ([dx, dy, r] of [[-20, -12, 14], [18, 10, 19], [8, -30, 8], [-24, 24, 9]]) {
          Ciz.circle(s, koyu(c, 0.35), [x + dx, py + dy], r);
        }
        Ciz.circle(s, c, [x, y], 80, 2);
      } else {
        isik(x, y, 280 * Math.max(0, 1 - (t - 0.85) * 1.8), c, s);
      }
    } else if (tur === "ruh") {
      if (t >= 0.25) {
        p = (t - 0.25) / 1.15;
        for (let k = 0; k < 14; k++) {
          a = k * TAU / 14 + p * 4;
          u = 20 + 190 * p;
          px = x + Math.cos(a) * u; py = y + Math.sin(a) * u - p * 40;
          isik(px, py, 30 * (1 - p) + 6, c, s);
          r = 11 * (1 - p) + 3;
          Ciz.circle(s, acik(c, 0.5), [px, py], r);
          Ciz.line(s, c, [px, py], [px - Math.cos(a + 0.5) * 30, py - Math.sin(a + 0.5) * 30], Math.trunc(r));
          for (dx of [-3.5, 3.5]) {
            Ciz.circle(s, SIYAH, [px + dx, py - 2], 2);
          }
        }
      } else {
        isik(x, y, 40 + t * 300, c, s);
      }
    } else if (tur === "volkan") {
      let z = d.zemin;
      Ciz.polygon(s, [75, 42, 34], [[x - 110, z + 6], [x - 34, z - 66], [x + 34, z - 66], [x + 110, z + 6]]);
      Ciz.polygon(s, [255, 120, 20], [[x - 34, z - 66], [x + 34, z - 66], [x + 14, z - 34], [x - 6, z - 46], [x - 18, z - 26]]);
      if (0.35 < t && t < 1.45) {
        for (const [k, [w, rk]] of sirali([[100, [200, 45, 10]], [64, [255, 130, 20]], [30, [255, 230, 120]]])) {
          let pts = [[x - w / 2, z - 60], ...aralik(1, 8).map(i => [x + (mod(i, 2) * 2 - 1) * 0 - w / 2 * (1 + 0.25 * Math.sin(t * 25 + i + k)), z - 60 - i * 62])];
          pts.push(...aralik(7, 0, -1).map(i => [x + w / 2 * (1 + 0.25 * Math.sin(t * 22 + i * 2 + k)), z - 60 - i * 62]), [x + w / 2, z - 60]);
          Ciz.polygon(s, rk, pts);
        }
        isik(x, z - 200, 200, koyu(c, 0.3), s);
      } else {
        Ciz.circle(s, c, [x, d.my], 26, 2);
      }
    }
  }
}

// ---------- ışın ----------
class Isin extends Yet {

  kur(d) {
    this.sure = this.tur === "omega" ? 2.4 : 1.9;
    this.a = _aci(d, d.kx, d.ky);
  }

  uc(d) {
    let x = d.kx + 30, y = d.ky - 6;
    return [x, y, x + Math.cos(this.a) * 1300, y + Math.sin(this.a) * 1300];
  }

  genislik() {
    return (this.tur === "omega" ? 105 : 58) * Math.min(1, Math.max(0, this.t - 0.25) * 6, (this.sure - this.t) * 5);
  }

  adim(d, dt) {
    let fark = mod(_aci(d, d.kx, d.ky) - this.a + Math.PI, TAU) - Math.PI;
    this.a += sinirla(fark, -2.6 * dt, 2.6 * dt);
    if (this.t > 0.25 && this.aralikla(0.1)) {
      let [x, y, ux, uy] = this.uc(d);
      let w = Math.max(20, this.genislik());
      for (const b of d.dusmanlar) {
        if (isin_degdi(b, x, y, ux, uy, w / 2)) {
          this.ver(d, b, this.hasar / (this.sure / 0.1 * 0.4));
          d.patla(b.x, b.y, this.c, 4, 260, 6);
        }
      }
      d.mermi_sil(((m) => _dogru_uzaklik(m.x, m.y, x, y, ux, uy) < w / 2));
    }
    if (this.t > 0.25) {
      d.salla = Math.max(d.salla, 0.1);
    }
    this.bitti = this.t > this.sure;
  }

  ciz(s, d) {
    let [x, y, ux, uy] = this.uc(d);
    let c = this.c;
    if (this.tur === "omega") {
      let k = new Renk();
      k.hsva = [mod(this.t * 320, 360), 75, 100, 100];
      c = [k.r, k.g, k.b];
    }
    if (this.t < 0.25) {
      Ciz.line(s, c, [x, y], [ux, uy], 2);
      isik(x, y, 40 + this.t * 260, c, s);
      return;
    }
    let w = this.genislik();
    for (const [oran, rk] of [[1.35, koyu(c, 0.55)], [1, c], [0.62, acik(c, 0.5)], [0.3, BEYAZ]]) {
      let g = Math.max(1, Math.trunc(w * oran * (1 + 0.1 * Math.sin(this.t * 40))));
      Ciz.line(s, rk, [x, y], [ux, uy], g);
    }
    for (let i = 0; i < 9; i++) {
      let u = mod(this.t * 2.2 + i / 9, 1);
      let px = x + (ux - x) * u * 0.7, py = y + (uy - y) * u * 0.7;
      Ciz.circle(s, acik(c, 0.4), [px, py], w * 0.75, 3);
    }
    isik(x, y, w * 1.5, c, s);
  }
}

// ---------- nefes ----------
class Koni extends Yet {

  kur(d) {
    this.sure = 2.1;
    [this.menzil, this.yay] = this.tur === "yaratici" ? [800, 0.42] : [500, 0.3];
    this.a = _aci(d, d.kx, d.ky);
  }

  adim(d, dt) {
    let rk;
    this.a = _aci(d, d.kx, d.ky);
    let x = d.kx + 26, y = d.ky - 14;
    for (let _i = 0, _in = this.tur === "yaratici" ? 7 : 5; _i < _in; _i++) {
      let a = this.a + rast.uniform(-this.yay, this.yay) * 0.85;
      let h = rast.uniform(this.menzil * 1.2, this.menzil * 2);
      if (this.tur === "yaratici") {
        let k = new Renk();
        k.hsva = [Math.random() < 0.7 ? rast.uniform(20, 60) : rast.uniform(170, 290), 70, 100, 100];
        rk = [k.r, k.g, k.b];
      } else {
        rk = rast.choice([[255, 60, 10], [255, 140, 30], [255, 220, 80]]);
      }
      d.parca(x, y, Math.cos(a) * h, Math.sin(a) * h, rast.uniform(0.3, 0.5), rk, rast.uniform(10, 24));
    }
    if (this.aralikla(0.12)) {
      for (const b of d.dusmanlar) {
        let dx = b.x - x, dy = b.y - y;
        let fark = mod(Math.atan2(dy, dx) - this.a + Math.PI, TAU) - Math.PI;
        let u = uzunluk(dx, dy);
        if (u < this.menzil + b.r && Math.abs(fark) < this.yay + Math.atan2(b.r, Math.max(1, u))) {
          this.ver(d, b, this.hasar / (this.sure / 0.12 * 0.55));
        }
      }
      d.mermi_sil(((m) => uzunluk(m.x - x, m.y - y) < 170 && Math.abs(mod(Math.atan2(m.y - y, m.x - x) - this.a + Math.PI, TAU) - Math.PI) < this.yay));
    }
    if (this.ulti) {
      d.salla = Math.max(d.salla, 0.08);
    }
    this.bitti = this.t > this.sure;
  }

  ciz(s, d) {
    let x = d.kx + 26, y = d.ky - 14;
    for (let k = 1; k < 6; k++) {
      let u = this.menzil * k / 7;
      isik(x + Math.cos(this.a) * u, y + Math.sin(this.a) * u, 25 + u * this.yay * 0.8, koyu(this.c, 0.35), s);
    }
    isik(x, y, 50, [255, 230, 150], s);
  }
}

// ---------- yol boyunca ilerleyenler ----------
class Dalga extends Yet {

  kur(d) {
    this.olay = 0; this.sey = [];
    this.x = d.mx; this.y = d.my;
    this.a = _aci(d, d.kx, d.ky);
  }

  adim(d, dt) {
    ozellik(this, "a_" + this.tur)(d, dt);
  }

  a_deprem(d, dt) {
    while (this.olay < 14 && this.t >= this.olay * 0.055) {
      let a = _aci(d, d.kx, d.ky);
      let u = 70 + this.olay * 58;
      let px = d.kx + Math.cos(a) * u, py = d.ky + Math.sin(a) * u;
      this.sey.push([px, py, this.t, rast.uniform(0.8, 1.25)]);
      this.olay += 1;
      this.alan(d, px, py, 42, this.hasar / 2);
      d.patla(px, py + 34, this.c, 10, 240, 8, 500);
      d.mermi_sil(((m) => uzunluk(m.x - px, m.y - py) < 50));
    }
    d.salla = Math.max(d.salla, this.t < 0.9 ? 0.2 : 0);
    this.bitti = this.t > 1.5;
  }

  kirbac_noktalari(d) {
    let x = d.kx + 28, y = d.ky - 6;
    let dx = this.x - x, dy = this.y - y;
    let u = uzunluk(dx, dy) || 1;
    let nx = -dy / u, ny = dx / u;
    let pts = [];
    for (let i = 0; i < 25; i++) {
      let p = i / 24;
      let w = Math.sin(p * 9 - this.t * 22) * 50 * Math.sin(p * Math.PI);
      pts.push([x + dx * p * 1.08 + nx * w, y + dy * p * 1.08 + ny * w]);
    }
    return pts;
  }

  a_kirbac(d, dt) {
    [this.x, this.y] = _yaklas(this.x, this.y, d.mx, d.my, 900 * dt);
    if (this.aralikla(0.14)) {
      let pts = this.kirbac_noktalari(d);
      for (const b of d.dusmanlar) {
        if (pts.some(([px, py]) => uzak(b, px, py) < 16)) {
          this.ver(d, b, this.hasar / 4);
          d.patla(b.x, b.y, this.c, 8, 260, 6);
          efekt_sesi("vur", d.ses);
        }
      }
      d.mermi_sil(((m) => pts.some(([px, py]) => uzunluk(m.x - px, m.y - py) < 24)));
    }
    this.bitti = this.t > 1.5;
  }

  _zincir(d, dt, menzil, sure) {
    if (this.t < 0.2) {
      this.x = d.mx; this.y = d.my;
    }
    let hedef = sirala(d.dusmanlar.filter(b => uzak(b, this.x, this.y) < menzil), (b) => uzunluk(b.x - this.x, b.y - this.y));
    this.sey = [[d.kx + 25, d.ky - 6], [this.x, this.y], ...hedef.map(b => [b.x, b.y])];
    if (this.t >= 0.2 && !this.olay) {
      this.olay = 1;
      for (const b of hedef) {
        this.ver(d, b, this.hasar);
        d.patla(b.x, b.y, this.c, 35, 380, 8);
        d.halka(b.x, b.y, this.c, 90);
      }
      d.salla = Math.max(d.salla, 0.25);
      efekt_sesi("patla", d.ses);
    }
    if (this.tur === "kader" && this.t >= 0.2) {
      for (const b of hedef) {
        b.sersem = Math.max(al(b, "sersem", 0), 0.2);
      }
    }
    this.bitti = this.t > sure;
  }

  a_zincir(d, dt) {
    this._zincir(d, dt, 340, 0.9);
  }

  a_kader(d, dt) {
    this._zincir(d, dt, 500, 1.8);
  }

  cizgi_uc(d) {
    let x = d.kx + 25, y = d.ky - 6;
    return [x - Math.cos(this.a) * 60, y - Math.sin(this.a) * 60, x + Math.cos(this.a) * 1300, y + Math.sin(this.a) * 1300];
  }

  a_kesik(d, dt) {
    if (this.t < 0.45) {
      this.a = _aci(d, d.kx + 25, d.ky - 6);
    } else if (!this.olay) {
      this.olay = 1;
      let [x, y, ux, uy] = this.cizgi_uc(d);
      for (const b of d.dusmanlar) {
        if (isin_degdi(b, x, y, ux, uy, 55)) {
          this.ver(d, b, this.hasar);
          d.patla(b.x, b.y, this.c, 60, 500, 9);
        }
      }
      d.mermi_sil(((m) => _dogru_uzaklik(m.x, m.y, x, y, ux, uy) < 90));
      for (let i = 0; i < 30; i++) {
        let u = i / 30 * 0.7;
        d.patla(x + (ux - x) * u, y + (uy - y) * u, this.c, 3, 200, 7, 0);
      }
      d.salla = Math.max(d.salla, 0.55);
      efekt_sesi("patla", d.ses);
    }
    this.bitti = this.t > 1.1;
  }

  ciz(s, d) {
    let g, k, x, y;
    let t = this.t, c = this.c;
    if (this.tur === "deprem") {
      for (const [px, py, bas, b] of this.sey) {
        let yas = t - bas;
        if (yas < 0.7) {
          let h = 95 * b * Math.min(1, yas * 9) * (yas < 0.45 ? 1 : Math.max(0, 1 - (yas - 0.45) * 4));
          let alt = py + 42;
          Ciz.polygon(s, koyu(c, 0.3), [[px - 26, alt], [px - 8, alt - h * 0.7], [px + 3, alt - h], [px + 26, alt]]);
          Ciz.polygon(s, c, [[px - 26, alt], [px - 8, alt - h * 0.7], [px + 3, alt - h], [px + 2, alt]]);
          Ciz.line(s, [255, 190, 80], [px - 28, alt], [px + 28, alt], 4);
        }
      }
    } else if (this.tur === "kirbac") {
      let pts = this.kirbac_noktalari(d);
      for ([k, g] of [[koyu(c, 0.45), 14], [c, 8], [BEYAZ, 3]]) {
        Ciz.lines(s, k, false, pts, g);
      }
      isik(...pts.at(-1), 55, c, s);
    } else if (["zincir", "kader"].includes(this.tur)) {
      if (this.sey.length > 1) {
        for (const [i, [a, b]] of sirali(esle(this.sey, this.sey.slice(1)))) {
          if (this.tur === "zincir") {
            yildirim(a, b, c, 6, s, 12);
          } else {
            let u = uzunluk(b[0] - a[0], b[1] - a[1]);
            let _kn = Math.trunc(u / 18) + 1;
            for (k = 0; k < _kn; k++) {
              let p = k / (u / 18 + 1);
              x = a[0] + (b[0] - a[0]) * p; y = a[1] + (b[1] - a[1]) * p;
              Ciz.ellipse(s, c, mod(k, 2) ? [x - 11, y - 7, 22, 14] : [x - 7, y - 11, 14, 22], 4);
            }
          }
          isik(...b, 40, c, s);
          Ciz.polygon(s, BEYAZ, yildiz_noktalari(b[0], b[1], 17, 5, 0.45, t * 6));
        }
      }
    } else {
      let ux, uy;
      [x, y, ux, uy] = this.cizgi_uc(d);
      if (t < 0.45) {
        Ciz.line(s, c, [x, y], [ux, uy], 2);
        Ciz.line(s, BEYAZ, [x, y], [x + (ux - x) * t / 0.45 * 0.7, y + (uy - y) * t / 0.45 * 0.7], 3);
      } else {
        g = Math.max(0, 1 - (t - 0.45) / 0.65);
        let nx = -Math.sin(this.a), ny = Math.cos(this.a);
        for (const [oran, rk] of [[1, koyu(c, 0.3)], [0.6, c], [0.25, BEYAZ]]) {
          let w = 75 * g * oran;
          let mx = (x + ux) / 2 * 0.8 + x * 0.2, my = (y + uy) / 2 * 0.8 + y * 0.2;
          Ciz.polygon(s, rk, [[x, y], [mx + nx * w, my + ny * w], [ux, uy], [mx - nx * w, my - ny * w]]);
        }
      }
    }
  }
}
const SINIF = {top: Top, ok: Ok, takip: Takip, alan: Alan, vurus: Vurus, isin: Isin, koni: Koni, dalga: Dalga};

function yetenek_at(dunya, j) {
  dunya.yetenekler.push(new (SINIF[YET[j][3]])(dunya, j));
}
// =====================================================================
//                 BOSS SALDIRILARI  (her bossun sırası farklı)
// =====================================================================
// her satır bir bossun saldırı sırası; hareket türü de bossa özel
const SIRALAR = [
  "nisan yelpaze yagmur",
  "yelpaze duvar nisan daire",
  "nisan sinus capraz bomba",
  "halka lazer tarama mizrak yagmur",
  "sarmal daire yelpaze bomba diken halka",
  "sinus halka yagmur",
  "duvar sekme sinus cifthalka",
  "bumerang takip nisan sekme",
  "tarama bomba sinus duvar halka",
  "ikizsarmal duvar bumerang sutun sinus yagmur",
  "yagmur diken nisan bomba",
  "duvar daire mayin yelpaze",
  "sekme capraz mayin mizrak",
  "diken duvar bomba dama yildiz",
  "dama diken kapan bomba duvar yagmur",
  "sinus makas bumerang",
  "tarama halka makas sinus",
  "capraz bumerang nisan takip yelpaze",
  "sarmal sekme tarama makas kapan",
  "ikizsarmal makas bumerang xlazer takip sarmal",
  "kapan yagmur yildiz",
  "yildiz duvar dama nisan",
  "mizrak sutun yelpaze yagmur kapan",
  "cifthalka mayin yildiz diken sutun",
  "yildiz kapan xlazer cifthalka dama yagmur",
  "lazer nisan sutun",
  "sutun sekme lazer capraz",
  "mizrak tarama xlazer nisan takip",
  "lazer halka daire sutun makas",
  "xlazer sutun tarama ikizsarmal lazer kapan",
  "bumerang sutun mizrak diken halka",
  "sutun xlazer yelpaze lazer yagmur cifthalka",
  "duvar tarama bomba sinus sekme ikizsarmal",
  "takip mayin kapan diken sarmal bomba",
  "mizrak capraz makas nisan daire duvar",
  "kapan mizrak bumerang dama yelpaze takip",
  "yildiz tarama mizrak sarmal lazer halka",
  "mizrak takip xlazer yagmur kapan halka",
  "mayin makas bumerang takip sekme yildiz",
  "dama takip duvar mayin cifthalka sutun",
  "lazer sarmal yildiz daire tarama bomba",
  "makas tarama sinus bumerang lazer capraz",
  "cifthalka ikizsarmal daire xlazer yildiz bomba",
  "diken mayin duvar takip ikizsarmal kapan",
  "sutun yildiz dama lazer sarmal mizrak xlazer",
  "ikizsarmal xlazer kapan dama mizrak cifthalka takip sutun",
];
const HAREKET = "takip salin takip sekiz isinlan".split(" ");
const MERMI_SEKLI = ["alev", "damla", "kaya", "hilal", "kristal", "simsek"];
const TANRI_MERMI = ["cekic", "simsek", "ok", "kurukafa", "mizrak", "mizrak", "gunes", "karga", "hancer", "kurukafa", "gunes", "kilic", "ok", "kurukafa", "kristal"];

function mermi_sekli(n) {
  let b = BOSLAR[n];
  if (b.tur === 5) {
    return eleman(TANRI_MERMI, n - 30);
  }
  if (b.tur === 6) {
    return "harf";
  }
  return MERMI_SEKLI[b.e];
}
// bossların listelerine serpiştirilen fizikli / yeni saldırılar
const YENI_YER = ["ziplama", "yersok", "firlat", "makineli", "pusu", "carkifelek", "bolunen", "yanates"];
const YENI_UCAN = ["dalis", "firlat", "makineli", "pusu", "bolunen", "carkifelek", "yanates", "yersok"];
const HAFIF = ["nisan", "yelpaze", "makineli", "firlat", "bolunen", "takip"];  // ana saldırıya eklenen ikinci dalga

/** Hava elementi, Volt, gök tanrıları ve Kayra uçar; diğerleri yerde dövüşür */
function ucan_mi(n) {
  let b = BOSLAR[n];
  if (b.tur === 5) {
    return ["Thor", "Zeus", "Apollon", "Odin", "Ra", "Susanoo", "Shiva", "Tengri"].includes(b.ad);
  }
  return b.tur === 6 || b.e === 3 || n === 29;
}

/** eski sıra + araya giren yeni saldırılar (her bossta farklı) */
function saldiri_sirasi(n) {
  let eski = SIRALAR[n].split(" "), r = new Rastgele(n * 31 + 7);
  let havuz = ucan_mi(n) ? YENI_UCAN : YENI_YER;
  let adet = n < 4 ? 2 : n < 15 ? 3 : n < 30 ? 4 : 5;
  let yeni = [havuz[0], ...r.sample(n < 4 ? havuz.slice(1, 4) : havuz.slice(1), adet - 1)];
  let sira = [];
  for (const [i, s] of sirali(eski)) {
    sira.push(s);
    if (i < yeni.length) {
      sira.push(yeni[i]);
    }
  }
  return [...sira, ...yeni.slice(eski.length)];
}

/** bir bossun saldırısını mermi ve tehlike listesine döker */
class Saldiri {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_(oyun_, b, sira_no) {
    this.o = oyun_; this.b = b;
    this.lvl = b.lvl;
    // aynı desen farklı bossta farklı sayı/hız/yayılımla gelir
    let r = new Rastgele(b.n * 97 + sira_no * 13 + 5);
    [this.k_say, this.k_hiz, this.k_yay] = [r.uniform(0.9, 1.25), r.uniform(0.92, 1.15), r.uniform(0.8, 1.25)];
    this.yon = r.choice([-1, 1]);
    this.tempo = ZORLUK[oyun_.zorluk][3] * (b.ofke ? 1.12 : 1);
    this.hiz = (395 + this.lvl * 14) * this.k_hiz * this.tempo;
    this.sekil = mermi_sekli(b.n);
    this.renk = b.renk;
    this.taraf = oyun_.x > b.x ? 1 : -1;  // oyuncu hangi yanda
    this.bx = b.x + this.taraf * b.boy * 0.2; this.by = b.y - b.boy * 0.04;
  }

  say(n) {
    return Math.max(2, Math.trunc(yuvarla(n * this.k_say)));
  }

  /** oyuncuya açı; ongor > 0 ise koşu yönünün önüne nişan alır */
  aci(x = null, y = null, ongor = 0.0) {
    x = x == null ? this.bx : x; y = y == null ? this.by : y;
    let hx = this.o.x + this.o.govde.vx * ongor * uzunluk(this.o.x - x, this.o.y - y) / this.hiz;
    return Math.atan2(this.o.y - y, sinirla(hx, 20, W - 20) - x);
  }

  m(x, y, a, hiz, r = 10, bekle = 0, tip = "", guc = 2, ek = {}) {
    let o = this.o;
    let h = Math.max(1, (guc + this.lvl * 0.3) * o.hasar_carpani);
    let m = {x: x, y: y, vx: Math.cos(a) * hiz, vy: Math.sin(a) * hiz, h: h, r: r, bekle: bekle, tip: tip, yas: 0, renk: this.renk, sekil: this.sekil, don: 0, sahip: bekle && !("sabit" in ek) ? this.b : null, dx: x - this.b.x, dy: y - this.b.y, ...ek};
    o.d.mermiler.push(m);
    return m;
  }

  t(bicim_, uyari, sure, guc = 4, ek = {}) {
    let o = this.o;
    let h = Math.max(1, (guc + this.lvl * 0.34) * o.hasar_carpani);
    o.tehlikeler.push({bicim: bicim_, uyari: uyari / this.tempo ** 0.5, sure: sure, h: h, renk: this.renk, t: 0, vurdu: false, ...ek});
  }

  // ---- desenler ----
  nisan() {
    for (let k = 0, _kn = this.say(5); k < _kn; k++) {
      this.m(this.bx, this.by, this.aci(undefined, undefined, mod(k, 2) ? 0.8 : 0), this.hiz * 1.35, 10, k * 0.12, "nisan", undefined, {ongor: mod(k, 2) ? 0.8 : 0});
    }
  }

  yelpaze() {
    let n = this.say(8) | 1, a = this.aci();
    for (let sira = 0, _siran = 1 + (this.lvl > 3); sira < _siran; sira++) {
      for (let k = 0, _kn = n - sira; k < _kn; k++) {
        this.m(this.bx, this.by, a + ((k + sira * 0.5) / (n - 1) - 0.5) * 1.3 * this.k_yay, this.hiz * 0.7, undefined, sira * 0.3, undefined, undefined, {iv: 1.3});
      }
    }
  }

  yagmur() {
    for (let k = 0, _kn = this.say(15); k < _kn; k++) {
      let x = mod(k, 3) === 0 ? this.o.x + rast.randint(-90, 90) : rast.randint(30, W - 30);
      this.m(x, -20, Math.PI / 2 + rast.uniform(-0.12, 0.12), this.hiz * 1.05, 13, 0.4 + k * 0.075, undefined, undefined, {uyari: true, sabit: true, iv: 0.5});
    }
  }

  halka() {
    let n = this.say(17 + Math.floor(this.lvl / 2));
    for (let d = 0, _dn = 1 + (this.lvl > 5); d < _dn; d++) {
      let bas = Math.random();
      for (let k = 0, _kn = n; k < _kn; k++) {
        this.m(this.bx, this.by, bas + k * TAU / n, this.hiz * 0.75, 11, d * 0.45);
      }
    }
  }

  cifthalka() {
    let n = this.say(15 + Math.floor(this.lvl / 3));
    for (let d = 0; d < 3; d++) {
      for (let k = 0, _kn = n; k < _kn; k++) {
        this.m(this.bx, this.by, (k + d * 0.5) * TAU / n, this.hiz * (0.62 + d * 0.12), 10, d * 0.38);
      }
    }
  }

  sarmal() {
    let n = this.say(34 + this.lvl);
    for (let k = 0, _kn = n; k < _kn; k++) {
      this.m(this.bx, this.by, this.yon * k * 0.37 * this.k_yay, this.hiz * 0.8, 9, k * 0.042);
    }
  }

  ikizsarmal() {
    let n = this.say(24 + this.lvl);
    for (let k = 0, _kn = n; k < _kn; k++) {
      for (const d of [0, Math.PI]) {
        this.m(this.bx, this.by, d + this.yon * k * 0.26, this.hiz * 0.74, 9, k * 0.062);
      }
    }
  }

  /** boydan boya mermi duvarı: boşluk ya yerde ya zıplama yüksekliğinde */
  duvar() {
    let yon = this.yon;
    for (let sira = 0, _siran = 1 + (this.lvl > 3) + (this.lvl > 7); sira < _siran; sira++) {
      let g = Math.random() < 0.5 ? 452 : 340;
      for (let y = 110, _yn = ZEMIN - 6; y < _yn; y += 32) {
        if (Math.abs(y - g) > (g === 452 ? 62 : 84)) {
          this.m(yon > 0 ? W + 10 : -10, y, yon > 0 ? Math.PI : 0, this.hiz * 0.78, 12, 0.25 + sira * 0.8, undefined, undefined, {sabit: true});
        }
      }
    }
  }

  sinus() {
    let a = this.aci();
    for (let k = 0, _kn = this.say(12); k < _kn; k++) {
      for (const faz of [0, Math.PI]) {
        this.m(this.bx, this.by, a, this.hiz * 0.95, 9, k * 0.085, "sinus", undefined, {faz: faz, gen: 66 * this.k_yay});
      }
    }
  }

  takip() {
    let n = this.say(4 + Math.floor(this.lvl / 3));
    for (let k = 0, _kn = n; k < _kn; k++) {
      let a = (this.taraf > 0 ? 0 : Math.PI) + (k - (n - 1) / 2) * 0.7;
      this.m(this.bx, this.by - 20, a, this.hiz * 0.62, 14, k * 0.16, "takip", 3);
    }
  }

  /** yürüyen yıldırım / fışkırma sütunları */
  sutun() {
    for (let i = 0, _in = this.say(4 + Math.floor(this.lvl / 3)); i < _in; i++) {
      this.t("dik", 0.62 + i * 0.2, 0.26, undefined, {x: null, sapma: i ? rast.choice([0, 0, -120, 120]) : 0, gecikme: i * 0.2, g: 58 * this.k_yay});
    }
  }

  /** alçak lazer: zıpla — yüksek lazer: yerde kal */
  lazer() {
    let sira = this.yon > 0 ? [444, 352, 444] : [352, 444, 352];
    for (let i = 0, _in = 1 + (this.lvl > 2) + (this.lvl > 6); i < _in; i++) {
      this.t("yatay", 0.7 + i * 0.62, 0.26, undefined, {y: sira[i], g: 40});
    }
  }

  /** yerden bossun önünden sana doğru fışkıran dikenler */
  diken() {
    let n = 11 + Math.floor(this.lvl / 3);
    for (let k = 0, _kn = n; k < _kn; k++) {
      let x = this.b.x + this.taraf * (60 + k * 62);
      if (0 < x && x < W) {
        this.t("diken", 0.38 + k * 0.06, 0.3, undefined, {x: x, g: 50, h_: 88 + 22 * Math.sin(k * 1.9)});
      }
    }
  }

  daire() {
    for (let k = 0, _kn = this.say(5); k < _kn; k++) {
      this.t("daire", 0.52 + k * 0.3, 0.24, undefined, {x: null, y: null, r: 70, gecikme: k * 0.3});
    }
  }

  dama() {
    let tek = rast.randrange(2);
    for (let tur = 0, _turn = 1 + (this.lvl > 4) + (this.lvl > 8); tur < _turn; tur++) {
      for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 4; j++) {
          if (mod(i + j + tur, 2) === tek) {
            this.t("daire", 0.85 + tur * 0.62, 0.22, undefined, {x: 52 + i * 112, y: 165 + j * 100, r: 48});
          }
        }
      }
    }
  }

  xlazer() {
    for (let tur = 0, _turn = 1 + (this.lvl > 6); tur < _turn; tur++) {
      for (const [i, a] of sirali([0.62 * this.k_yay, -0.62 * this.k_yay])) {
        this.t("cizgi", 0.68 + i * 0.18 + tur * 0.7, 0.26, undefined, {a: null, b: null, aci: a, gecikme: tur * 0.7, g: 34});
      }
    }
  }

  mizrak() {
    for (let k = 0, _kn = 2 + (this.lvl > 4) + (this.lvl > 8); k < _kn; k++) {
      this.m(this.bx, this.by, this.aci(), 1250, 16, 0.5 + k * 0.28, "nisan", 6, {uyari: true, sivri: true, ongor: mod(k, 2) ? 0.9 : 0});
    }
  }

  capraz() {
    for (let k = 0, _kn = this.say(7); k < _kn; k++) {
      for (const [x, y] of [[W - 20, 40], [20, 40]]) {
        this.m(x, y, this.aci(x, y, 0.5) + rast.uniform(-0.08, 0.08), this.hiz, 10, 0.2 + k * 0.17, undefined, undefined, {sabit: true});
      }
    }
  }

  /** çember kapanır; tek çıkış sağdan ya da soldan */
  kapan() {
    let n = this.say(16), ox = this.o.x, oy = this.o.y;
    let yan = ox < 260 ? 0 : ox > W - 260 ? Math.PI : rast.choice([0, Math.PI]);
    for (let k = 0, _kn = n; k < _kn; k++) {
      let a = k * TAU / n;
      let y = oy + Math.sin(a) * 220;
      if (Math.abs(mod(a - yan + Math.PI, TAU) - Math.PI) > 0.62 && y < ZEMIN - 12) {
        this.m(ox + Math.cos(a) * 220, y, a + Math.PI, this.hiz * 0.5, 10, 0.55, "", 2, {hayalet: true, omur: 1.3, sabit: true});
      }
    }
  }

  /** yerçekimiyle uçan, yerde yuvarlanan bombalar */
  bomba() {
    for (let k = 0, _kn = this.say(3 + Math.floor(this.lvl / 4)); k < _kn; k++) {
      this.lob(this.o.x + rast.randint(-130, 130), 19, k * 0.24, "patla", 4, {fitil: 1.15 + Math.random() * 0.3, parca: 8 + Math.floor(this.lvl / 2)});
    }
  }

  mayin() {
    for (let k = 0, _kn = this.say(6 + Math.floor(this.lvl / 3)); k < _kn; k++) {
      let x = sinirla(this.o.x + rast.randint(-330, 330), 40, W - 40), y = rast.choice([ZEMIN - 16, ZEMIN - 16, 370, 290]);
      if (Math.abs(x - this.o.x) < 85) {
        x += x < W / 2 ? 150 : -150;
      }
      this.m(x, y, 0, 0, 16, k * 0.07, "patla", 3, {fitil: 1.15, parca: 8, sabit: true});
    }
  }

  bumerang() {
    let n = this.say(7), a = this.aci();
    for (let k = 0, _kn = n; k < _kn; k++) {
      let aa = a + (k / (n - 1) - 0.5) * 1.5 * this.k_yay;
      let h = this.hiz * 1.6;
      this.m(this.bx, this.by, aa, h, 13, 0, "bumerang", 3, {ax: -Math.cos(aa) * h * 1.1, ay: -Math.sin(aa) * h * 1.1});
    }
  }

  sekme() {
    for (let k = 0, _kn = this.say(7); k < _kn; k++) {
      let a = (this.taraf > 0 ? 0 : Math.PI) + this.yon * (mod(k, 2) ? 1 : -1) * rast.uniform(0.3, 0.95);
      this.m(this.bx, this.by, a, this.hiz, 13, k * 0.14, "sek", 3);
    }
  }

  tarama() {
    let n = this.say(22), a = this.aci();
    for (let tur = 0, _turn = 1 + (this.lvl > 5); tur < _turn; tur++) {
      for (let k = 0, _kn = n; k < _kn; k++) {
        this.m(this.bx, this.by, a + this.yon * (-1) ** tur * (k / (n - 1) - 0.5) * 1.8, this.hiz * 1.1, 9, (k + tur * n) * 0.045);
      }
    }
  }

  yildiz() {
    let kol = 5 + mod(this.b.n, 3);
    let n = kol * 8;
    let bas = Math.random();
    for (let k = 0, _kn = n; k < _kn; k++) {
      let a = k * TAU / n;
      this.m(this.bx, this.by, bas + a, this.hiz * (0.5 + 0.45 * Math.abs(Math.cos(a * kol / 2))), 9);
    }
  }

  makas() {
    let n = this.say(9) | 1;
    for (const yon of [-1, 1]) {
      let x = this.bx, y = sinirla(this.b.y + yon * 170, 90, ZEMIN - 40);
      let a = this.aci(x, y);
      for (let k = 0, _kn = n; k < _kn; k++) {
        this.m(x, y, a + yon * (k / (n - 1) - 0.5) * 0.85, this.hiz, 10, k * 0.075, undefined, undefined, {sabit: true});
      }
    }
  }

  // ---- yeni desenler ----
  /** hedefe yerçekimi yayıyla atış */
  lob(hx, r, bekle, tip, guc, ek = {}) {
    let sure = rast.uniform(0.75, 1.05);
    let dy = ZEMIN - r - this.by;
    let m = this.m(this.bx, this.by, 0, 0, r, bekle, tip, guc, {...ek, yer: YERCEKIMI * 0.62});
    m.vx = (hx - this.bx) / sure; m.vy = dy / sure - YERCEKIMI * 0.31 * sure;
    return m;
  }

  firlat() {
    for (let k = 0, _kn = this.say(6 + Math.floor(this.lvl / 3)); k < _kn; k++) {
      this.lob(this.o.x + this.o.govde.vx * 0.5 + (k - 3) * 78 + rast.randint(-30, 30), 13, k * 0.1, "zipzip", 3, {sek: 2});
    }
  }

  /** nişanı seni kovalayan seri atış */
  makineli() {
    for (let k = 0, _kn = this.say(16 + this.lvl); k < _kn; k++) {
      this.m(this.bx, this.by, 0, this.hiz * 1.2, 8, 0.25 + k * 0.07, "nisan", 1, {ongor: 0.55 * Math.sin(k * 0.5), sapma: Math.sin(k * 0.8) * 0.1});
    }
  }

  /** etrafında belirip bekleyen, sonra üstüne atılan mermiler */
  pusu() {
    let n = this.say(7 + Math.floor(this.lvl / 3));
    for (let k = 0, _kn = n; k < _kn; k++) {
      let a = -Math.PI * (0.06 + 0.88 * k / (n - 1));
      this.m(this.o.x + Math.cos(a) * 270, sinirla(this.o.y + Math.sin(a) * 270, 60, ZEMIN - 40), a, 0, 12, 0.02 + k * 0.03, "pusu", 3, {an: 0.6 + k * 0.11, atak: this.hiz * 1.55, sabit: true});
    }
  }

  bolunen() {
    for (let k = 0, _kn = this.say(3 + Math.floor(this.lvl / 4)); k < _kn; k++) {
      this.m(this.bx, this.by, this.aci() + (k - 1.5) * 0.3, this.hiz * 0.85, 18, k * 0.16, "bol", 4, {an: 0.5, parca: 5 + Math.floor(this.lvl / 4)});
    }
  }

  /** bossun etrafında dönen ışın kolları: üstünden zıpla */
  carkifelek() {
    let kol = this.lvl < 6 ? 2 : 3;
    let bas = (this.taraf > 0 ? Math.PI : 0) + 0.9 * this.yon;
    for (let k = 0, _kn = kol; k < _kn; k++) {
      this.t("donen", 0.75, 2.3, undefined, {sahip: this.b, aci: bas + k * TAU / kol, hiz: this.yon * (1.05 + this.lvl * 0.035), g: 20, a: null, b: null});
    }
  }

  /** iki yandan, sırayla alçak ve yüksek seri atış */
  yanates() {
    for (let k = 0, _kn = this.say(8 + Math.floor(this.lvl / 2)); k < _kn; k++) {
      let sol = mod(k, 2);
      let y = mod(Math.floor(k / 2), 2) ? 466 : 396;
      this.m(sol ? -15 : W + 15, y, sol ? 0 : Math.PI, this.hiz * 1.15, 12, 0.45 + k * 0.2, "", 3, {sabit: true, serit: true});
    }
  }

  /** yerde iki yana koşan şok dalgaları */
  yersok() {
    this.sok(this.b.x, 2 + (this.lvl > 4), 0.32);
  }

  sok(x, n, bekle = 0.0) {
    for (let k = 0, _kn = n; k < _kn; k++) {
      for (const yon of [-1, 1]) {
        this.m(x, ZEMIN - 17, yon > 0 ? 0 : Math.PI, this.hiz * 0.98, 17, bekle + k * 0.46, "sok", 4, {sabit: true});
      }
    }
  }

  /** bossun kendisi üstüne atlar, inince yer sarsılır */
  ziplama() {
    this.b.plan = {tur: "zipla", t: 0.42};
  }

  /** uçan boss üstüne dalar */
  dalis() {
    this.b.plan = {tur: "dal", t: 0.5, x: this.o.x, y: this.o.y};
  }
}

function mermi_parcala(o, m, n, hiz, yeni, r = 9) {
  let a0 = Math.random();
  for (let i = 0, _in = n; i < _in; i++) {
    let a = a0 + i * TAU / n;
    yeni.push({...m, vx: Math.cos(a) * hiz, vy: Math.sin(a) * hiz, r: r, tip: "", yas: 0, h: m.h * 0.7, yer: 0, iv: 0});
  }
  o.d.halka(m.x, m.y, m.renk, 60);
}

/** mermi zemine çarptı: iz bırak, True ise mermi biter */
function mermi_yerde(o, m) {
  let tip = m.tip;
  m.y = Math.min(m.y, ZEMIN - m.r);
  if (["sinus", "takip", "bumerang", "sok", "pusu"].includes(tip)) {
    return false;
  }
  if (tip === "sek") {
    m.vy = -Math.abs(m.vy);
    return false;
  }
  if (tip === "patla") {
    m.vy = Math.abs(m.vy) > 90 ? -Math.abs(m.vy) * 0.35 : 0;
    m.vx *= 0.7;
    return false;
  }
  o.d.patla(m.x, ZEMIN - 4, m.renk, 5, 200, 5, 700, 0.4);
  if (tip === "zipzip" && m.sek > 0) {
    m.sek -= 1;
    m.vy = -Math.abs(m.vy) * 0.72;
    return false;
  }
  if (Math.random() < 0.2) {
    o.fizik.moloz(m.x, ZEMIN - 8, 1, karistir(YER[o.fon_e], m.renk, 0.4), 240, 7);
  }
  return true;
}

function mermi_guncelle(o, dt) {
  let n = Math.max(1, Math.ceil(dt / 0.018));  // hızlı mermiler arada kaçmasın
  for (let _i = 0, _in = n; _i < _in; _i++) {
    _mermi_adim(o, dt / n);
  }
}

function _mermi_adim(o, dt) {
  let a, c, h;
  let d = o.d;
  let yavas = 17 in o.buff ? 0 : 11 in o.buff ? 0.5 : 1;
  let yeni = [], kalan = [];
  let kasalar = o.fizik.cisimler.filter(c => c.can);
  let k = dt * yavas;
  for (const m of d.mermiler) {
    if (m.don > 0) {
      m.don -= dt;
      kalan.push(m);
      continue;
    }
    let tip = m.tip;
    if (m.bekle > 0) {
      m.bekle -= k;
      let b = m.sahip;
      if (dolu(b)) {  // namlu bossla birlikte gelir
        m.x = b.x + m.dx; m.y = b.y + m.dy;
        if (b.can <= 0) {
          continue;
        }
      }
      if (tip === "nisan" && (m.bekle > 0.12 || !al(m, "sivri"))) {  // son ana kadar nişan alır
        h = uzunluk(m.vx, m.vy);
        let u = uzunluk(o.x - m.x, o.y - m.y);
        a = Math.atan2(o.y - m.y, sinirla(o.x + o.govde.vx * m.ongor * u / h, 15, W - 15) - m.x) + al(m, "sapma", 0);
        m.vx = Math.cos(a) * h; m.vy = Math.sin(a) * h;
      }
      kalan.push(m);
      continue;
    }
    m.yas += k;
    if (tip === "takip" && m.yas < 2.2) {
      h = uzunluk(m.vx, m.vy) + 130 * k;
      a = Math.atan2(m.vy, m.vx);
      let fark = mod(Math.atan2(o.y - m.y, o.x - m.x) - a + Math.PI, TAU) - Math.PI;
      a += sinirla(fark, -2.5 * k, 2.5 * k);
      m.vx = Math.cos(a) * h; m.vy = Math.sin(a) * h;
    } else if (tip === "bumerang") {
      m.vx += m.ax * k;
      m.vy += m.ay * k;
    } else if (tip === "sek" && m.y < 90 && m.vy < 0) {
      m.vy = -m.vy;
    } else if (tip === "pusu" && m.yas >= m.an) {
      a = Math.atan2(o.y - m.y, o.x - m.x);
      Object.assign(m, {tip: "", vx: Math.cos(a) * m.atak, vy: Math.sin(a) * m.atak});
    } else if (tip === "bol" && m.yas >= m.an) {
      mermi_parcala(o, m, m.parca, uzunluk(m.vx, m.vy) * 1.05, yeni);
      continue;
    } else if (tip === "patla" && m.yas >= m.fitil) {
      mermi_parcala(o, m, m.parca, 380, yeni);
      o.fizik.patlama(m.x, m.y, 150, 420);
      continue;
    }
    if (al(m, "iv") && m.yas < 1) {
      m.vx *= 1 + m.iv * k;
      m.vy *= 1 + m.iv * k;
    }
    m.vy += al(m, "yer", 0) * k;
    m.x += m.vx * k;
    m.y += m.vy * k;
    if (tip === "sinus") {
      h = uzunluk(m.vx, m.vy) || 1;
      let kayma = Math.cos(m.yas * 8 + m.faz) * m.gen * 8 * k;
      m.x += -m.vy / h * kayma;
      m.y += m.vx / h * kayma;
    }
    if (m.y + m.r * 0.6 > ZEMIN && mermi_yerde(o, m)) {
      continue;
    }
    if (o.koru <= 0 && !o.dokunulmaz() && o.uzaklik(m.x, m.y) < m.r * 0.8) {
      o.hasar_al(m.h, m.vx);
      continue;
    }
    if (kasalar.some(c => uzunluk(c.x - m.x, c.y - m.y) < c.r + m.r * 0.6)) {
      c = en_kucuk(kasalar, (c) => uzunluk(c.x - m.x, c.y - m.y), undefined);
      o.kasa_vur(c, m);
      kasalar = kasalar.filter(c => c.can > 0);
      continue;
    }
    if (-160 < m.x && m.x < W + 160 && (-420 < m.y && m.y < H + 60) && m.yas < al(m, "omur", 7)) {
      kalan.push(m);
    }
  }
  dilim_ata(d.mermiler, 0, d.mermiler.length, dizi([...kalan, ...yeni]));
}

function tehlike_guncelle(o, dt) {
  for (const t of o.tehlikeler.slice()) {
    if (17 in o.buff) {
      break;
    }
    t.t += dt;
    let b = t.bicim;
    if (dolu(al(t, "sahip")) && t.sahip.can <= 0) {
      cikar(o.tehlikeler, t);
      continue;
    }
    if ("gecikme" in t && t.t < t.gecikme) {
      continue;
    }
    if (b === "daire" && t.x == null) {
      t.x = o.x; t.y = o.y;
    } else if (b === "dik" && t.x == null) {
      t.x = sinirla(o.x + t.sapma, 20, W - 20);
    } else if (b === "cizgi" && t.a == null) {
      let dx = Math.cos(t.aci) * 1100, dy = Math.sin(t.aci) * 1100;
      t.a = [o.x - dx, o.y - dy]; t.b = [o.x + dx, o.y + dy];
    }
    if (t.t >= t.uyari + t.sure) {
      cikar(o.tehlikeler, t);
      continue;
    }
    if (b === "donen") {
      let s = t.sahip;
      t.aci += t.hiz * dt * (t.t >= t.uyari ? 1 : 0.25);
      let x = s.x, y = Math.min(s.y, ZEMIN - 55);
      t.a = [x, y]; t.b = [x + Math.cos(t.aci) * 1250, y + Math.sin(t.aci) * 1250];
    }
    if (b !== "iz" && t.t >= t.uyari) {
      if (!al(t, "patladi")) {
        t.patladi = true;
        o.d.salla = Math.max(o.d.salla, 0.1);
        if (b === "diken") {
          o.fizik.moloz(t.x, ZEMIN - 10, 2, YER[o.fon_e], 380, 9);
          o.fizik.patlama(t.x, ZEMIN, 70, 500);
        } else if (b === "dik") {
          o.fizik.patlama(t.x, ZEMIN, 130, 520);
          o.d.patla(t.x, ZEMIN - 6, t.renk, 14, 360, 7, 800, 0.6);
        }
      }
      if (!t.vurdu && o.koru <= 0 && !o.dokunulmaz()) {
        let [cx, cy, hw, hh] = o.kutu();
        let icinde_ = b === "dik" ? Math.abs(cx - t.x) < t.g / 2 + hw - 3 : b === "yatay" ? Math.abs(cy - t.y) < t.g / 2 + hh - 5 : b === "diken" ? Math.abs(cx - t.x) < t.g / 2 + hw - 5 && cy + hh > ZEMIN - t.h_ + 8 : b === "daire" ? kutu_uzak(cx, cy, hw, hh, t.x, t.y) < t.r * 0.9 : kutu_cizgi(cx, cy, hw, hh, ...t.a, ...t.b, t.g / 2 - 3);
        if (icinde_) {
          t.vurdu = true;
          o.hasar_al(t.h, 0);
        }
      }
    }
  }
}

function tehlike_ciz(o, s) {
  let g, r, x;
  for (const t of o.tehlikeler) {
    let b = t.bicim, c = t.renk;
    if (al(t, "gecikme", 0) > t.t || al(t, "x", 0) == null || al(t, "a", 0) == null) {
      continue;
    }
    let aktif = t.t >= t.uyari;
    let p = Math.min(1, Math.max(0, (t.t - al(t, "gecikme", 0)) / Math.max(0.01, t.uyari - al(t, "gecikme", 0))));
    let son = aktif ? Math.max(0, 1 - (t.t - t.uyari) / t.sure) : 1;
    let uyari_rk = karistir([130, 40, 40], [255, 90, 70], p);
    if (b === "daire") {
      x = t.x;
      let y = t.y;
      r = t.r;
      if (aktif) {
        isik(x, y, r * 2, c, s);
        Ciz.circle(s, koyu(c, 0.2), [x, y], r);
        Ciz.circle(s, acik(c, 0.35), [x, y], r * (0.5 + 0.4 * son));
        Ciz.polygon(s, BEYAZ, yildiz_noktalari(x, y, r * 0.9 * son, 8, 0.4, t.t * 9));
      } else {
        Ciz.circle(s, uyari_rk, [x, y], r, 3);
        Ciz.circle(s, uyari_rk, [x, y], Math.max(2, r * p), 2);
      }
    } else if (b === "diken") {
      x = t.x; g = t.g;
      if (aktif) {
        let h = t.h_ * Math.min(1, (1 - son) * 7) * Math.min(1, son * 4);
        isik(x, ZEMIN - h * 0.4, 60, koyu(c, 0.3), s);
        for (const [dx, k] of [[-14, 0.62], [13, 0.72], [0, 1]]) {
          let u = h * k;
          Ciz.polygon(s, koyu(c, 0.5), [[x + dx - 12, ZEMIN + 3], [x + dx + 2, ZEMIN - u], [x + dx + 12, ZEMIN + 3]]);
          Ciz.polygon(s, acik(c, 0.25), [[x + dx - 12, ZEMIN + 3], [x + dx + 2, ZEMIN - u], [x + dx - 1, ZEMIN + 3]]);
        }
      } else {
        Ciz.ellipse(s, uyari_rk, [x - g / 2, ZEMIN - 5, g, 12], p > 0.6 ? 0 : 2);
        for (let k = 0; k < 3; k++) {
          Ciz.line(s, uyari_rk, [x - 14 + k * 14, ZEMIN], [x - 14 + k * 14, ZEMIN - 8 - 14 * p], 2);
        }
      }
    } else if (["dik", "yatay"].includes(b)) {
      g = t.g;
      r = b === "dik" ? new Rect(t.x - g / 2, 0, g, ZEMIN + 4) : new Rect(0, t.y - g / 2, W, g);
      if (aktif) {
        if (b === "dik") {
          isik_cizgi([t.x, -60], [t.x, ZEMIN], g * 1.3 * son, c, 1.1);
        } else {
          isik_cizgi([-60, t.y], [W + 60, t.y], g * 1.3 * son, c, 1.1);
        }
        for (const [oran, rk] of [[0.8, [...hdr(c, 1.1), 170]], [0.5, acik(c, 0.5)], [0.24, [330, 330, 330]]]) {
          let q = b === "dik" ? r.inflate(r.w * (oran * son - 1), 0) : r.inflate(0, r.h * (oran * son - 1));
          if (q.w > 0 && q.h > 0) {
            Ciz.rect(s, rk, q);
          }
        }
        if (b === "dik") {
          yildirim([t.x, 0], [t.x, ZEMIN], acik(c, 0.5), 9, s, 26);
          isik(t.x, ZEMIN - 8, 120 * son + 10, c, s);
        } else {
          for (let k = 0; k < 8; k++) {
            isik(mod(k * 140 + t.t * 2600, W), t.y, 60 * son + 8, c, s);
          }
        }
      } else {
        Ciz.rect(s, uyari_rk, r, 2);
        let ic = b === "dik" ? r.inflate(-r.w * (1 - p), 0) : r.inflate(0, -r.h * (1 - p));
        ic.w = Math.max(4, Math.floor(ic.w / 6) * 6); ic.h = Math.max(4, Math.floor(ic.h / 6) * 6);
        panel(ic, [255, 70, 60], 70, undefined, 0, undefined, s);
      }
    } else {
      g = Math.trunc(al(t, "g", 4));
      if (b === "iz") {
        Ciz.line(s, uyari_rk, t.a, t.b, 3 + Math.trunc(p * 5));
        Ciz.circle(s, uyari_rk, t.b, 44 - 18 * p, 3);
      } else if (aktif) {
        son = Math.min(1, son * 6);
        isik_cizgi(t.a, t.b, g * 2.6 * son, c, 1.1);
        for (const [oran, rk] of [[1, hdr(c, 1.2)], [0.45, [330, 330, 330]]]) {
          Ciz.line(s, rk, t.a, t.b, Math.max(1, g * oran * son));
        }
        if (b === "donen") {
          isik(...t.a, 70, c, s);
        }
      } else {
        Ciz.line(s, uyari_rk, t.a, t.b, 2 + Math.trunc(p * 4));
      }
    }
  }
}

function mermi_ciz(o, s) {
  let boy, f, i, k, pts, rk;
  let T = o.t;
  for (const m of o.d.mermiler) {
    let x = m.x, y = m.y, r = m.r, c = m.renk;
    if (m.bekle > 0) {
      if (al(m, "uyari")) {
        if (al(m, "sivri")) {
          let h = uzunluk(m.vx, m.vy) || 1;
          Ciz.line(s, [255, 90, 80], [x, y], [x + m.vx / h * 1100, y + m.vy / h * 1100], 2);
        } else if (m.bekle < 0.7) {
          Ciz.line(s, [130, 90, 100], [x, 90], [x, 500], 1);
          Ciz.polygon(s, [255, 110, 90], [[x - 9, 92], [x + 9, 92], [x, 108]]);
        }
      } else if (al(m, "serit")) {  // yandan gelen atışın şeridi
        f = m.vx > 0 ? 1 : -1;
        if (m.bekle < 0.5) {
          Ciz.polygon(s, [255, 110, 90], [[f > 0 ? 0 : W, y - 10], [f > 0 ? 18 : W - 18, y], [f > 0 ? 0 : W, y + 10]]);
          Ciz.line(s, [130, 70, 70], [0, y], [W, y], 1);
        }
      } else if (al(m, "hayalet")) {
        Ciz.circle(s, c, [x, y], r, 2);
      }
      continue;
    }
    if (m.tip === "sok") {  // yerde koşan şok dalgası
      f = m.vx > 0 ? 1 : -1;
      isik(x, y, 46, koyu(c, 0.25), s);
      for ([k, [boy, rk]] of sirali([[40, koyu(c, 0.35)], [32, c], [20, acik(c, 0.55)]])) {
        let dal = Math.sin(T * 30 + k * 2) * 4;
        Ciz.polygon(s, rk, [[x - f * 34, ZEMIN + 3], [x - f * 8, ZEMIN - boy * 0.55 + dal], [x + f * 4, ZEMIN - boy - dal], [x + f * 9, ZEMIN - boy * 0.4], [x + f * 19, ZEMIN + 3]]);
      }
      continue;
    }
    let hz = uzunluk(m.vx, m.vy);
    if (hz > 200 && !["patla"].includes(m.tip)) {  // kuyruk izi
      let u = Math.min(0.09, 58 / hz);
      isik_cizgi([x - m.vx * u, y - m.vy * u], [x, y], r * 1.5, c, 0.9, 1);
      isik_cizgi([x - m.vx * u * 0.5, y - m.vy * u * 0.5], [x, y], r * 0.8, hdr(acik(c, 0.5), 1.3), 0.9, 1);
    }
    let sk = m.sekil;
    let a = m.vx || m.vy ? Math.atan2(m.vy, m.vx) : T * 3;
    let ca = Math.cos(a), sa = Math.sin(a);
    const n = (px, py) => {
      return [x + (px * ca - py * sa) * r / 10, y + (px * sa + py * ca) * r / 10];
    };
    const don = (px, py, hiz = 7) => {
      let cc = Math.cos(T * hiz), ss = Math.sin(T * hiz);
      return [x + (px * cc - py * ss) * r / 10, y + (px * ss + py * cc) * r / 10];
    };
    isik(x, y, r * 3, hdr(c, 0.6), s);
    let uc = m.tip === "patla" ? "bomba" : {kilic: "hancer"}[sk] || sk;
    if (M.sahnede && uc in ESYALAR) {  // 3D mermi
      let doner = {kaya: 4, hilal: 10, cekic: 13, gunes: 4, diken: 5}[sk], p = m.tip === "patla" ? mod(Math.trunc(T * (6 + m.yas / m.fitil * 24)), 2) : 0;
      let tn = ["cekic", "kurukafa", "karga", "bomba"].includes(uc) ? [1, 1, 1] : acik(c, 0.22).map(v => v / 255);
      U3.esya_ciz(uc, x, y, r / 10 * 1.12, uc === "kurukafa" || uc === "bomba" ? 0 : doner ? T * doner : a, {ton: tn, egim: ["ok", "mizrak", "hancer", "kristal"].includes(uc) ? T * 6 : 0, donme: uc === "kurukafa" ? (m.vx > 0 ? 0.7 : -0.7) : 0, ek: [p * 0.7, p * 0.2, 0], kenar: c.map(v => v / 255)});
      continue;
    }
    if (m.tip === "patla") {
      let p = m.yas / m.fitil;
      Ciz.circle(s, c, [x, y], r);
      Ciz.circle(s, mod(Math.trunc(T * (6 + p * 24)), 2) ? BEYAZ : koyu(c, 0.5), [x, y], r * 0.6);
      Ciz.circle(s, acik(c, 0.5), [x, y], r + 4 + (1 - p) * 8, 2);
    } else if (sk === "alev") {
      Ciz.polygon(s, c, [n(11, 0), n(4, -10), n(-8, -7), n(-24, 0), n(-10, 3), n(-18, 9), n(4, 10)]);
      Ciz.circle(s, [255, 225, 110], n(1, 0), r * 0.48);
    } else if (sk === "damla") {
      Ciz.circle(s, c, [x, y], r);
      Ciz.polygon(s, c, [n(-4, -9), n(-21, 0), n(-4, 9)]);
      Ciz.circle(s, BEYAZ, n(3, -3), r * 0.3);
    } else if (sk === "kaya") {
      pts = [[-11, -5], [-3, -12], [10, -7], [12, 6], [1, 12], [-10, 8]].map(p => don(...p, 4));
      Ciz.polygon(s, c, pts);
      Ciz.polygon(s, koyu(c, 0.45), pts, 2);
      Ciz.circle(s, acik(c, 0.3), don(-3, -4, 4), r * 0.25);
    } else if (sk === "hilal") {
      pts = aralik(10).map(i => i * 0.45).map(u => don(Math.cos(u) * 13, Math.sin(u) * 13, 10));
      pts.push(...aralik(10).map(i => (9 - i) * 0.45).map(u => don(Math.cos(u) * 6 + 2, Math.sin(u) * 6, 10)));
      for (i = 0; i < 9; i++) {  // hilal: dış ve iç yay arasındaki şerit
        s.dort(...pts[i], ...pts[i + 1], ...pts[18 - i], ...pts[19 - i], 0, 0, 0, 0, 0, 0, 0, 0, ...hdr(c, 1.1), 1, 0, 0, 0, 0);
      }
    } else if (sk === "kristal") {
      Ciz.polygon(s, c, [n(16, 0), n(5, -9), n(-9, -7), n(-15, 0), n(-9, 7), n(5, 9)]);
      Ciz.polygon(s, BEYAZ, [n(11, 0), n(1, -4), n(-8, 0), n(1, 4)]);
    } else if (sk === "simsek") {
      Ciz.polygon(s, c, [n(17, -2), n(1, -10), n(3, -2), n(-18, 2), n(-1, 10), n(-3, 2)]);
      Ciz.circle(s, BEYAZ, [x, y], r * 0.28);
    } else if (sk === "cekic") {
      Ciz.line(s, [140, 95, 55], don(0, 0, 13), don(0, 15, 13), Math.max(3, Math.trunc(r * 0.4)));
      Ciz.polygon(s, [185, 195, 215], [don(-12, -11, 13), don(12, -11, 13), don(12, 2, 13), don(-12, 2, 13)]);
    } else if (["ok", "mizrak"].includes(sk)) {
      let g = sk === "mizrak" ? 26 : 18;
      Ciz.line(s, [200, 165, 100], n(-g, 0), n(6, 0), Math.max(2, Math.trunc(r * 0.3)));
      Ciz.polygon(s, acik(c, 0.35), [n(17, 0), n(4, -8), n(4, 8)]);
      Ciz.polygon(s, c, [n(-g - 4, -7), n(-g + 7, 0), n(-g - 4, 7)]);
    } else if (sk === "kurukafa") {
      Ciz.circle(s, [230, 225, 215], [x, y - r * 0.15], r);
      Ciz.rect(s, [230, 225, 215], [x - r * 0.55, y + r * 0.4, r * 1.1, r * 0.65]);
      for (const dx of [-0.4, 0.4]) {
        Ciz.circle(s, c, [x + dx * r, y - r * 0.2], r * 0.28);
      }
    } else if (sk === "gunes") {
      Ciz.polygon(s, c, yildiz_noktalari(x, y, r * 1.35, 9, 0.62, T * 4));
      Ciz.circle(s, [255, 240, 170], [x, y], r * 0.55);
    } else if (sk === "karga") {
      k = Math.sin(topla2(T * 16, x * 0.05)) * 7;
      Ciz.polygon(s, [35, 35, 55], [n(12, 0), n(-2, -4), n(-6, -16 - k), n(-9, -3), n(-16, 0), n(-9, 3), n(-6, 16 + k), n(-2, 4)]);
      Ciz.circle(s, [255, 80, 60], n(6, -1), 2);
    } else if (["hancer", "kilic"].includes(sk)) {
      Ciz.polygon(s, acik(c, 0.45), [n(18, 0), n(2, -5), n(-7, -4), n(-7, 4), n(2, 5)]);
      Ciz.line(s, c, n(-7, -8), n(-7, 8), 4);
      Ciz.line(s, [150, 110, 60], n(-7, 0), n(-16, 0), 4);
    } else {
      yaz("YAZGI"[mod(Math.floor(Math.trunc(Math.abs(x + y)) / 90), 5)], x, y, acik(c, 0.2), Math.trunc(r * 2.3), undefined, true, undefined, undefined, s);
      Ciz.circle(s, c, [x, y], r + 2, 1);
    }
  }
}
// =====================================================================
//                              ARENALAR
// =====================================================================
const YER = [[74, 50, 48], [70, 92, 104], [124, 90, 58], [92, 112, 74], [150, 184, 206], [78, 74, 98]];
const ORTAM = [[178, 150, 150], [150, 168, 190], [190, 172, 156], [182, 192, 192], [160, 176, 200], [142, 138, 178]];
const PLATFORM = [
  [[105, 378, 170], [725, 378, 170], [415, 292, 170]],
  [[95, 378, 170], [415, 378, 170], [735, 378, 170]],
  [[200, 378, 190], [610, 378, 190]],
  [[90, 378, 150], [325, 296, 150], [525, 296, 150], [760, 378, 150]],
  [[150, 378, 180], [670, 378, 180], [410, 290, 180]],
  [[95, 378, 160], [420, 378, 160], [745, 378, 160]],
];

function platformlar(e) {
  return PLATFORM[e].map(([x, y, g]) => new Rect(x, y, g, 24));
}

function arena(e, tur = 0) {
  return M.arena_resmi(e, tur >= 5 ? tur : 0);
}

/** kasa / moloz */
function cisim_ciz(s, c, e) {
  if (c.can) {
    let alt = Math.min(...[ZEMIN, ...cisim_ciz.plat.filter(p => p.left < c.x && c.x < p.right && c.y < p.top).map(p => p.top)]);
    let yuk = Math.max(0, alt - c.y - c.boy / 2);
    Ciz.golge(ekran, c.x, alt + 1, c.en * 0.7, 7, 0.6 * Math.max(0.2, 1 - yuk / 300));
    U3.esya_ciz(`kasa${e}${Math.max(1, Math.min(3, c.can))}`, c.x, c.y, c.en, c.a, {ky: c.boy, kz: c.en, donme: 0.32 + mod(kimlik(c), 5) * 0.09, golge: true, kenar: [0.5, 0.45, 0.35]});
    return;
  }
  U3.esya_ciz("moloz", c.x, c.y, c.en, c.a, {ky: c.boy, kz: (c.en + c.boy) / 2, z: mod(kimlik(c) * 37, 70) - 35, donme: c.a * 0.7, ton: c.renk.map(v => v / 235)});
}

/** elemente göre havada uçuşan parçacıklar */
function ortam_ciz(e, t, s, tur = 0) {
  let x, y;
  if (tur >= 10 && ARENA3[tur - 4].ic) {                    // kapalı salon: ışıkta süzülen toz
    for (let i = 0; i < 34; i++) isik(mod(i * 137.5 + Math.sin(t * 0.4 + i) * 40 + t * 6, W), 90 + mod(i * 83 + Math.sin(t * 0.3 + i * 2) * 30, 400), 2.2 + mod(i, 3), ARENA3[tur - 4].isik.map(v => v * (0.35 + 0.25 * Math.sin(t + i))));
    return;
  }
  let c = ELEMENT[e][1];
  for (let i = 0; i < 46; i++) {
    let x0 = mod(i * 137.5, W), hz = 20 + mod(i * 29, 60);
    if (e === 0) {
      x = mod(x0 + Math.sin(t * 2 + i) * 18, W); y = 560 - mod(t * hz * 1.6 + i * 71, 520);
      isik(x, y, 3.5 + mod(i, 3) * 1.6, [620, 170 + i * 3, 30]);
    } else if (e === 1) {
      x = mod(x0 + Math.sin(t + i) * 12, W); y = 560 - mod(t * hz + i * 71, 520);
      Ciz.circle(s, [120, 190, 255, 90], [x, y], 2 + mod(i, 4), 1);
    } else if (e === 2) {
      x = mod(x0 - t * hz, W); y = 120 + mod(i * 83, 390) + Math.sin(t + i) * 9;
      Ciz.golge(s, x, y, 3 + mod(i, 3), 2 + mod(i, 2), 0.7, [214, 176, 124]);
    } else if (e === 3) {
      x = mod(x0 - t * hz * 5, W + 120) - 60; y = 70 + mod(i * 83, 420) + Math.sin(t * 2 + i) * 14;
      isik_cizgi([x, y], [x + 30 + mod(i, 40), y - 2], 2 + mod(i, 2), [170, 220, 230], 0.5);
    } else if (e === 4) {
      x = mod(x0 + Math.sin(t * 1.5 + i) * 26, W); y = mod(t * hz + i * 71, 540);
      Ciz.golge(s, x, y, 2 + mod(i, 3) * 1.4, 2 + mod(i, 3) * 1.4, 0.9, [235, 246, 255]);
    } else {
      x = mod(x0 + t * hz * 0.3, W); y = mod(t * hz * 6 + i * 71, 520);
      isik_cizgi([x, y], [x - 5, y + 20], 1.6, [130, 135, 200], 0.7);
    }
  }
}
// =====================================================================
//                          YETENEK SİMGELERİ
// =====================================================================
const _simgeler = {};

function simge(j, boy) {
  let i, k, p, r, rk, u, x;
  let g = al(_simgeler, j);
  if (g != null) {
    return new HD(g, boy, boy);
  }
  let [ad, , , , tur, c, ] = YET[j];
  let s = new Olcekli(80, 80, 4);
  Ciz.circle(s, [...koyu(c, 0.72), 255], [40, 40], 39);
  Ciz.circle(s, koyu(c, 0.45), [40, 40], 30);
  let a = acik(c, 0.15), beyaz = acik(c, 0.7);
  const cok = (rk, ...p) => {
    Ciz.polygon(s, rk, p);
  };
  const daire = (rk, p, r, k = 0) => {
    Ciz.circle(s, rk, p, r, k);
  };
  const cizgi = (rk, p, q, k) => {
    Ciz.line(s, rk, p, q, k);
  };
  if (tur === "ates") {
    cok(a, [18, 62], [26, 34], [34, 44], [40, 10], [52, 36], [62, 26], [62, 56], [48, 70], [32, 70]);
    daire(beyaz, [42, 54], 11);
  } else if (["buz", "elmas"].includes(tur)) {
    for (const [dx, dy] of tur === "buz" ? [[0, 0]] : [[-14, -8], [12, -12], [0, 14]]) {
      cok(a, [64 + dx, 16 + dy], [50 + dx, 42 + dy], [16 + dx, 64 + dy], [38 + dx, 30 + dy]);
      cok(beyaz, [60 + dx, 20 + dy], [42 + dx, 36 + dy], [24 + dx, 56 + dy]);
    }
  } else if (tur === "kasirga") {
    for (k = 0; k < 5; k++) {
      Ciz.ellipse(s, mod(k, 2) ? a : beyaz, [14 + k * 5, 16 + k * 11, 52 - k * 10, 11], 3);
    }
  } else if (["yildirim"].includes(tur)) {
    cok(a, [48, 8], [20, 46], [36, 46], [28, 74], [62, 32], [44, 32]);
  } else if (["meteor", "kanay"].includes(tur)) {
    if (tur === "meteor") {
      for (const dx of [0, 14, -12]) {
        cizgi(c, [62 + Math.floor(dx / 2), 12 - Math.floor(dx / 3)], [36 + dx, 46 + Math.floor(dx / 3)], 6);
      }
    }
    daire(a, tur === "meteor" ? [32, 50] : [40, 40], tur === "meteor" ? 17 : 24);
    daire(koyu(c, 0.25), [28, 46], 6);
    daire(koyu(c, 0.25), [48, 50], 4);
  } else if (tur === "bulut") {
    for ([p, r] of [[[28, 46], 15], [[44, 34], 17], [[56, 48], 13], [[40, 52], 14]]) {
      daire(a, p, r);
    }
    for (x of [34, 46]) {
      daire([25, 40, 15], [x, 44], 4);
    }
  } else if (["delik", "yokluk"].includes(tur)) {
    for (k = 0; k < 3; k++) {
      Ciz.arc(s, a, [10 + k * 4, 18 + k * 4, 60 - k * 8, 44 - k * 8], k * 2, k * 2 + 4, 4);
    }
    daire(SIYAH, [40, 40], tur === "delik" ? 13 : 20);
    daire(beyaz, [40, 40], tur === "delik" ? 14 : 21, 2);
  } else if (tur === "kristal") {
    cok(a, [40, 8], [58, 34], [40, 72], [22, 34]);
    cok(beyaz, [40, 14], [48, 34], [40, 62]);
  } else if (["ejder", "yaratici"].includes(tur)) {
    cok(c, [14, 42], [70, 12], [62, 30], [74, 40], [62, 50], [70, 68]);
    cok(beyaz, [16, 42], [52, 30], [46, 40], [54, 50]);
  } else if (tur === "kilic") {
    for (const dx of [-13, 4]) {
      Ciz.arc(s, a, [6 + dx, 8, 56, 64], -1.2, 1.2, 8);
    }
  } else if (tur === "deprem") {
    cok(a, [10, 68], [26, 30], [34, 68]);
    cok(beyaz, [28, 68], [44, 12], [56, 68]);
    cok(a, [50, 68], [64, 36], [72, 68]);
  } else if (tur === "hayalet") {
    for (const y of [22, 40, 58]) {
      cizgi(a, [14, y + 8], [54, y - 4], 4);
      cok(beyaz, [52, y - 11], [68, y - 8], [55, y + 3]);
    }
  } else if (tur === "halka") {
    for ([r, k] of [[28, 4], [18, 4], [7, 0]]) {
      daire(r !== 7 ? a : beyaz, [40, 40], r, k);
    }
  } else if (tur === "ay") {
    daire(a, [40, 40], 27);
    daire(koyu(c, 0.45), [29, 34], 24);
  } else if (["nova", "buyuk", "supernova"].includes(tur)) {
    let n = eleman({nova: 8, buyuk: 12, supernova: 5}, tur);
    cok(a, ...yildiz_noktalari(40, 40, 31, n, 0.45));
    daire(beyaz, [40, 40], tur !== "buyuk" ? 11 : 16);
  } else if (["saat", "son"].includes(tur)) {
    daire(a, [40, 40], 26, 5);
    cizgi(beyaz, [40, 40], [40, 20], 4);
    cizgi(beyaz, [40, 40], [54, 48], 4);
    if (tur === "son") {
      cizgi([255, 60, 60], [18, 18], [62, 62], 5);
    }
  } else if (["zincir", "kader"].includes(tur)) {
    for (k = 0; k < 4; k++) {
      Ciz.ellipse(s, mod(k, 2) ? a : beyaz, [12 + k * 13, 14 + k * 13, 20, 15], 4);
    }
  } else if (tur === "civi") {
    for (k = 0; k < 6; k++) {
      u = k * TAU / 6;
      cok(mod(k, 2) ? a : beyaz, [40 + Math.cos(u) * 9, 40 + Math.sin(u) * 9], [40 + Math.cos(u - 0.18) * 32, 40 + Math.sin(u - 0.18) * 32], [40 + Math.cos(u + 0.18) * 32, 40 + Math.sin(u + 0.18) * 32]);
    }
  } else if (tur === "anka") {
    cok(a, [40, 28], [12, 14], [20, 38], [10, 40], [34, 50], [28, 68], [40, 56], [52, 68], [46, 50], [70, 40], [60, 38], [68, 14]);
    daire(beyaz, [40, 30], 8);
  } else if (tur === "girdap") {
    for (let kol = 0; kol < 3; kol++) {
      for (i = 0; i < 9; i++) {
        u = kol * TAU / 3 + i * 0.42;
        daire(mod(i, 2) ? a : beyaz, [40 + Math.cos(u) * i * 3.4, 40 + Math.sin(u) * i * 3.4], Math.max(2, 6 - Math.floor(i / 2)));
      }
    }
  } else if (["kiyamet", "omega"].includes(tur)) {
    cok(tur === "kiyamet" ? c : [255, 90, 220], [10, 40], [72, 14], [72, 66]);
    cok(beyaz, [10, 40], [72, 30], [72, 50]);
    daire(BEYAZ, [16, 40], 9);
    if (tur === "omega") {
      yaz("Ω", 44, 40, [90, 40, 160], 30, undefined, true, undefined, false, s);
    }
  } else if (tur === "kafes") {
    for (x of [20, 34, 48, 62]) {
      cizgi(a, [x, 14], [x - 4, 66], 4);
    }
    cizgi(beyaz, [12, 28], [68, 28], 4);
    cizgi(beyaz, [12, 52], [68, 52], 4);
  } else if (tur === "ruh") {
    for (p of [[28, 30], [54, 36], [38, 56]]) {
      daire(a, p, 11);
      cok(a, [p[0] - 11, p[1]], [p[0] + 11, p[1]], [p[0], p[1] + 20]);
      for (const dx of [-4, 4]) {
        daire(SIYAH, [p[0] + dx, p[1] - 2], 2);
      }
    }
  } else if (tur === "kirbac") {
    Ciz.lines(s, a, false, [[12, 62], [24, 34], [38, 52], [50, 22], [60, 40], [70, 14]], 7);
  } else if (tur === "volkan") {
    cok([110, 65, 50], [8, 68], [30, 40], [50, 40], [72, 68]);
    cok(a, [32, 40], [24, 14], [38, 28], [40, 8], [46, 28], [58, 16], [48, 40]);
  } else if (tur === "aurora") {
    for ([k, x] of sirali(aralik(16, 70, 9))) {
      cizgi(mod(k, 2) ? a : [130, 130, 255], [x, 16 + mod(k, 3) * 8], [x, 58 + mod(k, 2) * 9], 6);
    }
  } else if (tur === "atom") {
    for (r of [[12, 30, 56, 20], [30, 12, 20, 56]]) {
      Ciz.ellipse(s, a, r, 3);
    }
    daire(beyaz, [40, 40], 10);
  } else if (tur === "klon") {
    for ([x, rk] of [[22, koyu(c, 0.2)], [58, koyu(c, 0.2)], [40, a]]) {
      daire(rk, [x, 28], 10);
      cok(rk, [x - 14, 66], [x - 8, 40], [x + 8, 40], [x + 14, 66]);
    }
  } else if (tur === "yumruk") {
    Ciz.rect(s, a, [20, 24, 40, 34], undefined, 8);
    for (k = 0; k < 4; k++) {
      daire(beyaz, [25 + k * 10, 26], 7);
    }
    Ciz.rect(s, c, [28, 56, 26, 16]);
  } else if (tur === "muhur") {
    daire(a, [40, 40], 29, 3);
    let pts = aralik(30).map(i => i * TAU / 30).map(u => [40 + Math.cos(u) * 22 / (1 + Math.sin(u) ** 2), 40 + Math.sin(u) * Math.cos(u) * 22 / (1 + Math.sin(u) ** 2)]);
    Ciz.lines(s, beyaz, true, pts, 5);
  } else if (tur === "kesik") {
    cok(a, [8, 68], [34, 34], [72, 10], [46, 46]);
    cizgi(BEYAZ, [10, 66], [70, 12], 3);
  } else if (tur === "sutun") {
    Ciz.rect(s, a, [26, 8, 28, 62]);
    Ciz.rect(s, BEYAZ, [35, 8, 10, 62]);
    Ciz.ellipse(s, c, [14, 58, 52, 16], 4);
  }
  daire(acik(c, 0.1), [40, 40], 39, 3);
  g = _simgeler[j] = new Doku(s.s);
  return new HD(g, boy, boy);
}

// =====================================================================
//                                 OYUN
// =====================================================================
class Oyun {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_() {
    this.ilerleme = 1; this.xp = {}; this.stat = {}; this.yasak = []; this.kusam = [0, 1, 2, 22];
    this.thor_geldi = false; this.kostum = 0; this.ses = 60; this.tam = false; this.zorluk = 1; this.tanri = 0;
    this.muzik = 40; this.kontrol = "wasd"; this.sarsinti = true; this.sayilar_acik = true; this.sahneler = true;
    this.hitbox = false; this.konusma = 80; this.titresim = true; this.atanan = null;
    this.tuslar_ata = varsayilan(2); this.kol_ata = varsayilan(3); this.tuslar_s = varsayilan3(2); this.kol_s = varsayilan3(3); this.hassas = 100; this.kol_hiz = 100; this.kol_yardim = true; this.kol_ters = false;
    this.hikaye = {acik: false, gorus: 0, zorluk: 1, bolum: 1, cadi: 0}; this.dil = "tr"; this.s3 = null; this.sahne3 = null;
    this.grafik = /Intel|UHD|Iris|Vega|Radeon\(TM\) Graphics|SwiftShader|Basic Render/i.test(M.kart) ? 1 : 2;  // tümleşik ekran kartı: Orta
    if (typeof Dokun !== "undefined" && Dokun.telefon()) this.grafik = window.OYUN2 ? 0 : 1;   // telefon: akıcılık önce
    this.parilti = true; this.huzme = true; this.yansitma = true; this.bukulme = true;
    this.fps = false; this.pencere_boy = 2; this.fps_deger = 60.0; this.canli = {}; this.duyuru = null;
    this.yol = null; this.yatan = []; this.ganimet = []; this.izler = []; this.hizli_t = 0; this.acilis = 0; this.ana_boss = 0;
    this.yukle();
    this.grafik_uygula();
    this.mod = "hikaye"; this.bolum = 1; this.harita = 0; this.rakip = 4; this.mesaj = "";
    this.hareket_sifirla();
    this.durum = "menu"; this.onceki = "menu"; this.kare_t = 0; this.saat_t = 0; this.gecis = 0.4;
    this.dugmeler = []; this.satirlar = []; this.harf = 0; this.sonra = "";
    this.surukle = null; this.bak = 0; this.onizleme = null; this.savas_akisi = true;
    this.d = new Dunya();
    this.boslar = []; this.tehlikeler = []; this.atis = []; this.buff = {};
    this.fizik = new Fizik(); this.govde = new Karakter(150, ZEMIN, 13);
    this.x = 150; this.y = 320; this.can = CAN; this.koru = 0; this.t = 0; this.hedef = null;
    this.secili = 0; this.sifir_onay = false;
    M.pencere_boyu(...this.BOYLAR[this.pencere_boy]);
    if (this.tam) {
      M.tam_ekran(true);
    }
  }

  // ---------- kayıt ----------
  yukle() {
    const veri = Kayit.oku() || {};
    for (const k of this.ALAN) {
      if (k in veri && typeof veri[k] === typeof this[k] && Array.isArray(veri[k]) === Array.isArray(this[k])) this[k] = veri[k];
    }
    Kumanda.onar(this);
    const k = this.kusam.map(j => Number.isInteger(j) && j >= -1 && j < YET.length ? j : -1);
    this.kusam = [...k, -1, -1, -1, -1].slice(0, 4);
    this.kostum = sinirla(this.kostum, 0, KARAKTER.length - 1);
    this.zorluk = sinirla(this.zorluk, 0, 2);
    this.hikaye_onar();
    this.grafik = sinirla(this.grafik, 0, KALITE.length - 1);
    this.pencere_boy = sinirla(this.pencere_boy, 0, this.BOYLAR.length - 1);
  }

  sakla() {
    Kayit.yaz(this.kayit_verisi());
  }
  
  kayit_verisi() {
    return Object.fromEntries(this.ALAN.map(k => [k, this[k]]));
  }

  // ---------- ilerleme kuralları ----------
  say(k, n = 1) {
    this.stat[k] = al(this.stat, k, 0) + n;
  }

  sv() {
    return this.mod === "yaratici" ? 50 : Math.min(50, 1 + Math.floor(al(this.xp, String(this.kostum), 0) / 200));
  }

  ekstrem() {
    return this.mod === "extrem";
  }

  tavan() {
    return this.ekstrem() ? 300 : CAN + 3 * (this.sv() - 1);
  }

  bedava() {
    return aralik(KARAKTER.length).find(i => !this.yasak.includes(i)) ?? 0;
  }

  acik_mi(i) {
    if (this.yasak.includes(i)) {
      return false;
    }
    let [k, n] = GOREV[i];
    if (this.mod === "yaratici" || this.mod === "pvp" && i < 20 || i === this.bedava()) {
      return true;
    }
    return (k === "bolum" ? this.ilerleme - 1 : al(this.stat, k, 0)) >= n;
  }

  gerek(j) {
    if (j >= IYI_Y) {
      return 99;
    }
    return j < ULTI ? Math.max(1, j - 1) : Math.min(30, Math.max(1, (j - ULTI) * 2));
  }

  y_acik(j) {
    if (j < 0) {
      return false;
    }
    if (this.mod === "yaratici" || this.mod === "pvp" && j < IYI_Y) {
      return true;
    }
    if (j === GIZLI_Y) return al(this.stat, "cadi", 0) > 0;
    if (j === IYI_Y) {
      return Boolean(dolu(al(this.stat, "iyi", 0)));
    }
    return this.ilerleme >= this.gerek(j);
  }

  /** açık olmayan ya da yanlış yuvadaki yetenekleri temizler */
  kullanilabilir() {
    for (const [i, j] of sirali(this.kusam)) {
      if (j >= 0 && (!this.y_acik(j) || j >= ULTI !== (i === 3))) {
        this.kusam[i] = -1;
      }
    }
  }

  // =================================================================
  //                             SAVAŞ
  // =================================================================
  baslat() {
    if (this.hikayede()) this.zorluk = this.hikaye.zorluk;
    if (this.sahis_mi()) return this.sahis_baslat();
    this.s3 = null;
    if (this.mod === "tanri") {
      this.bolum = 31 + this.tanri;
    } else if (this.mod === "kayra") {
      this.bolum = 46;
    } else if (["pvp", "yaratici"].includes(this.mod)) {
      this.bolum = 1 + this.rakip;
    }
    if (!this.acik_mi(this.kostum)) {
      this.kostum = this.bedava();
    }
    this.kullanilabilir();
    if (this.ara_sahne()) return;
    let ex = this.ekstrem();
    let nolar = ex ? [4, 9, 14, 19, 24, 29] : [this.bolum - 1];
    let secme = ["pvp", "yaratici"].includes(this.mod), yer = secme ? this.harita : this.mod === "hikaye" ? BOLUM_ARENA[this.bolum - 1] : -1;
    this.fon_e = yer >= 0 ? ARENA3[yer].e : BOSLAR[nolar[0]].e;
    this.fon_tur = yer >= YENI_ARENA ? 10 + yer - YENI_ARENA : secme ? 0 : ex ? 6 : BOSLAR[nolar[0]].tur;
    if (this.fon_tur === 6 && ex) {
      this.fon_e = 0;
    }
    this.yol = null; this.yatan = []; this.ganimet = []; this.izler = []; this.odak = null;
    this.hizli_t = 0; this.acilis = 0.7; this.kasa_t = 12; this.ana_boss = nolar[0];
    this.dunya_en = Cisim.SAG = W;
    this.fizik = new Fizik(platformlar(this.fon_e));
    let bas_x = Math.min(150, ...this.fizik.platformlar.map(p => p.left - 45));  // üstü açık yerde başlar
    this.govde = new Karakter(bas_x, ZEMIN, 13);
    this.fizik.karakterler.push(this.govde);
    this.boslar = [];
    for (const [k, n] of sirali(nolar)) {
      let bb = BOSLAR[n], ucan = ucan_mi(n);
      let hp = ex ? 5000 : al({tanri: 12000 + this.tanri * 2000, kayra: 60000}, this.mod, (1500 + n * 300) * (mod(n, 5) === 4 ? 2 : 1));
      hp = Math.trunc(hp * ZORLUK[this.zorluk][1]);
      let boy = ex ? 108 : BOSS_BOY[bb.tur];
      let x = 830;
      if (ex) {
        x = [600, 700, 800, 780, 900, 900][k];
      }
      let [hw, hh, oy] = govde_olcusu(n, boy);
      let g = new Karakter(x, ucan ? 250 + boy * AYAK : ZEMIN, hw, ucan, false);
      g.ivme = 2600; g.boyu = boy * AYAK - oy + hh;
      this.fizik.karakterler.push(g);
      this.boslar.push({n: n, can: hp, maks: hp, x: x, y: g.ay - boy * AYAK, x0: x, y0: 190 + k * 12, r: Math.trunc(boy * 0.25), boy: boy, renk: bb.renk, hw: hw, hh: hh, oy: oy, g: g, ucan: ucan, plan: null, ofke: false, hedef: x, hedef_t: 0, zip_t: 2.0, ek_t: 0, yon: -1, adim: 0.0, lvl: n >= 30 ? 10 : 1 + Math.floor(n / 3), sira: saldiri_sirasi(n), i: 0, bekle: 1.0 + (ex ? Math.random() * 4 : 0), poz: 0, sersem: 0, vuruldu: 0, hareket: HAREKET[n < 30 ? mod(n, 5) : mod(n - 30, 5)], faz: k * 1.7, isinla: 2.5, ikinci: 4.0});
    }
    this.fizik.yatan = this.yatan; this.fizik.ganimet = this.ganimet;
    this.d = new Dunya();
    this.d.fizik = this.fizik; this.d.dusmanlar = this.boslar;
    this.d.ses = this.ses; this.d.sayi_goster = this.sayilar_acik;
    this.d.yet_carpan = ex ? 3 : 1;
    for (let i = 0; i < 3; i++) {  // itilebilen, siper olan, kırılan kasalar
      this.kasa_koy(300 + i * 130 + rast.randint(-30, 30));
    }
    this.x = bas_x; this.y = ZEMIN - KAHRAMAN_AYAK; this.t = 0; this.koru = 0; this.hedef = null;
    this.hareket_sifirla();
    this.super_t = this.roket_t = this.siyril_t = 0;
    this.siyril = 0; this.atil_bekle = 0; this.zipla_iste = 0; this.kenar_t = 0; this.ucus = 1.6; this.temas_t = 0;
    this.ates_t = 0; this.ezilme = 0; this.agir = 0; this.bakis = 1; this.yazi = null;
    this.tehlikeler = []; this.atis = []; this.buff = {};
    this.carpan = 1 + 0.05 * (this.sv() - 1);
    this.can = this.tavan();
    this.thor_hak = !this.thor_geldi && this.mod !== "kayra";
    this.bs = tekrar([0.0], 4); this.guc_bekle = 0; this.atis_bekle = 0;
    this.poz = 0; this.adim = 0; this.yuruyor = false; this.secili = 0;
    this.hasar_carpani = BOSS_HASAR * (ex ? 0.16 : ZORLUK[this.zorluk][2]) * (1 - GUC[this.kostum][7]) * (ex ? ZORLUK[this.zorluk][2] : 1);
    this.thor_tur = false;
    this.kamera(0, true);
    this.isinma = this.kareleri_hazirla();
    if (this.sahneler) {
      this.giris_baslat();
    } else {
      this.durum = "oyun";
      for (const _i of dizi(this.isinma)) {
      }
    }
  }

  /** savaş kareleri giriş sahnesi oynarken tek tek üretilir, savaşta takılma olmaz */
  *kareleri_hazirla() {
    U3.model(kahraman_sprite(this.kostum));
    yield;
    for (const b of this.boslar) {
      U3.model(boss_sprite(b.n, b.boy));
      yield;
    }
    U3.arena(this.fon_e, this.fon_tur);
    yield;
    for (const ad of [1, 2, 3].map(k => `kasa${this.fon_e}${k}`).concat("moloz", "bomba", "kapi")) {
      U3.esya(ad);
      yield;
    }
  }

  // ---------- isabet kutusu ----------
  uzaklik(x, y) {
    return kutu_uzak(...this.kutu(), x, y);
  }

  kasa_vur(c, m) {
    if (!this.fizik.cisimler.includes(c)) {
      return;
    }
    c.can -= al(m, "kir", 1);
    c.durt(m.vx * 0.12 * c.m, -90 * c.m, rast.uniform(-3, 3));
    if (c.can <= 0) {
      cikar(this.fizik.cisimler, c);
      this.fizik.moloz(c.x, c.y, 18, c.renk, 460, 14);
      this.d.patla(c.x, c.y, c.renk, 24, 300, 7, 700);
      efekt_sesi("patla", this.ses * 0.6);
      this.ganimet_cikar(c.x, c.y);
    } else {
      this.fizik.moloz(m.x, m.y, 3, c.renk, 260, 8);
      efekt_sesi("vur", this.ses * 0.5);
    }
  }

  hasar_al(h, vx = 0) {
    if (this.koru > 0 || this.can <= 0 || this.yol?.length > 0) {
      return;
    }
    this.can = Math.max(0, this.can - Math.max(1, Math.trunc(yuvarla(h))));
    this.govde.vx += sinirla(vx * 0.18, -110, 110);
    this.d.salla = Math.max(this.d.salla, 0.16);
    this.kizar = 0.16;
    this.d.patla(this.x, this.y, [255, 60, 60], 12, 300, 6, 900);
    efekt_sesi("yara", this.ses);
    Konus.nara(Konus.kahraman(this.kostum));
    Kol.titre(0.6, 0.18);
  }

  atis_et(x, y, aci, hasar, hiz = 900, gudum = false, r = 5, delici = false, guc = false) {
    this.atis.push({x: x, y: y, vx: Math.cos(aci) * hiz, vy: Math.sin(aci) * hiz, h: hasar, g: gudum, r: r, d: delici, vurulan: new Set(), guc: guc});
  }

  ates_et() {
    let g = GUC[this.kostum];
    if (this.atis_bekle > 0) {
      return;
    }
    this.atis_bekle = 7 in this.buff ? 0.07 : g[4];
    let mx = this.d.mx, my = this.d.my;
    this.ates_t = 0.22;
    let h = g[5] * ATIS_CARPANI;
    if (7 in this.buff) {
      h *= 0.07 / g[4] * 2.5;
    }
    let kaynak = [[this.x + this.bakis * 24, this.y + (this.egik || this.kay_t > 0 ? 16 : -10)], ...15 in this.buff ? [[this.x - 52, this.y + 10], [this.x + 52, this.y + 10]] : []];
    for (const [sx, sy] of kaynak) {
      let a = Math.atan2(my - sy, mx - sx);
      for (let k = 0, _kn = g[6]; k < _kn; k++) {
        this.atis_et(sx, sy, a + (k - (g[6] - 1) / 2) * 0.12, h);
      }
    }
    efekt_sesi("atis", this.ses * 0.6);
  }

  atis_guncelle(dt) {
    let b;
    let d = this.d;
    for (const t of this.atis.slice()) {
      if (t.g && this.boslar.length > 0) {
        b = en_kucuk(this.boslar, (b) => uzunluk(b.x - t.x, b.y - t.y), undefined);
        let a = Math.atan2(b.y - t.y, b.x - t.x);
        t.vx += Math.cos(a) * 3000 * dt;
        t.vy += Math.sin(a) * 3000 * dt;
        let h = uzunluk(t.vx, t.vy) || 1;
        if (h > 700) {
          t.vx = t.vx * 700 / h; t.vy = t.vy * 700 / h;
        }
      }
      t.x += t.vx * dt;
      t.y += t.vy * dt;
      let sil = !(this.kam - 80 < t.x && t.x < this.kam + W + 80 && (-1200 < t.y && t.y < H + 80));
      if (t.y > ZEMIN + 4 && t.vy > 0 && !t.d) {  // yere saplandı
        sil = true;
        d.patla(t.x, ZEMIN - 3, [230, 210, 170], 4, 170, 5, 600, 0.35);
      }
      for (b of this.boslar) {
        if (t.vurulan.has(kimlik(b)) || !this.bossa_degdi(b, t.x, t.y, t.r + 2)) {
          continue;
        }
        t.vurulan.add(kimlik(b));
        d.vur(b, t.h, false);
        if (!t.guc) {
          efekt_sesi("vur", this.ses * 0.7);
        }
        if (12 in this.buff) {
          this.can = Math.min(this.tavan(), this.can + 1);
        }
        d.patla(t.x, t.y, [255, 240, 160], 7, 280, 5, 600, 0.4);
        if (!t.d) {
          sil = true;
          break;
        }
      }
      for (const c of this.fizik.cisimler.slice()) {  // atışlar kasaları kırar
        if (c.can && !sil && !t.vurulan.has(kimlik(c)) && uzunluk(c.x - t.x, c.y - t.y) < c.r + t.r + 3) {
          t.vurulan.add(kimlik(c));
          this.kasa_vur(c, t);
          sil = !t.d;
        }
      }
      if (sil) {
        cikar(this.atis, t);
      }
    }
  }

  guc_kullan() {
    if (this.guc_bekle > 0) {
      return;
    }
    let i = this.kostum, d = this.d;
    let g = GUC[i];
    let mx = d.mx, my = d.my;
    let x = this.x, y = this.y, a = Math.atan2(my - this.y, mx - this.x);
    let c = renk(KARAKTER[i][4]);
    this.guc_bekle = g[2]; this.poz = 1;
    Konus.de(g[0] + "!", Konus.kahraman(i), 1);
    d.salla = Math.max(d.salla, 0.3);
    d.patla(x, y, acik(c, 0.3), 45, 380, 8);
    d.halka(x, y, acik(c, 0.4), 130, 0.5);
    efekt_sesi("at", this.ses);
    let k = GUC_CARPANI;
    if ([0, 19].includes(i)) {
      this.can = Math.min(this.tavan(), Math.trunc(this.can + this.tavan() * 0.4));
    }
    if (i === 1) {
      this.koru = 5;
    }
    if ([2, 19].includes(i)) {
      d.mermiler.length = 0;
      this.tehlikeler.length = 0;
    }
    if ([3, 19].includes(i)) {
      for (const b of dizi(this.boslar)) {
        d.vur(b, 250 * k);
      }
    }
    if (i === 4) {
      for (const b of this.boslar) {
        b.sersem = 4;
      }
    }
    if (i === 5) {
      this.govde.x = sinirla(mx, 30, this.dunya_en - 30); this.govde.ay = sinirla(topla2(my, KAHRAMAN_AYAK), 120, ZEMIN); this.govde.vy = 0;
      this.x = this.govde.x; this.y = this.govde.ay - KAHRAMAN_AYAK; this.koru = 1.5; this.hedef = null;
      d.patla(this.x, this.y, acik(c, 0.3), 45, 380, 8);
    }
    if ([6, 7, 11, 12, 15, 17].includes(i)) {
      this.buff[i] = {6: 6, 7: 6, 11: 6, 12: 6, 15: 8, 17: 4}[i];
    }
    if (i === 8) {
      for (let n = 0; n < 24; n++) {
        this.atis_et(x, y, a + (n - 11.5) * 0.05, 12 * k, undefined, undefined, undefined, undefined, true);
      }
    }
    if (i === 9) {
      for (let n = 0; n < 12; n++) {
        this.atis_et(x, y, a + (n - 5.5) * 0.4, 25 * k, 500, true, 8, undefined, true);
      }
    }
    if (i === 10) {
      for (let n = 0; n < 30; n++) {
        this.atis_et(sinirla(mx + rast.randint(-170, 170), 20, this.dunya_en - 20), -n * 35, Math.PI / 2, 20 * k, 750, undefined, undefined, undefined, true);
      }
    }
    if (i === 13) {
      let hedef = null;
      for (const m of d.mermiler) {
        hedef = this.boslar.length ? en_kucuk(this.boslar, b => uzunluk(b.x - m.x, b.y - m.y), undefined) : null;
        if (dolu(hedef)) {
          this.atis_et(m.x, m.y, Math.atan2(hedef.y - m.y, hedef.x - m.x), 30 * k, 700, true, 7, undefined, true);
        }
      }
      d.mermiler.length = 0;
    }
    if (i === 14) {
      for (let n = 0; n < 36; n++) {
        this.atis_et(x, y, a + n * TAU / 36, 18 * k, undefined, undefined, undefined, undefined, true);
      }
    }
    if (i === 16) {
      this.atis_et(x, y, a, 300 * k, 450, false, 40, true, true);
    }
    if (i === 18) {
      dilim_ata(d.mermiler, 0, d.mermiler.length, d.mermiler.filter(m => uzunluk(m.x - mx, m.y - my) > 220));
      for (const b of this.boslar) {
        if (uzunluk(b.x - mx, b.y - my) < 220) {
          d.vur(b, 350 * k);
        }
      }
      d.patla(mx, my, [150, 60, 255], 130, 520, 10);
      d.halka(mx, my, [170, 100, 255], 220, 0.6, 18);
    }
    if (i === 23) {                                         // kurtarılan savaşçılar
      this.can = Math.min(this.tavan(), this.can + this.tavan() * 0.3); this.buff[15] = 9; this.koru = 1.5;
      for (let n = 0; n < 14; n++) this.atis_et(x, y, a + (n - 6.5) * 0.35, 22 * k, 520, true, 8, undefined, true);
      d.halka(x, y, [120, 255, 150], 420, 0.7, 20);
    }
    if (i >= 20 && i < 23) {
      this.can = this.tavan(); this.koru = 3;
      d.mermiler.length = 0;
      this.tehlikeler.length = 0;
      for (const b of this.boslar) {
        d.vur(b, 300 * (i - 19) * k);
      }
      d.halka(x, y, ALTIN, 900, 0.8, 24);
    }
  }

  kullan(i) {
    let j = this.kusam[i];
    if (j < 0 || this.bs[i] > 0) {
      return;
    }
    this.bs[i] = YET[j][2] * (i === 3 ? 1.6 : 1);
    if (i === 3) {
      this.durum = "ulti"; this.kare_t = 0;
      this.say("ulti");
      Konus.de(YET[j][0] + "!", Konus.kahraman(this.kostum), 1);
      Kol.titre(0.8, 0.5);
      efekt_sesi("ulti", this.ses);
    } else {
      yetenek_at(this.d, j);
      this.poz = 0.7;
      efekt_sesi("at", this.ses);
    }
  }

  secileni_kullan() {
    if (this.secili === 4) {
      this.guc_kullan();
    } else {
      this.kullan(this.secili);
    }
  }

  fare_hedefi() {
    let [z, , ox, oy] = this.gor;
    if (Kol.aktif) {
      [this.d.mx, this.d.my] = Kol.nisan(this);
      girdi.fare = [sinirla(this.d.mx * z + ox, 0, W), sinirla(this.d.my * z + oy, 0, H)];
      return;
    }
    let [mx, my] = fare_yeri();
    this.d.mx = (mx - ox) / z; this.d.my = (my - oy) / z;
  }

  /** (yön, aşağı basılı, zıpla basılı, ateş) */
  girdi() {
    let asagi, dx;
    let zipla = Kumanda.basili("zipla");
    if (this.kontrol === "wasd" || Kol.aktif) {
      let ates = Kumanda.basili("ates") && (Kol.aktif || !girdi.fareler[0] || !dolu(this.hud_ustunde(fare_yeri())));
      return [Kumanda.basili("sag") - Kumanda.basili("sol"), Kumanda.basili("asagi"), zipla, ates];
    }
    let ates = girdi.fareler[0] && !dolu(this.hud_ustunde(fare_yeri()));
    dx = asagi = 0;
    if (girdi.fareler[2]) {  // sadece fare: sağ tık yürütür, yukarısı zıplatır
      let mx = this.d.mx, my = this.d.my;
      this.hedef = mx;
      if (my < this.y - 95) {
        zipla = true;
        if (dolu(this.govde.yerde)) {
          this.zipla_iste = 0.1;
        }
      }
      asagi = my > this.y + 90 && this.govde.ay < ZEMIN - 5;
    }
    if (this.hedef != null) {
      let fark = this.hedef - this.x;
      dx = Math.abs(fark) < 9 ? 0 : fark > 0 ? 1 : -1;
      if (!dx && !girdi.fareler[2]) {
        this.hedef = null;
      }
    }
    return [dx, asagi, zipla, ates];
  }

  ucabilir() {
    return KARAKTER[this.kostum][5].includes("kanat");
  }

  // ---------- hareketler ----------
  /** karakterin gerçek gövdesi: (merkez x, y, yarım en, yarım boy); eğilince ve takla atınca küçülür */
  kutu() {
    if (this.egik || this.kay_t > 0 || this.yuvar_t > 0) {
      return [this.x, this.y + 25, 13, 19];
    }
    if (this.takla_t > 0) {
      return [this.x, this.y + 5, 14, 22];
    }
    return [this.x, this.y + 5, 11, 38];
  }

  /** sıyrılma, yuvarlanma ve geri takla sırasında vuruşlar içinden geçer */
  dokunulmaz() {
    return this.siyril > 0 || this.kac_t > 0;
  }

  egil_basili() {
    return Kumanda.basili("egil");
  }

  hareket_sifirla() {
    this.egik = false; this.egik_t = 0; this.egil_once = false; this.kay_t = 0; this.kay_b = 0; this.kay_yon = 1;
    this.takla_t = 0; this.takla_sure = 0.5; this.takla_yon = 1; this.yuvar_t = 0; this.kac_t = 0;
    this.hava_zip = 1; this.duvar = 0; this.duvar_t = 0; this.duvar_kay = false; this.kilit_t = 0; this.kilit_yon = 0;
    this.dalis = null; this.hamle = null; this.vurus_b = 0; this.vurus_iste = null;
    this.dizi = ""; this.dizi_t = 0; this.dizi_hava = false; this.son_kombo = "";
    this.seri = []; this.savrulma = []; this.vurus_say = 0; this.vurus_say_t = 0; this.kombo_yazi = null;
  }

  takla_at(yon, sure = 0.5) {
    this.takla_t = this.takla_sure = sure;
    this.takla_yon = yon;
    efekt_sesi("takla", this.ses);
  }

  toz(n = 10, hiz = 170) {
    this.d.patla(this.x, this.govde.ay - 3, [190, 180, 170], n, hiz, 6, 120, 0.45);
  }

  /** Shift: kısa, hızlı sıyrılma. Eğilirken: yuvarlanma */
  atil() {
    if (this.atil_bekle > 0 || this.durum !== "oyun" || this.yol?.length > 0 && dolu(this.yol.cik)) {
      return;
    }
    let g = this.govde, dx = this.son_dx || this.bakis;
    this.kay_t = 0;
    if (this.egil_basili() && g.yerde) {
      this.yuvar_t = 0.42; this.kac_t = 0.38; this.atil_bekle = 1.0;
      this.takla_yon = dx;
      g.vx = dx * 610; g.serbest = true;
      this.toz(12);
      efekt_sesi("takla", this.ses);
      return;
    }
    this.siyril = 0.18; this.atil_bekle = 0.95; this.siyril_t = 0.4;
    g.vx = dx * 860; g.vy = 0; g.serbest = true;
    g.cekim = 0;
    this.takla_t = 0;
    this.d.patla(this.x, this.y + 20, [200, 220, 255], 12, 200, 6, 200, 0.4);
    efekt_sesi("kac", this.ses);
  }

  oyuncu_hareket(dt) {
    let g = this.govde;
    g.kenar = 24;
    let [dx, asagi, basili, ] = this.girdi();
    let egil = this.egil_basili();
    if (dolu(this.yol) && this.yol.cik) {  // kapıdan geçiyor
      dx = asagi = basili = this.zipla_iste = 0;
      egil = false;
    }
    this.son_dx = dx;
    this.zipla_iste -= dt;
    this.atil_bekle -= dt;
    this.kay_b -= dt;
    this.siyril_t -= dt;
    this.duvar_t -= dt;
    this.kilit_t -= dt;
    this.kac_t = Math.max(0, this.kac_t - dt);
    this.takla_t = Math.max(0, this.takla_t - dt);
    this.kizar = Math.max(0, this.kizar - dt);
    if (this.takla_t > 0 && g.yerde && this.takla_t < this.takla_sure - 0.1) {
      this.takla_t = 0;
    }
    this.duvar = 0;
    if (!g.yerde) {
      this.duvar = g.x <= g.hw + g.kenar + 1 ? -1 : g.x >= g.sag - g.hw - g.kenar - 1 ? 1 : 0;
    }
    this.duvar_kay = false;
    let yeni_egil = egil && !this.egil_once;
    this.egil_once = egil;
    if (this.siyril > 0) {
      this.siyril -= dt;
      this.d.parca(this.x, this.y + rast.uniform(-34, 38), -g.vx * 0.1, 0, 0.22, acik(renk(KARAKTER[this.kostum][4]), 0.4), 9);
      if (this.siyril <= 0) {
        g.serbest = false; g.cekim = 1;
        g.vx *= 0.4;
      }
      this.egik = false;
    } else if (this.yuvar_t > 0) {
      this.yuvar_t -= dt;
      this.egik = false;
      if (this.yuvar_t <= 0) {
        g.serbest = false;
        g.vx *= 0.5;
      }
    } else if (dolu(this.dalis)) {
      g.serbest = true; g.vy = 1350; g.vx = this.dalis.yon * 260; this.egik = false;
      this.d.parca(this.x, this.y - 20, 0, -120, 0.3, [255, 170, 80], 12);
      if (g.yerde) {
        this.dalis_bitti();
      }
    } else if (this.roket_t > 0) {
      this.roket_guncelle(dt);
    } else {
      if (this.kay_t > 0) {  // kayma: mermilerin altından
        this.kay_t -= dt;
        if (Math.random() < 0.6) {
          this.d.parca(this.x - this.kay_yon * 16, g.ay - 3, -this.kay_yon * 90, rast.uniform(-90, -20), 0.35, [180, 170, 160], 6, 200);
        }
        if (this.kay_t <= 0 || !g.yerde) {
          this.kay_t = 0; g.serbest = false;
          g.vx *= 0.6;
        }
      } else if (yeni_egil && g.yerde && Math.abs(g.vx) > 180 && this.kay_b <= 0) {
        this.kay_t = 0.46; this.kay_b = 0.75; this.kay_yon = g.vx > 0 ? 1 : -1;
        g.serbest = true; g.vx = this.kay_yon * 620;
        this.toz(8);
        efekt_sesi("kac", this.ses * 0.7);
      }
      this.egik = Boolean(egil && g.yerde && this.kay_t <= 0);
      this.egik_t = this.egik ? this.egik_t + dt : 0;
      if (this.kilit_t > 0) {  // duvardan yeni sekti
        dx = this.kilit_yon;
      }
      g.istek = dx * 315 * GUC[this.kostum][3] * (this.hizli_t > 0 ? 1.35 : 1) * (this.egik ? 0.38 : 1);
      this.kenar_t = g.yerde ? 0.09 : this.kenar_t - dt;
      if (g.yerde) {
        this.ucus = Math.min(1.6, this.ucus + dt * 1.8);
        this.hava_zip = 1;
      }
      if (this.zipla_iste > 0 && this.kenar_t > 0) {
        if (this.kay_t > 0) {
          this.kay_t = 0; g.serbest = false;
        }
        if (this.egik && dx && dx === -this.bakis) {  // geri takla
          g.zipla(610);
          g.vx = dx * 520;
          this.kilit_t = 0.3; this.kilit_yon = dx; this.kac_t = 0.34;
          this.takla_at(dx, 0.52);
        } else if (this.egik && this.egik_t > 0.22) {  // süper zıplama
          g.zipla(985);
          this.toz(18, 260);
          this.d.halka(this.x, g.ay - 4, [255, 240, 190], 70, 0.3, 7);
          this.super_t = 0.5;
        } else {
          g.zipla(770);
        }
        this.egik = false;
        this.zipla_iste = this.kenar_t = 0;
        this.ezilme = -0.16;
        this.toz(8, 130);
        efekt_sesi("zipla", this.ses);
      } else if (this.zipla_iste > 0 && this.duvar) {  // duvardan zıpla + ters takla
        g.zipla(760);
        g.vx = -this.duvar * 470;
        this.kilit_t = 0.2; this.kilit_yon = -this.duvar; this.duvar_t = 0.75; this.hava_zip = 1;
        this.d.patla(this.x + this.duvar * 14, this.y + 20, [200, 190, 180], 14, 240, 6, 500, 0.5);
        this.zipla_iste = 0; this.ezilme = -0.14;
        this.takla_at(-this.duvar, 0.5);
        efekt_sesi("zipla", this.ses);
      } else if (this.zipla_iste > 0 && this.hava_zip && (g.vy < -60 || ZEMIN - g.ay > 60)) {  // havada ters takla
        g.zipla(660);
        this.hava_zip = this.zipla_iste = 0;
        this.takla_at(-this.bakis, 0.5);
        this.d.halka(this.x, this.y + 40, [220, 235, 255], 46, 0.28, 6);
      } else if (this.ucabilir() && basili && !g.yerde && g.vy > -150 && this.ucus > 0) {  // kanatlılar uçar
        g.vy = Math.max(-240, g.vy - 5200 * dt);
        this.ucus -= dt;
        if (Math.random() < 0.5) {
          this.d.parca(this.x + rast.uniform(-22, 22), this.y + 30, rast.uniform(-40, 40), 160, 0.35, [220, 235, 255], 6);
        }
      } else if (!basili && g.vy < -250 && this.takla_t <= 0 && this.super_t <= 0 && !(this.hamle?.length > 0)) {  // tuşu bırakınca kısa zıpla
        g.vy += 5200 * dt;
      }
      if (this.duvar && dx === this.duvar && g.vy > 110) {  // duvarda yavaşça kay
        g.vy = 110; this.duvar_kay = true;
        if (Math.random() < 0.4) {
          this.d.parca(this.x + this.duvar * 14, this.y + 30, -this.duvar * 40, -60, 0.35, [190, 180, 170], 5, 200);
        }
      }
      if (asagi && !g.yerde) {
        g.vy += 2600 * dt;
      }
    }
    this.super_t -= dt;
    this.vurus_guncelle(dt);
  }

  // ---------- yakın dövüş ve kombolar ----------
  /** şu an hangi kombo koşulları geçerli (özel olan önce) */
  durumlar() {
    let L = [];
    if (this.siyril > 0 || this.siyril_t > 0) {
      L.push("siyril");
    }
    if (this.yuvar_t > 0) {
      L.push("yuvar");
    }
    if (this.kay_t > 0) {
      L.push("kay");
    }
    if (!this.govde.yerde && this.girdi()[1]) {
      L.push("dalis");
    }
    if (this.duvar_t > 0 && !this.govde.yerde) {
      L.push("duvar");
    }
    if (this.takla_t > 0) {
      L.push("takla");
    }
    if (this.egik) {
      L.push("egik");
    }
    L.push(this.dizi_hava ? "hava" : "yer");
    return L;
  }

  /** F yumruk, E tekme: sıraya bakar, kombo tamamlandıysa onu yapar */
  vurus_tusu(t) {
    if (this.durum !== "oyun" || this.dalis?.length > 0 || this.roket_t > 0 || this.yol?.length > 0 && dolu(this.yol.cik)) {
      return;
    }
    if (this.vurus_b > 0) {
      this.vurus_iste = [t, 0.55];
      return;
    }
    if (this.dizi_t <= 0 || !this.dizi) {
      this.dizi = ""; this.dizi_hava = !this.govde.yerde;
    }
    this.dizi = (this.dizi + t).slice(-6);
    this.dizi_t = 0.5;
    for (const durum of this.durumlar()) {
      for (const k of KOMBOLAR) {
        if (k[2] === durum && (k[1].length > 1 ? this.dizi.endsWith(k[1]) : t === k[1])) {
          return this.kombo_yap(k);
        }
      }
    }
    let n = this.dizi.length;
    if (t === "F") {
      this.hamle_yap(mod(n, 2) ? 32 : 33, 0.17);
      this.savur(-0.9, 0.5, 58);
      this.yakin_vur(10, 74);
    } else {
      this.hamle_yap(mod(n, 2) ? 34 : 39, 0.22);
      this.savur(1.1, -0.9, 74);
      this.yakin_vur(14, 86, 60);
    }
    this.vurus_b = 0.14;
    efekt_sesi("savur", this.ses);
    if (Math.random() < 0.35) Konus.nara(Konus.kahraman(this.kostum), 0.5);
  }

  kombo_yap(k) {
    if (k[1].length === 1) {
      this.dizi = "";
    }
    this.kombo_guc = this.son_kombo === k[0] ? 0.55 : 1;  // aynı kombo üst üste yarı güçte: karıştır!
    this.son_kombo = k[0];
    this.kombo_yazi = [tr_buyuk(k[0]), 1.1];
    this.say("kombo");
    this.vurus_b = 0.24;
    efekt_sesi("kombo", this.ses);
    Konus.nara(Konus.kahraman(this.kostum), 0.7, "uzun");
    ozellik(this, "k_" + k[5])();
  }

  hamle_yap(poz, sure, don = 0) {
    this.hamle = [poz, sure, sure, don];
  }

  /** vuruşun ardında kalan ışık yayı */
  savur(a0, a1, r, rk = null, omur = 0.2, w = 9) {
    this.savrulma.push([this.x, this.y - 4, a0, a1, r, 0, omur, doluysa(rk) || acik(renk(KARAKTER[this.kostum][4]), 0.35), this.bakis, w]);
  }

  /** önündeki (arka > 0 ise arkasındaki) kutuya giren bosslara, kasalara, mermilere vurur */
  yakin_vur(hasar, on = 80, yuk = 58, arka = 0, it = 0, kir = 1, sil = false, y = 0) {
    let d = this.d, yon = this.bakis;
    let [x0, x1] = yon > 0 ? [this.x - arka, this.x + on] : [this.x - on, this.x + arka];
    let y0 = this.y + y - yuk, y1 = this.y + y + yuk;
    let n = 0;
    for (const b of this.boslar) {
      let by = b.y + b.oy;
      if (b.x + b.hw > x0 && b.x - b.hw < x1 && by + b.hh > y0 && by - b.hh < y1) {
        d.vur(b, hasar * this.kombo_guc, false);
        n += 1;
        let hx = sinirla(this.x + yon * 40, Math.min(x0, x1), Math.max(x0, x1));
        hx = sinirla(b.x, hx - 40, hx + 40);
        let hy = sinirla(this.y + y - 8, by - b.hh, by + b.hh);
        d.patla(hx, hy, [255, 236, 160], 10 + Math.trunc(hasar * 0.2), 340, 6, 500, 0.4);
        d.halka(hx, hy, [255, 250, 220], 26 + hasar * 0.5, 0.18, 6);
        if (it && !(b.plan?.length > 0)) {
          b.g.vx += yon * it;
        }
      }
    }
    for (const c of this.fizik.cisimler.slice()) {
      if (c.can && (x0 - c.r < c.x && c.x < topla2(x1, c.r)) && (y0 - c.r < c.y && c.y < topla2(y1, c.r))) {
        this.kasa_vur(c, {x: c.x, y: c.y, vx: yon * 700, kir: kir + 1});
      }
    }
    if (sil) {
      d.mermi_sil(((m) => x0 - 14 < m.x && m.x < x1 + 14 && (y0 - 14 < m.y && m.y < y1 + 14)));
    }
    if (n) {
      this.vurus_say += n;
      this.vurus_say_t = 1.7;
      this.guc_bekle = Math.max(0, this.guc_bekle - 0.25);  // yakın dövüş gücü daha çabuk doldurur
      d.salla = Math.max(d.salla, 0.05 + Math.min(0.25, hasar * 0.003));
      efekt_sesi("yumruk", this.ses);
    }
    return n;
  }

  vurus_guncelle(dt) {
    let t;
    this.vurus_b -= dt;
    if (this.vurus_b <= 0) {  // vuruş sürerken kombo süresi işlemez
      this.dizi_t -= dt;
    }
    this.vurus_say_t -= dt;
    if (this.vurus_say_t <= 0) {
      this.vurus_say = 0;
    }
    if (this.hamle?.length > 0) {
      this.hamle[1] -= dt;
      if (this.hamle[1] <= 0) {
        this.hamle = null;
      }
    }
    if (this.kombo_yazi?.length > 0) {
      this.kombo_yazi[1] -= dt;
      if (this.kombo_yazi[1] <= 0) {
        this.kombo_yazi = null;
      }
    }
    for (const q of this.savrulma) {
      q[5] += dt;
    }
    this.savrulma = this.savrulma.filter(q => q[5] < q[6]);
    for (const q of this.seri.slice()) {  // sıraya konmuş vuruşlar
      q[0] -= dt;
      if (q[0] <= 0) {
        cikar(this.seri, q);
        q[1]();
      }
    }
    if (this.vurus_iste?.length > 0) {
      this.vurus_iste[1] -= dt;
      if (this.vurus_b <= 0) {
        t = this.vurus_iste[0]; this.vurus_iste = null;
        this.vurus_tusu(t);
      } else if (this.vurus_iste[1] <= 0) {
        this.vurus_iste = null;
      }
    }
  }

  /** (gecikme, iş) çiftlerini sıraya koyar */
  sirala(...isler) {
    for (const [t, f] of isler) {
      this.seri.push([t, f]);
    }
  }

  nisan() {
    return Math.atan2(this.d.my - this.y, this.d.mx - this.x);
  }

  yildiz_at(n, aci, yay, hasar, gudum = true, hiz = 620, r = 7, delici = false) {
    for (let k = 0, _kn = n; k < _kn; k++) {
      this.atis_et(this.x + this.bakis * 18, this.y - 12, aci + (k - (n - 1) / 2) * yay, hasar * this.kombo_guc, hiz, gudum, r, delici);
    }
  }

  /** etrafındaki herkese vurur */
  cevre(hasar, r, rk, it = 0, kir = 3) {
    this.yakin_vur(hasar, r, r * 0.8, r, it, kir, true);
    this.d.halka(this.x, this.y + 5, rk, r, 0.4, 14);
  }

  // --- her kombonun kendisi ---
  k_uclu() {
    this.hamle_yap(32, 0.28);
    this.govde.vx += this.bakis * 260;
    this.savur(-1.2, 0.8, 78, undefined, 0.26, 13);
    this.yakin_vur(28, 92, 60, 0, 420);
  }

  k_donen() {
    this.hamle_yap(34, 0.34, 2);
    this.savur(-Math.PI, Math.PI, 88, undefined, 0.32, 13);
    this.yakin_vur(34, 100, 64, 100, 260, 2, true);
  }

  k_aparkat() {
    this.hamle_yap(36, 0.4);
    this.govde.zipla(620);
    this.savur(1.3, -1.6, 84, [255, 220, 120], 0.3, 14);
    this.yakin_vur(36, 84, 90, 10, 120, 2, undefined, -24);
  }

  k_sarsan() {
    this.hamle_yap(37, 0.3);
    this.govde.zipla(300);
    this.sirala([0.24, this._sars.bind(this)]);
  }

  _sars() {
    this.hamle_yap(30, 0.2);
    for (const yon of [-1, 1]) {
      for (let k = 1; k < 5; k++) {
        this.fizik.moloz(this.x + yon * k * 52, ZEMIN - 8, 2, YER[this.fon_e], 420, 10);
      }
    }
    this.d.patla(this.x, ZEMIN - 6, [255, 190, 110], 34, 460, 8, 700);
    this.d.halka(this.x, ZEMIN - 10, [255, 200, 120], 230, 0.45, 16);
    this.d.salla = Math.max(this.d.salla, 0.4);
    this.yakin_vur(40, 230, 70, 230, 0, 3, undefined, 20);
    efekt_sesi("patla", this.ses);
  }

  k_firtina() {
    this.vurus_b = 0.42;
    for (let k = 0; k < 6; k++) {
      this.sirala([k * 0.065, (() => this._hizli(k))]);
    }
  }

  _hizli(k) {
    this.hamle_yap(32 + mod(k, 2), 0.09);
    this.savur(-0.5 + mod(k, 3) * 0.3, 0.3 - mod(k, 2) * 0.5, 70 + k * 4, undefined, 0.14);
    this.yakin_vur(8, 88, 56);
  }

  k_isik() {
    this.hamle_yap(32, 0.3);
    this.yildiz_at(1, this.nisan(), 0, 58, false, 780, 22, true);
    this.d.halka(this.x + this.bakis * 36, this.y - 10, [255, 250, 200], 60, 0.25, 9);
  }

  k_kasirga() {
    this.vurus_b = 0.5;
    this.hamle_yap(34, 0.5, 4);
    this.govde.vx = this.bakis * 430; this.kilit_t = 0.42; this.kilit_yon = this.bakis;
    for (let k = 0; k < 4; k++) {
      this.sirala([k * 0.11, this._dondur.bind(this)]);
    }
  }

  _dondur() {
    this.savur(-Math.PI, Math.PI, 84, undefined, 0.2, 11);
    this.yakin_vur(13, 92, 62, 92, 60, 1, true);
  }

  k_yildizlar() {
    this.hamle_yap(36, 0.32);
    this.yildiz_at(5, -Math.PI / 2, 0.5, 13);
  }

  k_kozmik() {
    this.hamle_yap(36, 0.5);
    this.agir = Math.max(this.agir, 0.28);
    this.odak = [0.4, this.x + this.bakis * 60, this.y, 1.3];
    this.sirala([0.1, this._kozmik.bind(this)]);
  }

  _kozmik() {
    let c = acik(renk(KARAKTER[this.kostum][4]), 0.3);
    this.cevre(120, 190, ALTIN, 700, 5);
    this.d.halka(this.x, this.y, c, 250, 0.6, 22);
    this.d.patla(this.x, this.y, c, 90, 620, 10);
    this.d.patla(this.x, this.y, ALTIN, 40, 420, 8);
    this.d.salla = Math.max(this.d.salla, 0.5);
    efekt_sesi("patla", this.ses);
  }

  k_ejder() {
    this.hamle_yap(32, 0.45);
    this.vurus_b = 0.4;
    let a = this.nisan();
    for (let k = 0; k < 3; k++) {
      this.sirala([k * 0.09, ((a) => () => this.yildiz_at(5, a, 0.16, 7, false, 640, 9))(a)]);
    }
    this.d.patla(this.x + this.bakis * 34, this.y - 8, [255, 130, 40], 28, 320, 8);
  }

  k_havauclu() {
    this.vurus_b = 0.34;
    this.govde.vy = -170;
    for (let k = 0; k < 3; k++) {
      this.sirala([k * 0.1, (() => this._hizli(k + 1))]);
    }
    this.yakin_vur(14, 92, 64);
  }

  k_degirmen() {
    this.vurus_b = 0.45;
    this.govde.vy = -260;
    this.takla_at(this.bakis, 0.45);
    for (let k = 0; k < 3; k++) {
      this.sirala([k * 0.13, (() => [this.savur(-Math.PI, Math.PI, 80, undefined, 0.18, 11), this.yakin_vur(15, 90, 80, 90, 40, 1, true)])]);
    }
  }

  k_yukselen() {
    this.egik = false;
    this.hamle_yap(36, 0.42);
    this.govde.zipla(720);
    this.super_t = 0.4;
    this.savur(1.4, -1.7, 86, [255, 200, 90], 0.32, 15);
    this.yakin_vur(26, 80, 96, 10, 60, 2, undefined, -30);
  }

  k_supurme() {
    this.hamle_yap(39, 0.3);
    this.savur(1.3, -0.1, 96, undefined, 0.24, 11);
    this.yakin_vur(22, 108, 30, 30, 240, 3, true, 28);
  }

  k_kesik() {
    this.hamle_yap(32, 0.24);
    this.savur(0.9, -0.9, 104, [150, 240, 255], 0.3, 15);
    this.yakin_vur(32, 118, 54, 0, 260, 3, true, 14);
  }

  k_celme() {
    this.kay_t = 0; this.govde.serbest = false;
    this.hamle_yap(39, 0.16);
    this.yakin_vur(26, 104, 46, 20, 160, 2, undefined, 16);
    this.govde.zipla(680);
    this.super_t = 0.3;
    this.takla_at(this.bakis, 0.5);
  }

  k_omuz() {
    this.hamle_yap(33, 0.28);
    this.govde.vx = this.bakis * 700;
    this.savur(-0.8, 0.8, 72, [255, 210, 130], 0.24, 15);
    this.yakin_vur(34, 100, 58, 0, 520, 3);
  }

  k_simsek() {
    this.hamle_yap(32, 0.28);
    this.savur(-0.4, 0.4, 120, [170, 220, 255], 0.26, 16);
    this.yakin_vur(36, 150, 58, 0, 300, 3, true);
    let isik_x = this.x + this.bakis * 150;
    this.d.halka(isik_x, this.y - 8, [170, 220, 255], 70, 0.25, 10);
  }

  k_golge() {
    let b;
    b = en_kucuk(this.boslar, (b) => Math.abs(b.x - this.x), null);
    this.hamle_yap(34, 0.32);
    if (dolu(b) && uzunluk(b.x - this.x, b.y - this.y) < 430) {
      let c = acik(renk(KARAKTER[this.kostum][4]), 0.3);
      this.d.patla(this.x, this.y, c, 26, 260, 7, 0);
      let yon = b.x > this.x ? 1 : -1, g = this.govde;
      g.x = sinirla(b.x + yon * (b.hw + 44), 30, this.dunya_en - 30);
      g.ay = Math.min(ZEMIN, Math.max(TAVAN, b.y + b.oy + 40));
      g.vx = 0; g.vy = -120; g.serbest = false; g.cekim = 1; this.siyril = 0;
      this.x = g.x; this.y = g.ay - KAHRAMAN_AYAK; this.bakis = -yon; this.kac_t = 0.25;
      this.d.patla(this.x, this.y, c, 26, 260, 7, 0);
    }
    this.savur(1.1, -1.1, 92, undefined, 0.28, 14);
    this.yakin_vur(40, 110, 70, 0, 200, 2);
  }

  k_taklayildiz() {
    this.yildiz_at(3, this.nisan(), 0.2, 15, false, 820, 7);
  }

  k_salto() {
    this.takla_t = 0;
    this.hamle_yap(37, 0.34);
    this.govde.vx = this.bakis * 380; this.govde.vy = 160;
    this.savur(-1.8, 1.2, 92, [255, 220, 120], 0.3, 15);
    this.yakin_vur(38, 100, 74, 10, 300, 3);
  }

  k_duvardalga() {
    this.hamle_yap(32, 0.3);
    this.yildiz_at(1, this.nisan(), 0, 40, false, 700, 26, true);
    this.d.halka(this.x, this.y, [190, 230, 255], 90, 0.3, 10);
  }

  k_roket() {
    let a = this.nisan(), g = this.govde;
    g.carpti = false; this.roket_t = 0.42; this.roket_a = a; this.roket_v = new Set();
    this.takla_t = 0; this.kac_t = 0.3;
    g.serbest = true; g.cekim = 0;
    this.hamle_yap(37, 0.42);
  }

  roket_guncelle(dt) {
    let g = this.govde;
    this.roket_t -= dt;
    g.vx = Math.cos(this.roket_a) * 980; g.vy = Math.sin(this.roket_a) * 980;
    this.d.parca(this.x, this.y, -g.vx * 0.2, -g.vy * 0.2, 0.35, [255, 170, 70], 13);
    let vurdu = false;
    for (const b of this.boslar) {
      if (Math.abs(b.x - this.x) < b.hw + 34 && Math.abs(b.y + b.oy - this.y) < b.hh + 34) {
        vurdu = true;
      }
    }
    if (vurdu || this.roket_t <= 0 || g.carpti || g.yerde && this.roket_a > 0) {
      this.roket_t = 0; g.serbest = false; g.cekim = 1;
      if (vurdu) {
        this.cevre(46, 96, [255, 190, 90], 300);
        this.d.patla(this.x, this.y, [255, 170, 70], 40, 420, 8);
        g.vx = -Math.cos(this.roket_a) * 240; g.vy = -420;
        this.temas_t = Math.max(this.temas_t, 0.5);
        this.takla_at(-this.bakis, 0.45);
      } else {
        g.vx = g.vx * 0.4; g.vy = g.vy * 0.3;
      }
    }
  }

  k_goktasi() {
    this.dalis = {yon: this.bakis, y: this.y};
    this.takla_t = 0;
    this.hamle_yap(37, 0.8);
  }

  dalis_bitti() {
    let yuk = Math.max(0, this.y - this.dalis.y);  // ne kadar yüksekten, o kadar güçlü
    this.dalis = null; this.govde.serbest = false; this.govde.vx = 0;
    this.hamle_yap(30, 0.22);
    this.cevre(34 + Math.min(40, yuk * 0.14), 130, [255, 170, 80], 300, 4);
    this.d.patla(this.x, this.govde.ay - 6, [255, 140, 60], 44, 480, 9, 700);
    this.fizik.moloz(this.x, this.govde.ay - 8, 9, YER[this.fon_e], 480, 11);
    this.d.salla = Math.max(this.d.salla, 0.35);
    this.temas_t = Math.max(this.temas_t, 0.3);
    efekt_sesi("patla", this.ses);
  }

  savrulma_ciz() {
    for (const [x, y, a0, a1, r, t, omur, rk, yon, w] of this.savrulma) {
      let p = t / omur;
      let n = Math.max(5, Math.trunc(Math.abs(a1 - a0) * 5));
      let son = null;
      for (let k = 0, _kn = n + 1; k < _kn; k++) {
        let u = k / n;
        if (u > Math.min(1, p * 2.6)) {
          break;
        }
        let a = a0 + (a1 - a0) * u;
        let q = [x + Math.cos(a) * r * yon, y + Math.sin(a) * r * (Math.abs(a1 - a0) < 5 ? 0.8 : 0.42)];
        if (son?.length > 0) {
          isik_cizgi(son, q, w * (0.35 + 0.65 * u) * (1 - p * 0.6), hdr(rk, 1.5 * (1 - p)), 0.7);
        }
        son = q;
      }
    }
  }

  kombo_hud() {
    if (this.vurus_say > 1) {
      let k = 1 + Math.max(0, this.vurus_say_t - 1.55) * 3;
      yaz(`${this.vurus_say} VURUŞ!`, 104, 168, [255, 214, 90], Math.trunc(27 * k), undefined, true);
    }
    if (this.dizi && this.dizi_t > 0 && this.durum === "oyun") {
      for (const [i, h] of sirali(dizi(this.dizi))) {
        let x = 104 + (i - (this.dizi.length - 1) / 2) * 25;
        Ciz.circle(ekran, h === "F" ? [200, 70, 60] : [60, 110, 210], [x, 200], 11);
        yaz(h, x, 200, BEYAZ, 13, undefined, true);
      }
    }
    if (this.kombo_yazi?.length > 0) {
      let [m, t] = this.kombo_yazi;
      yaz(m, 500, 186, [255, 236, 150], Math.trunc(30 + Math.max(0, t - 0.95) * 90), undefined, true);
    }
  }

  /** fizikten sonra: konumlar, iniş tozu, adımlar */
  govdeleri_esitle(dt) {
    let g = this.govde;
    this.x = g.x; this.y = g.ay - KAHRAMAN_AYAK;
    if (g.inis) {
      this.ezilme = Math.min(0.2, g.inis / 5200);
      for (let _i = 0, _in = Math.trunc(g.inis / 110); _i < _in; _i++) {
        this.d.parca(this.x + rast.uniform(-14, 14), g.ay - 3, rast.uniform(-150, 150), rast.uniform(-90, -10), 0.4, [170, 160, 160], 6, 200);
      }
      if (g.inis > 500) {
        efekt_sesi("inis", this.ses);
      }
      g.inis = 0;
    }
    this.ezilme *= Math.max(0, 1 - 9 * dt);
    if (this.siyril_t <= 0 && !(this.hamle?.length > 0) && this.roket_t <= 0) {  // vuruş sürerken yön değişmez
      this.bakis = this.d.mx >= this.x ? 1 : -1;
    }
    this.yuruyor = g.yerde && Math.abs(g.vx) > 25 && !this.egik && this.kay_t <= 0;
    this.adim = this.yuruyor ? mod(this.adim + g.vx * this.bakis * dt / 15, 8) : 0;
    if (this.yuruyor && Math.random() < 0.3) {
      this.d.parca(this.x, g.ay - 3, -g.vx * 0.15, rast.uniform(-50, 0), 0.3, [150, 140, 150], 5);
    }
    for (const b of this.boslar) {
      g = b.g;
      b.x = g.x; b.y = g.ay - b.boy * AYAK;
      b.yon = this.x > b.x ? 1 : -1;
      b.adim = g.yerde && Math.abs(g.vx) > 20 ? mod(b.adim + g.vx * b.yon * dt / (b.boy * 0.14), 8) : 0;
      if (g.inis) {
        if (g.inis > 500) {
          this.d.salla = Math.max(this.d.salla, 0.18);
          this.d.patla(b.x, g.ay - 4, [170, 160, 160], 14, 260, 7, 300, 0.5);
          efekt_sesi("inis", this.ses);
        }
        g.inis = 0;
      }
    }
  }

  /** zıplayıp ezme / üstüne dalma hamleleri */
  boss_plan(b, dt) {
    let hiz;
    let p = b.plan, g = b.g;
    let tempo = ZORLUK[this.zorluk][3];
    p.t -= dt * tempo;
    let no = b.i;
    if (p.tur === "zipla") {
      if (p.t > 0) {
        g.istek = 0; b.poz = 0.1;
        return;
      }
      if (!al(p, "havada")) {
        p.havada = true; hiz = 1040;
        let sure = hiz / YERCEKIMI + Math.sqrt(hiz * hiz / (1.25 * YERCEKIMI ** 2));
        g.serbest = true;
        g.vx = sinirla((this.x + this.govde.vx * 0.25 - b.x) / sure, -900, 900);
        g.zipla(hiz);
        efekt_sesi("zipla", this.ses);
      } else if (g.yerde) {
        g.serbest = false; g.vx = 0; b.plan = null;
        if (g.ustunde) new Saldiri(this, b, no).halka();
        else new Saldiri(this, b, no).sok(b.x, 1 + (b.lvl > 4) + b.ofke);
        this.d.salla = Math.max(this.d.salla, 0.4);
        this.d.patla(b.x, g.ay - 5, b.renk, 34, 420, 9, 700);
        this.fizik.moloz(b.x, g.ay - 8, 9, YER[this.fon_e], 480, 12);
        efekt_sesi("patla", this.ses);
      }
    } else {
      if (p.t > 0) {
        g.vx = 0; g.vy = 0; b.poz = 0.1;
        if (!("cizildi" in p)) {
          let a = Math.atan2(p.y - b.y, p.x - b.x);
          Object.assign(p, {cizildi: true, a: a, yol: uzunluk(p.x - b.x, p.y - b.y) + 60});
          this.tehlikeler.push({bicim: "iz", uyari: p.t / tempo, sure: 0.05, h: 0, renk: b.renk, t: 0, vurdu: true, a: [b.x, b.y], b: [p.x, p.y]});
        }
        return;
      }
      hiz = (1050 + b.lvl * 30) * tempo;
      g.vx = Math.cos(p.a) * hiz; g.vy = Math.sin(p.a) * hiz;
      p.yol -= hiz * dt;
      this.d.parca(b.x, b.y, 0, 0, 0.3, b.renk, 16);
      if (p.yol <= 0 || g.ay >= ZEMIN - 1) {
        b.plan = null;
        g.vx = g.vy = 0;
        let s = new Saldiri(this, b, no);
        if (g.ay > ZEMIN - 60) {
          s.sok(b.x, 1 + (b.lvl > 5));
          this.fizik.moloz(b.x, ZEMIN - 8, 8, YER[this.fon_e], 440, 11);
        } else {
          s.halka();
        }
        this.d.salla = Math.max(this.d.salla, 0.35);
        efekt_sesi("patla", this.ses);
      }
    }
  }

  /** yerdekiler koşar ve zıplar, uçanlar süzülür */
  boss_yuru(b, dt) {
    let yan;
    let g = b.g, f = b.faz, h = b.hareket;
    let ex = this.ekstrem(), hizli = b.ofke ? 1.25 : 1;
    b.hedef_t -= dt;
    if (h === "isinlan" && !ex) {
      b.isinla -= dt;
      if (b.isinla <= 0) {
        b.isinla = Math.max(1.7, 3.6 - b.lvl * 0.16) / hizli;
        this.d.patla(b.x, b.y, b.renk, 30, 280, 7, 0);
        yan = this.x < W / 2 ? 1 : -1;
        g.x = sinirla(this.x + yan * rast.randint(300, 520), 80, W - 80);
        if (b.ucan) {
          g.ay = rast.randint(170, 330) + b.boy * AYAK;
        }
        b.hedef = g.x; g.vx = 0;
        this.d.patla(g.x, g.ay - b.boy * AYAK, b.renk, 30, 280, 7, 0);
        this.d.halka(g.x, g.ay - b.boy * AYAK, b.renk, b.boy * 0.6);
      }
    }
    if (b.ucan) {
      yan = this.x < 440 ? 1 : this.x > 560 ? -1 : b.x > this.x ? 1 : -1;
      let [ox, oy] = ex ? [b.x0 + Math.sin(f * 1.3) * 60, b.y0 + Math.sin(f * 1.9) * 40] : al({takip: [sinirla(this.x + yan * 430, 90, W - 90) + Math.sin(f * 1.3) * 70, sinirla(this.y - 90, 150, 330) + Math.sin(f * 2.1) * 40], sekiz: [500 + yan * 270 + Math.sin(f * 1.1) * 130, 240 + Math.sin(f * 2.2) * 100], salin: [500 + yan * 320 + Math.sin(f * 2.3) * 60, 240 + Math.sin(f * 1.2) * 120]}, h, [b.hedef, g.ay - b.boy * AYAK + Math.sin(f * 4) * 12]);
      let en = (260 + b.lvl * 22) * hizli;
      g.vx += sinirla(sinirla((ox - b.x) * 3, -en, en) - g.vx, -1500 * dt, 1500 * dt);
      g.vy += sinirla(sinirla((oy - b.y) * 3, -en, en) - g.vy, -1500 * dt, 1500 * dt);
      return;
    }
    if (b.hedef_t <= 0) {  // yeni durulacak yer: oyuncudan orta mesafe
      b.hedef_t = rast.uniform(0.9, 2.0);
      if (ex) {
        b.hedef = b.x0 + rast.randint(-50, 50);
      } else {
        let u = al({takip: [190, 380], salin: [260, 480], sekiz: [220, 460]}, h, [300, 520]);
        yan = b.x > this.x ? 1 : -1;
        if (!(80 < this.x + yan * u[0] && this.x + yan * u[0] < W - 80)) {
          yan = -yan;
        }
        b.hedef = sinirla(this.x + yan * rast.randint(...u), 80, W - 80);
      }
    }
    let fark = b.hedef - b.x;
    g.istek = Math.abs(fark) < 14 ? 0 : (150 + b.lvl * 16) * hizli * (fark > 0 ? 1 : -1);
    b.zip_t -= dt;
    let tehdit = this.atis.slice(-4).some(t => Math.abs(t.x - b.x) < 190 && Math.abs(t.y - b.y) < 60);
    if (g.yerde && b.zip_t <= 0 && (tehdit && Math.random() < 0.02 + b.lvl * 0.012 || Math.random() < dt * 0.35)) {
      b.zip_t = Math.max(1.0, 2.8 - b.lvl * 0.15);
      g.zipla(rast.randint(620, 860));
    }
  }

  boss_guncelle(dt) {
    for (const b of this.boslar) {
      let g = b.g;
      b.poz = Math.max(0, b.poz - dt);
      g.don = 17 in this.buff;
      if (g.don) {
        continue;
      }
      if (b.sersem > 0) {
        b.sersem -= dt;
        g.istek = 0; g.serbest = false; b.plan = null;
        if (b.ucan) {
          g.vx = g.vy = 0;
        }
        continue;
      }
      b.faz += dt;
      if (!b.ofke && b.can < b.maks * 0.5) {  // ikinci aşama
        this.odak = [0.75, b.x, b.y, 1.4];
        Konus.de(rast.choice(LAF_OFKE), Konus.boss(b.n), 1);
        Kol.titre(0.7, 0.5);
        b.ofke = true; this.agir = 0.75; this.yazi = ["ÖFKELENDİ!", b.renk, 1.4];
        this.d.halka(b.x, b.y, b.renk, 420, 0.7, 22);
        this.d.patla(b.x, b.y, b.renk, 70, 560, 10);
        this.d.salla = Math.max(this.d.salla, 0.4);
        efekt_sesi("gelis", this.ses);
      }
      if (dolu(b.plan)) {
        this.boss_plan(b, dt);
      } else {
        this.boss_yuru(b, dt);
        b.bekle -= dt;
      }
      let tempo = ZORLUK[this.zorluk][3] * (b.ofke ? 1.2 : 1);
      if (b.ek_t > 0) {
        b.ek_t -= dt;
        if (b.ek_t <= 0) {
          ozellik(new Saldiri(this, b, b.i), rast.choice(HAFIF))();
        }
      }
      if (b.bekle <= 0) {
        let no = mod(b.i, b.sira.length);
        ozellik(new Saldiri(this, b, no), b.sira[no])();
        b.i += 1;
        b.poz = 0.5;
        b.bekle = this.ekstrem() ? rast.uniform(3.2, 5.5) : Math.max(1.15, 1.75 - b.lvl * 0.055) / tempo;
        if (!this.ekstrem() && Math.random() < b.lvl * 0.03 + b.ofke * 0.15) {
          b.ek_t = 0.5;
        }
      }
      if (["tanri", "kayra"].includes(this.mod)) {  // ekstra zor: ikinci saldırı dalgası
        b.ikinci -= dt;
        if (b.ikinci <= 0) {
          b.ikinci = 4.4 - this.zorluk * 0.5;
          ozellik(new Saldiri(this, b, b.i), ["nisan", "yelpaze", "halka", "takip"][mod(b.i, 4)])();
        }
      }
    }
  }

  /** bossun gövdesine değmek de acıtır */
  temas(dt) {
    this.temas_t -= dt;
    if (this.temas_t > 0 || this.dokunulmaz()) {
      return;
    }
    let [x, y, hw, hh] = this.kutu();
    for (const b of this.boslar) {
      if (Math.abs(x - b.x) < hw + b.hw * 0.8 && Math.abs(y - b.y - b.oy) < hh + b.hh * 0.88) {
        this.hasar_al((6 + b.lvl * 0.7) * this.hasar_carpani, (x > b.x ? 1 : -1) * 600);
        this.govde.vx = (x > b.x ? 1 : -1) * 430;
        this.temas_t = 0.7;
        break;
      }
    }
  }

  guncelle(dt) {
    let gercek = dt;
    this.acilis = Math.max(0, this.acilis - dt);
    if (this.agir > 0) {  // kısa ağır çekim
      this.agir -= dt;
      dt *= 0.3;
    }
    this.hizli_t = Math.max(0, this.hizli_t - dt);
    for (const q of this.izler) {
      q[4] -= dt;
    }
    this.izler = this.izler.filter(q => q[4] > 0).slice(-9);
    this.t += dt;
    let d = this.d;
    this.fare_hedefi();
    this.koru = Math.max(0, this.koru - dt);
    this.guc_bekle = Math.max(0, this.guc_bekle - dt);
    this.atis_bekle -= dt;
    this.ates_t -= dt;
    this.poz = Math.max(0, this.poz - dt);
    this.bs = this.bs.map(b => Math.max(0, b - dt));
    this.buff = Object.fromEntries(Object.entries(this.buff).filter(([k, v]) => v > dt).map(([k, v]) => [k, v - dt]));
    if (this.yazi?.length > 0) {
      this.yazi[2] -= dt;
      if (this.yazi[2] <= 0) {
        this.yazi = null;
      }
    }
    this.oyuncu_hareket(dt);
    this.boss_guncelle(dt);
    this.fizik.guncelle(dt);
    this.govdeleri_esitle(dt);
    d.kx = this.x; d.ky = this.y;
    d.carpan = this.carpan * (6 in this.buff ? 2 : 1);
    if (this.girdi()[3]) {
      this.ates_et();
    }
    this.temas(dt);
    this.atis_guncelle(dt);
    d.guncelle(dt);
    for (const c of this.fizik.cisimler.filter(c => c.vurus)) {
      c.vurus = 0;
      this.kasa_vur(c, {x: c.x, y: c.y, vx: 0, kir: 2});
    }
    this.ganimet_guncelle(dt);
    this.yatan_guncelle(dt);
    this.kasa_t -= dt;
    if (this.kasa_t <= 0 && !dolu(this.yol)) {  // savaş uzarsa gökten yeni kasa düşer
      this.kasa_t = rast.uniform(9, 14);
      if (toplam(this.fizik.cisimler.filter(c => c.can).map(c => 1)) < 3) {
        this.kasa_koy(rast.randint(120, W - 120), -40).w = rast.uniform(-2, 2);
      }
    }
    if (d.kalkan_iste) {
      this.koru = Math.max(this.koru, d.kalkan_iste); d.kalkan_iste = 0;
    }
    mermi_guncelle(this, dt);
    tehlike_guncelle(this, dt);
    let olen = this.boslar.filter(b => b.can <= 0);
    for (const b of olen) {
      d.patla(b.x, b.y, acik(b.renk, 0.2), 60, 520, 8, undefined, 1.4);
      d.patla(b.x, b.y, ALTIN, 26, 300, 6, undefined, 1.2);
      d.halka(b.x, b.y, BEYAZ, 240, 0.7, 20);
      d.salla = 0.6; this.agir = olen.length === this.boslar.length ? 1.5 : 0.4; this.odak = null;
      if (olen.length === this.boslar.length) {  // son darbe: ağır çekim, yakın plan
        this.odak = [1.5, b.x, Math.min(b.y + 30, 400), 1.6];
      }
      this.devril(b);
      this.fizik.moloz(b.x, b.y, 26, b.renk, 620, 13);
      if (this.fizik.karakterler.includes(b.g)) {
        cikar(this.fizik.karakterler, b.g);
      }
      efekt_sesi("patla", this.ses);
    }
    if (olen.length > 0) {
      dilim_ata(this.boslar, 0, this.boslar.length, this.boslar.filter(b => b.can > 0));
    }
    if (!(this.boslar.length > 0)) {
      if (!dolu(this.yol)) {
        this.yol_ac();
      }
    } else if (this.can <= 0) {
      if (this.zorluk === 0 && this.thor_hak) {
        this.thor_hak = false; this.thor_geldi = true;
        this.durum = "thor"; this.kare_t = 0; this.harf = 0; this.satirlar = THOR_SOZ.slice();
        efekt_sesi("gelis", this.ses);
        this.sakla();
      } else {
        this.yenildi();
      }
    }
    this.kamera(gercek);
    if (dolu(this.yol)) {
      this.yol_guncelle(dt);
    }
  }

  yenildi() {
    Konus.sus();
    Konus.nara(Konus.kahraman(this.kostum), 0.8, "uzun");
    this.say("olum");
    efekt_sesi("olum", this.ses);
    if (this.mod === "kayra") {
      this.yasak.push(this.kostum); this.hikaye_bitti();
      this.ilerleme = 1; this.xp = {}; this.stat = {}; this.thor_geldi = false;
      this.kostum = this.bedava(); this.kusam = [0, 1, 2, 22];
      this.mesaj = "Kayra hikayeyi sildi. Her şey baştan... o kahraman bir daha dönmeyecek."; this.durum = "sonuc";
    } else {
      this.durum = "kaybettin";
    }
    this.sakla();
  }

  kazandi() {
    efekt_sesi("kazan", this.ses);
    this.say("oldur");
    let anahtar = String(this.kostum);
    let eski = this.sv();
    this.xp[anahtar] = al(this.xp, anahtar, 0) + 150 + this.bolum * 10;
    this.mesaj = `Zafer! ${eleman(KARAKTER, this.kostum)[0]} seviye ${this.sv()}` + (this.sv() > eski ? "  (SEVİYE ATLADI!)" : "");
    this.durum = "sonuc";
    if (this.mod === "hikaye") {
      if (mod(this.bolum, 5) === 0) {
        this.say("bos");
      }
      this.ilerleme = Math.max(this.ilerleme, Math.min(30, this.bolum + 1));
      if (this.hikaye.acik) this.hikaye.bolum = Math.max(this.hikaye.bolum, Math.min(30, this.bolum + 1));
      if (this.bolum === 30) {
        this.konus(["Merhaba. Ben Yaratıcı Kayra. Seni bekliyordum.", "Otuz savaş, altı element... Her adımını izledim.", "Onları ben yarattım. Seni de.", "Şimdi sana iki seçenek sunacağım.", "Ya YOK EDİCİLİK gücünü alırsın...", "...ya da yok olursun, her şey biter ve oyun baştan başlar."], "secim");
      }
    } else if (this.mod === "extrem") {
      this.say("extrem");
      this.mesaj = "İLAHİ SAVAŞÇI açıldı!";
    } else if (this.mod === "tanri") {
      this.tanri += 1;
      if (this.tanri >= 15) {
        this.tanri = 0;
        this.say("tanri");
        this.mesaj = "TANRILARIN TANRISI açıldı!";
      }
    } else if (this.mod === "kayra") {
      this.hikaye_bitti();
      this.say("iyi");
      this.mesaj = "Herkes özgür. İYİ SON! Kayra'nın Mirası, yeni yetenek ve YARATICI MODU açıldı.";
    }
    this.sakla();
  }

  // ---------- konuşmalar ----------
  konus(satirlar, sonra) {
    this.satirlar = satirlar.slice(); this.sonra = sonra; this.harf = 0; this.durum = "diyalog";
  }

  ilerle() {
    if (this.harf < this.satirlar[0].length) {
      this.harf = this.satirlar[0].length;
      return;
    }
    al_cikar(this.satirlar, 0);
    this.harf = 0;
    if (!dolu(this.satirlar)) {
      if (this.sonra === "gecti") {
        this.kazandi();
      } else {
        this.durum = this.sonra;
      }
    }
  }

  thor_ilerle() {
    if (this.kare_t < 2.5) {
      return;
    }
    if (this.harf < this.satirlar[0].length) {
      this.harf = this.satirlar[0].length;
      return;
    }
    this.satirlar.shift();
    this.harf = 0;
    if (!(this.satirlar.length > 0)) {
      this.can = this.tavan(); this.carpan = 5; this.koru = 3; this.durum = "oyun";
      this.thor_tur = true;
      this.d.mermiler.length = 0;
      this.tehlikeler.length = 0;
      this.d.salla = 0.6;
    }
  }

  // =================================================================
  //                          SAVAŞ ÇİZİMİ
  // =================================================================
  // ---------- savaş çizimi ----------
  kahraman_ciz(s, x, y, boy = KAHRAMAN_BOY, golge = true) {
    let poz;
    let g = this.govde;
    let atis = this.poz > 0 || this.ates_t > 0;
    if (!g.yerde) {
      poz = atis ? 7 : g.vy < 60 ? 5 : 6;
    } else if (this.yuruyor) {
      poz = (atis ? 20 : 10) + mod(this.adim, 8);
    } else {
      poz = atis ? 4 : 0;
    }
    let ters = this.bakis < 0, donus = null, donme = 0, hy = 0;
    if (this.hamle?.length > 0) {  // yumruk, tekme, kombo karesi
      poz = this.hamle[0];
      if (this.hamle[3]) {  // dönen tekme: kendi ekseninde döner
        donme = (1 - this.hamle[1] / this.hamle[2]) * TAU * this.hamle[3] / 2;
      }
    } else if (this.kay_t > 0) {
      poz = 31; ters = this.kay_yon < 0;
    } else if (this.duvar_kay) {
      poz = 38; ters = this.duvar > 0;
    } else if (this.egik) {
      poz = 30;
    }
    if (this.yuvar_t > 0) {
      poz = 35; donus = this.takla_yon * (1 - this.yuvar_t / 0.42) * 400; hy = 14;
      ters = this.takla_yon < 0;
    } else if (this.takla_t > 0 && !(this.hamle?.length > 0)) {
      poz = 35; donus = this.takla_yon * (1 - this.takla_t / this.takla_sure) * 360;
    }
    let r = kahraman_sprite(this.kostum, boy, poz, ters);
    r.sahip = this; r.donme = donme;
    let ayak = y + boy * AYAK;
    if (golge) {
      let alt = Math.min(...[ZEMIN, ...this.fizik.platformlar.filter(p => p.left < x && x < p.right && ayak <= p.top + 2).map(p => p.top)]);
      siluet_ciz(s, r, x, alt, alt - ayak);
    }
    let e = g.yerde || this.ezilme < 0 ? this.ezilme : 0;
    let nefes = g.yerde && !this.yuruyor ? Math.sin(this.saat_t * 3) * 0.009 : 0;
    let sx = 1 + e, sy = 1 - e + nefes;
    let aci = this.siyril <= 0 ? g.vx * 0.018 : this.son_dx * 17;
    if ((donus != null || this.kay_t > 0 || this.roket_t > 0 || dolu(this.dalis)) && mod(Math.trunc(this.saat_t * 60), 3) === 0) {
      this.izler.push([x, y + hy, this.hayalet(r), donus || 0, 0.2]);
    }
    if (this.siyril > 0) {  // sıyrılırken ardında kalan hayaletler
      this.izler.push([x, y, this.hayalet(r), aci, 0.28]);
      sx = 1.12; sy = 0.93;
    }
    for (const q of this.izler) {
      let h = q[2].copy();
      [h.alfa, h.ek] = [q[4] * 1.6, renk(KARAKTER[this.kostum][4]).map(c => c / 255 * 0.8)];
      ekran.sprite(h, q[0], q[1], undefined, undefined, q[3]);
    }
    if (this.kizar > 0) {
      r = r.copy();
      r.ek = [0.75 * this.kizar / 0.16, 0.06, 0.06];
    }
    let zipz = this.yuruyor ? Math.abs(Math.sin(this.adim * Math.PI / 4)) * 4 : 0;
    let b = boy * AYAK * sy, a = radyan(aci);
    let k = 1.0;
    if (dolu(this.yol) && this.yol.cik > 0) {  // kapıdan geçerken küçülür
      k = Math.max(0.05, 1 - this.yol.cik * 0.9);
      ayak -= this.yol.cik * 60;
    }
    if (donus != null) {  // takla: gövde merkezinden döner
      return ekran.sprite(r, x, y + hy, 1, 1, donus, 0);
    }
    ekran.sprite(r, x + Math.sin(a) * b * k, ayak - Math.cos(a) * b * k - zipz, sx * k, sy * k, aci, 0);
  }

  /** o anki duruşun donmuş kopyası (hareket izi) */
  hayalet(r) {
    let h = r.copy(), k = this.k3;
    h.sahip = null;
    if (k) h.hayalet = {v: k.v.slice(), sal: k.sal, a: k.a, ruz: k.ruz};
    return h;
  }

  dusman_ciz(s, b) {
    let sx, sy;
    let x = b.x, y = b.y, boy = b.boy, g = b.g;
    let c = b.renk;
    let r = this.boss_resmi(b);
    siluet_ciz(s, r, x, ZEMIN, ZEMIN - g.ay);
    let ak = Math.max(0, Math.min(1, (toplam(c) / 765 - 0.45) / 0.4));  // açık renkli bosslar parıltıda kaybolmasın
    isik(x, y, boy * (0.8 + b.poz * 0.5), hdr(c, (0.2 + b.poz * 0.3) * (1 - 0.8 * ak)));
    if (ak) {
      r = r.copy();
      r.ton = esle(r.ton, [0.4, 0.3, 0.24]).map(([v, q]) => v * (1 - q * ak));
    }
    if (b.ofke) {  // ikinci aşama alevi
      for (let k = 0; k < 9; k++) {
        let p = mod(this.t * 1.6 + k / 9, 1);
        isik(x + Math.sin(k * 2.4 + this.t * 3) * boy * 0.26, y + boy * (0.38 - p * 0.95), boy * 0.2 * (1 - p) + 5, hdr(c, 1.5 * (1 - p)));
      }
    }
    if (b.vuruldu > 0) {
      r = r.copy();
      let v = b.vuruldu / 0.12 * 0.2 * (1 - 0.6 * ak);
      r.ek = [v, v * 0.95, v * 0.9];
    }
    sx = sy = 1 + Math.sin(this.saat_t * 2.4 + b.faz) * 0.006;
    let aci = 0;
    if (b.ucan) {
      aci = sinirla(g.vx * 0.022, -15, 15);
    } else if (dolu(b.plan) && b.plan.tur === "zipla" && g.yerde) {  // sıçramadan önce çömelir
      sx = 1.12; sy = 0.85;
    } else if (Math.abs(g.vx) > 20) {
      aci = sinirla(g.vx * 0.012, -7, 7);
    }
    if (b.poz > 0.3) {  // vuruş anında öne atılır
      aci += b.yon * (b.poz - 0.3) * 28;
    }
    ekran.sprite(r, x, y + boy * AYAK * (1 - sy), sx, sy, aci);
    if (b.poz > 0) {  // saldırı hazırlığı halkası
      Ciz.circle(ekran, [...hdr(c, 1.4), 255 * Math.min(1, b.poz * 2.4)], [x, y], boy * (0.3 + b.poz * 0.5), 3);
    }
    if (b.sersem > 0) {
      for (let k = 0; k < 3; k++) {
        let a = this.t * 6 + k * 2.1;
        Ciz.polygon(ekran, hdr(ALTIN, 1.3), yildiz_noktalari(x + Math.cos(a) * 34, y - boy * 0.42 + Math.sin(a) * 9, 8));
      }
    }
    if (this.ekstrem()) {
      Ciz.rect(ekran, [30, 20, 35], [x - 45, y - boy * 0.52, 90, 8], undefined, 4);
      Ciz.rect(ekran, c, [x - 45, y - boy * 0.52, 90 * Math.max(0, b.can) / b.maks, 8], undefined, 4);
    }
  }

  /** o an görünen kukla; isabet de tam bu gövdenin parçalarına bakar */
  boss_resmi(b) {
    let g = b.g;
    let poz = b.poz > 0 ? 4 : !b.ucan && !g.yerde ? g.vy < 0 ? 5 : 6 : b.adim ? 10 + mod(b.adim, 8) : 0;
    let r = boss_sprite(b.n, b.boy, poz, b.yon < 0);
    r.sahip = b;
    return r;
  }

  bossa_degdi(b, x, y, r) {
    if (Math.abs(x - b.x) > b.boy * 0.7 || Math.abs(y - b.y) > b.boy * 0.7) {
      return false;
    }
    return U3.degdi(b, this.boss_resmi(b), x, y, r);
  }

  /** sahnedeki ışık kaynakları (dünya koordinatı): x, y, yarıçap, renk */
  lambalar() {
    let c = renk(KARAKTER[this.kostum][4]);
    let L = [];
    for (const b of this.boslar) {
      L.push([b.x, b.y - 10, b.boy * (1.5 + b.poz), hdr(b.renk, 0.45 + b.poz * 0.6 + b.ofke * 0.35)]);
    }
    for (const m of this.d.mermiler.slice(0, 40)) {
      if (m.bekle <= 0) {
        L.push([m.x, m.y, 95 + m.r * 4, hdr(m.renk, 0.75)]);
      }
    }
    for (const t of this.atis.slice(-6)) {
      L.push([t.x, t.y, 110, hdr(c, 0.8)]);
    }
    for (const [x, y, rk, r, t, omur, ] of this.d.halkalar.slice(-5)) {
      L.push([x, y, 140 + r * 1.6, hdr(rk, 1.5 * (1 - t / omur))]);
    }
    for (const t of this.tehlikeler) {
      if (t.t >= t.uyari && ["dik", "daire", "diken"].includes(t.bicim) && t.x != null) {
        L.push([t.x, al(t, "y") || ZEMIN - 60, 260, hdr(t.renk, 1.2)]);
      }
    }
    for (const y of this.d.yetenekler) {
      L.push([ozellik(y, "x", this.x), ozellik(y, "y", this.y), y.ulti ? 380 : 260, y.c]);
    }
    for (const q of this.ganimet) {
      L.push([q.x, q.y, 100, hdr(GANIMET[q.tur][1], 0.8)]);
    }
    if (this.fon_e === 0) {
      L.push(...[120, 420, 700, 930].map(x => [x + Math.floor(this.kam / 280) * 280, ZEMIN + 40, 210, [130 + 35 * Math.sin(this.saat_t * 3 + x), 50, 12]]));
    }
    if (dolu(this.yol)) {
      L.push([this.yol.kapi, ZEMIN - 120, 360, hdr(this.kapi_renk(), 1.2)]);
    }
    return L;
  }

  savas_ciz(s = null, hud = true) {
    let b, c, k, q, r, x;
    let d = this.d, e = this.fon_e, tur = this.fon_tur;
    let [z, , ox, oy] = this.gor;
    if (d.salla > 0 && this.sarsinti && this.durum === "oyun") {
      let g = 1.5 + Math.min(0.6, d.salla) * 13;
      ox = ox + Math.sin(this.saat_t * 71) * g; oy = oy + Math.sin(this.saat_t * 93 + 1) * g * 0.7;
    }
    let gor = [z, z, ox, oy];
    let f = mod(this.saat_t, 5.3);
    let flas = e === 5 && tur < 6 ? Math.max(0, 1 - f * 4) : 0;
    let ortam = ORTAM[e].map(v => v / 200 + flas * 0.5);
    if (tur >= 10) ortam = ARENA3[tur - 4].ortam.map(v => v * 0.75 + 0.36);
    if (tur === 6) {
      ortam = [0.82, 0.74, 1.0];
    }
    let L = this.lambalar();
    let ozel = BOSLAR[this.ana_boss].renk.map(v => v / 255);
    M.duvar3 = this.dunya_en;
    M.sahne_basla(e, tur, this.kam, (this.x - this.kam - 500) * 0.09, gor, this.fizik.platformlar.map(p => [p.x, p.y, p.w, 0]), L, flas, 0.9, ozel, undefined, ortam);
    cisim_ciz.plat = this.fizik.platformlar;
    ekran.gorunum(1, 1, 0, 0);
    ortam_ciz(e, this.saat_t, ekran, tur);
    ekran.gorunum(...gor);
    if (flas > 0.5) {
      r = new Rastgele(Math.trunc(this.saat_t / 5.3));
      x = this.kam + r.randint(100, 900);
      yildirim([x, 0], [x + 60, 360], [170, 170, 255], 6, null, 26);
    }
    if (dolu(this.yol)) {
      kapi_ciz(this.yol.kapi, this.kapi_renk(), this.saat_t);
    }
    tehlike_ciz(this, ekran);
    for (q of this.yatan) {
      this.yatan_ciz(q);
    }
    for (c of this.fizik.cisimler) {
      cisim_ciz(ekran, c, e);
    }
    for (b of this.boslar) {
      this.dusman_ciz(ekran, b);
    }
    let hc = renk(KARAKTER[this.kostum][4]);
    if (this.hedef != null && this.kontrol === "fare") {
      Ciz.ellipse(ekran, [130, 255, 170], [this.hedef - 20, this.govde.ay - 5, 40, 12], 2);
    }
    this.kahraman_ciz(ekran, this.x, this.y);
    this.savrulma_ciz();
    if (this.hizli_t > 0 && this.yuruyor) {
      for (k = 0; k < 3; k++) {
        let yy = this.y - 26 + k * 26 + Math.sin(this.saat_t * 20 + k) * 4;
        isik_cizgi([this.x - this.bakis * 20, yy], [this.x - this.govde.vx * 0.16, yy], 5, [120, 255, 240], 0.5);
      }
    }
    if (this.thor_tur) {
      isik(this.x, this.y, 80, [60, 120, 200]);
      if (Math.random() < 0.15) {
        yildirim([this.x + rast.randint(-60, 60), this.y - 90], [this.x, this.y], [130, 190, 255], 3, null, 9);
      }
    }
    if (this.koru > 0) {  // yalnızca güçlerden gelen koruma
      r = 46 + Math.sin(this.saat_t * 20) * 2;
      Ciz.ellipse(ekran, [90, 170, 255, 46], [this.x - r, this.y - r * 1.2, r * 2, r * 2.4]);
      Ciz.ellipse(ekran, [150, 230, 330], [this.x - r, this.y - r * 1.2, r * 2, r * 2.4], 2.5);
    }
    if (15 in this.buff) {
      for (const yon of [-1, 1]) {
        ciz_orta(kahraman_sprite(this.kostum, 64, 0, this.bakis < 0), this.x + yon * 52, this.y + 19);
      }
    }
    for (q of this.ganimet) {
      ganimet_ciz(q, this.saat_t);
    }
    c = acik(hc, 0.25);
    for (const t of this.atis) {
      let h = uzunluk(t.vx, t.vy) || 1;
      let u = Math.min(0.055, 60 / h);
      isik_cizgi([t.x - t.vx * u, t.y - t.vy * u], [t.x, t.y], t.r * 2.1, c, 1.3, 1);
      Ciz.line(ekran, hdr(acik(c, 0.6), 1.6), [t.x - t.vx * u * 0.45, t.y - t.vy * u * 0.45], [t.x, t.y], t.r * 0.9);
    }
    if (this.ates_t > 0.15) {  // namlu parlaması
      isik(this.x + this.bakis * 32, this.y - 12, 24, hdr(c, 1.2));
    }
    d.ciz(ekran, false);
    mermi_ciz(this, ekran);
    let perde = null;
    let [px, py] = this.ekrana(this.x, this.y);
    if (dolu(this.yol) && this.yol.cik > 0.25) {
      perde = [px, py - 20, 900 * (1 - (this.yol.cik - 0.25) / 0.75) ** 1.7, this.kapi_renk()];
    } else if (this.acilis > 0) {
      perde = [px, py, 1250 * (1 - this.acilis / 0.7) ** 2, hc];
    }
    let soklar = d.soklar.map(([x, y, t, g]) => [...esle(this.ekrana(x, y), [W, H]).map(([a, b]) => a / b), t * 1.1, g * (1 - t / 0.6)]);
    let kz = this.kizar / 0.16;
    M.sahne_bitir([800 * z + ox + this.kam * z, 130 * z + oy], ZEMIN * z + oy, tur < 5 ? [0, 0.4, 0, 0, 0.42, 0.24][e] : 0.12, e === 0 && tur < 5 ? 1 : 0, soklar, 0.006 * kz + (this.agir > 0 ? 0.004 : 0), [0.16 * kz, 0, 0], perde, undefined, this.agir <= 0 || this.boslar.length > 0 ? 1.08 : 0.7);
    ekran.gorunum(...gor);
    d.sayi_ciz(ekran);
    if (this.hitbox) {
      this.hitbox_ciz(ekran);
    }
    if (dolu(this.yol)) {
      q = this.yatan.at(-1);
      if (q.soz && q.yerde && q.t < 9) {
        let m = Dil.kes(q.soz, (q.t - 1) * 30);
        if (m && !q.dedi) {
          q.dedi = true;
          Konus.de(q.soz, Konus.boss(q.n));
        }
        if (m) {
          const [L, b] = metin_sigdir(T_(q.soz), 626, [[17, 1], [17, 2], [15, 3]]), boy = 20 + L.length * 22, en = Math.max(...L.map(s => font(b).size(s.trimEnd())[0])) + 34, ust = ZEMIN - 136 - boy;
          x = sinirla(q.x, en / 2 + 10, W - en / 2 - 10);
          panel([x - en / 2, ust, en, boy], [8, 6, 18], 225, q.renk, 14);
          Ciz.polygon(ekran, q.renk, [[x - 9, ZEMIN - 137], [x + 9, ZEMIN - 137], [x, ZEMIN - 124]]);
          ilk_harfler(L, m.length).forEach((s, i) => { if (s) yaz_ham(s, x, ust + 21 + i * 22, BEYAZ, b); });
        }
      }
    }
    if (hud && this.ucabilir() && this.ucus < 1.55) {  // kanat enerjisi
      Ciz.rect(ekran, [20, 16, 34], [this.x - 24, this.y - 62, 48, 6], undefined, 3);
      Ciz.rect(ekran, [150, 220, 255], [this.x - 24, this.y - 62, 48 * Math.max(0, this.ucus) / 1.6, 6], undefined, 3);
    }
    ekran.gorunum(1, 1, 0, 0);
    if (hud) {
      this.serit_ciz(this.agir > 0 ? Math.min(1, this.odak == null ? Math.max(0, 1 - Math.abs(1 - (this.kam_z - 1) * 6)) : 1) : 0);
      if (this.yazi?.length > 0) {
        k = 1 + Math.max(0, this.yazi[2] - 1.15) * 5;
        yaz(this.yazi[0], 500, 150, acik(this.yazi[1], 0.3), Math.trunc(46 * k), undefined, true);
      }
      this.hud_ciz(ekran);
      this.kombo_hud();
      if (dolu(this.yol)) {
        this.yol_hud();
      }
    }
  }

  /** Ayarlar > Hitbox göster */
  hitbox_ciz(s) {
    let [x, y, hw, hh] = this.kutu();
    Ciz.rect(s, [90, 255, 120], [x - hw, y - hh, hw * 2, hh * 2], 2);
    for (const b of dizi(this.boslar)) {
      for (const pts of U3.parcalar(b, this.boss_resmi(b))) {
        Ciz.polygon(s, [255, 80, 80], pts, 1.2);
      }
      Ciz.rect(s, [255, 170, 60], [b.x - b.hw, topla2(b.y, b.oy) - b.hh, b.hw * 2, b.hh * 2], 1);
    }
    for (const m of dizi(this.d.mermiler)) {
      if (m.bekle <= 0) {
        Ciz.circle(s, [255, 240, 90], [m.x, m.y], m.r * 0.8, 1);
      }
    }
  }

  // ---------- gösterge ----------
  hud_kutu(i) {
    return i < 4 ? new Rect(136 + i * 146, 530, 140, 62) : new Rect(136 + 4 * 146, 530, 150, 62);
  }

  hud_ustunde(p) {
    return this.PAUSE.collidepoint(p) || aralik(5).some(i => this.hud_kutu(i).collidepoint(p));
  }

  cubuk(s, r, oran, rk, metin) {
    r = new Rect(r);
    Ciz.rect(s, [16, 12, 28], r, undefined, 8);
    if (oran > 0) {
      let ic = new Rect(r.x, r.y, Math.max(8, r.w * Math.min(1, oran)), r.h);
      Ciz.rect(s, rk, ic, undefined, 8);
      Ciz.rect(s, acik(rk, 0.35), [ic.x + 4, ic.y + 3, Math.max(0, ic.w - 8), 5], undefined, 3);
    }
    Ciz.rect(s, [210, 200, 240], r, 2, 8);
    yaz(metin, r.centerx, r.centery, BEYAZ, 15, undefined, true, undefined, undefined, s);
  }

  hud_ciz(s) {
    let isim, j, kalan, tam, tus;
    let ad = KARAKTER[this.kostum][0];
    panel([8, 8, 396, 66], undefined, undefined, undefined, undefined, undefined, s);
    ciz_orta(kahraman_sprite(this.kostum, 70, 0), 38, 43, s);
    yaz(`${ad}  ·  Sv ${this.sv()}`, 72, 13, ALTIN, 15, false, true, undefined, undefined, s);
    let oran = this.can / this.tavan();
    this.cubuk(s, [72, 40, 320, 24], oran, oran > 0.35 ? [60, 200, 100] : [230, 120, 40], `CAN  ${Math.trunc(this.can)}`);
    panel([596, 8, 396, 66], undefined, undefined, undefined, undefined, undefined, s);
    if (this.boslar.length > 0) {
      let b = this.boslar[0];
      isim = this.ekstrem() ? "ALTI ELEMENT EFENDİSİ" : BOSLAR[b.n].ad;
      yaz(isim, 608, 13, acik(b.renk, 0.2), 15, false, true, 300, undefined, s);
      let toplam_ = toplam(this.boslar.map(q => Math.max(0, q.can)));
      let maks = this.ekstrem() ? 6 * b.maks : b.maks;
      this.cubuk(s, [608, 40, 320, 24], toplam_ / maks, [220, 55, 80], String(Math.trunc(toplam_)));
      ciz_orta(boss_sprite(b.n, 66, 0), 962, 42, s);
    }
    let baslik = {hikaye: `BÖLÜM ${this.bolum}`, tanri: `TANRI ${this.tanri + 1}/15`, extrem: "EXTREM", kayra: "SON SAVAŞ", pvp: "1 vs 1", yaratici: "YARATICI"}[this.mod];
    yaz(baslik, 500, 20, BEYAZ, 17, undefined, true, undefined, undefined, s);
    let p = this.PAUSE;
    panel(p, p.collidepoint(fare_yeri()) ? [60, 45, 110] : [25, 20, 45], 220, [170, 160, 220], 8, undefined, s);
    for (const dx of [-7, 7]) {
      Ciz.rect(s, BEYAZ, [p.centerx + dx - 3, p.y + 8, 6, 18]);
    }
    if (this.thor_tur) {
      yaz("THOR'UN GÜCÜ: 5x HASAR", 500, 122, [140, 200, 255], 18, undefined, true, undefined, undefined, s);
    }
    if (dolu(this.buff)) {
      yaz(Object.entries(this.buff).map(([i, v]) => `${eleman(GUC, i)[0]} ${bicim(v, ".0f")}`).join("  "), 200, 122, [170, 255, 200], 15, undefined, undefined, undefined, undefined, s);
    }
    for (let i = 0; i < 5; i++) {
      let r = this.hud_kutu(i);
      let ulti = i === 3;
      let secili = this.kontrol === "fare" && this.secili === i;
      if (i < 4) {
        j = this.kusam[i];
        kalan = this.bs[i];
        tam = j >= 0 ? YET[j][2] * (ulti ? 1.6 : 1) : 1;
        isim = j >= 0 ? YET[j][0] : "boş";
        tus = Kumanda.ad("y" + (i + 1));
      } else {
        kalan = this.guc_bekle; tam = GUC[this.kostum][2];
        isim = GUC[this.kostum][0];
        tus = Kumanda.ad("guc");
      }
      let hazir = kalan <= 0;
      panel(r, ulti ? [70, 24, 40] : i < 4 ? [30, 24, 58] : [50, 40, 20], 230, secili ? BEYAZ : hazir ? ALTIN : [90, 80, 120], 10, secili ? 3 : 2, s);
      if (i < 4 && j >= 0) {
        s.blit(simge(j, 42), [r.x + 6, r.y + 5]);
      } else if (i === 4) {
        ciz_orta(kahraman_sprite(this.kostum, 52, 4), r.x + 26, r.y + 27, s);
      }
      yaz(isim, r.x + 52 + (r.w - 56) / 2, r.y + 17, hazir ? BEYAZ : GRI, 14, undefined, undefined, r.w - 56, undefined, s);
      let etiket = hazir ? "HAZIR" : `${bicim(kalan, ".0f")} sn`;
      yaz(etiket, r.x + 52 + (r.w - 56) / 2, r.y + 36, hazir ? [150, 255, 160] : [255, 170, 120], 14, undefined, true, undefined, undefined, s);
      if (this.kontrol === "wasd" || Kol.aktif) {
        yaz((ulti ? "ULTİ · " : "") + tus, r.x + 26, r.y + 53, ALTIN, 11, undefined, undefined, undefined, undefined, s);
      } else if (secili) {
        yaz("orta tık", r.x + 26, r.y + 53, ALTIN, 11, undefined, undefined, undefined, undefined, s);
      }
      Ciz.rect(s, hazir ? ALTIN : [120, 110, 190], [r.x + 52, r.y + 49, (r.w - 62) * (1 - Math.min(1, kalan / tam)), 6], undefined, 3);
    }
    if (this.t < 6 && this.durum === "oyun") {
      let T_ = (e) => Kumanda.ad(e);
      let ipucu = this.kontrol === "wasd" || Kol.aktif ? `Kutuları kır: can, güç ya da BOMBA!  ·  ${T_("sol")}/${T_("sag")}: yürü  ·  ${T_("zipla")}: zıpla${this.ucabilir() ? " (basılı tut: uç)" : ""}  ·  ${T_("asagi")}: hızlı düş  ·  ${T_("egil")}: eğil  ·  ${T_("siyril")}: sıyrıl  ·  ${T_("yumruk")}: yumruk  ·  ${T_("tekme")}: tekme  ·  ${T_("ates")}: ateş  ·  ${T_("guc")}: güç` : "Sağ tık: yürü (yukarısına tıkla: zıpla)  ·  Sol tık: ateş  ·  Tekerlek: yetenek seç  ·  Orta tık: kullan";
      panel([120, 82, 760, 26], undefined, 190, undefined, undefined, undefined, s);
      yaz(ipucu, 500, 95, [230, 230, 255], 14, undefined, undefined, 745, undefined, s);
    }
    let [mx, my] = fare_yeri();
    if (!this.hud_ustunde([mx, my]) && this.durum === "oyun") {
      Ciz.circle(s, BEYAZ, [mx, my], 13, 2);
      Ciz.circle(s, [255, 90, 90], [mx, my], 3);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        Ciz.line(s, [255, 90, 90], [mx + dx * 9, my + dy * 9], [mx + dx * 21, my + dy * 21], 2);
      }
    }
  }

  // =================================================================
  //                             SAHNELER
  // =================================================================
  giris_baslat() {
    let b = BOSLAR[this.boslar[0].n];
    this.durum = "giris"; this.kare_t = 0; this.asama = 0; this.harf = 0; this.bekledi = 0;
    this.satirlar = [KARAKTER[this.kostum][6]];
    if (this.ekstrem()) {
      this.dusman_satir = ["Altı efendinin hepsi burada. Kaçacak yerin yok!"];
    } else {
      this.dusman_satir = [...b.tur < 4 ? [rast.choice(DIYALOG)] : [], ...b.soz];
    }
    efekt_sesi("gelis", this.ses);
  }

  giris_sonraki() {
    Konus.sus();
    if (this.asama < 2 && this.satirlar.length > 1) {
      this.satirlar.shift();
    } else {
      this.asama += 1;
      this.kare_t = 0;
      if (this.asama === 1) {
        this.satirlar = this.dusman_satir.slice();
        efekt_sesi("gelis", this.ses);
      } else if (this.asama === 2) {
        efekt_sesi("patla", this.ses);
        Kayitli.cal(Konus.kahraman(this.kostum), "uzun", 0.85, 1);
      } else {
        this.durum = "oyun";
      }
    }
    this.harf = 0; this.bekledi = 0;
  }

  giris_tik() {
    if (this.asama === 2) {
      this.giris_sonraki();
    } else if (this.harf < this.satirlar[0].length) {
      this.harf = this.satirlar[0].length;
    } else {
      this.giris_sonraki();
    }
  }

  giris_guncelle(dt) {
    this.kare_t += dt;
    this.isinma.next();
    if (this.asama === 2) {
      if (this.kare_t > 1.1) {
        this.giris_sonraki();
      }
      return;
    }
    if (this.kare_t > 0.7) {
      if (this.harf === 0) {
        Konus.de(this.satirlar[0], this.asama === 0 ? Konus.kahraman(this.kostum) : Konus.boss(this.boslar[0].n));
      }
      let once = Math.trunc(this.harf);
      this.harf = Math.min(this.satirlar[0].length, this.harf + 38 * dt);
      if (Math.trunc(this.harf) !== once && mod(Math.trunc(this.harf), 3) === 0 && !Konus.mesgul()) {
        efekt_sesi("harf", this.ses);
      }
    }
    if (this.harf >= this.satirlar[0].length) {
      this.bekledi += dt;
      if (this.bekledi > (Konus.acik() ? 0.6 : 1.6) && !Konus.mesgul()) {
        this.giris_sonraki();
      }
    }
  }

  serit() {
    this.serit_ciz(1);
  }

  /** metin: şu ana kadar yazılan bölüm, tam: cümlenin bütünü (satırlar ona göre bölünür) */
  konusma_kutusu(ad, rk, metin, y = 412, tam = metin) {
    panel([110, y, 780, 112], [8, 6, 18], 230, rk, 14, 3);
    const ters = SAGDAN.test(tam), sag = (s, b, k) => ters ? 866 - font(b, k).size(s)[0] : 134;
    yaz(ad, sag(T_(ad), 19, true), y + 12, rk, 19, false, true);
    const [L, b] = metin_sigdir(tam, 730, KUTU_BOY), cok = L.length > 2;
    ilk_harfler(L, metin.length).forEach((s, i) => { if (s) yaz_ham(s, sag(s, b), y + (cok ? 39 : 46) + i * (cok ? 23 : 27), BEYAZ, b, false, false, 734); });
  }

  giris_ciz() {
    let a, boy, ez, g, kx, r, s_, x, y;
    let t = this.kare_t;
    let k = KARAKTER[this.kostum];
    let hc = acik(renk(k[4]), 0.15);
    let b = BOSLAR[this.boslar[0].n];
    let bc = b.renk, e = this.fon_e;
    let p = Math.min(1, t / 0.6);
    let yumusak = 1 - (1 - p) ** 3;
    let YER_ = 404;
    if (this.asama === 0) {  // kahraman gökten iner
      this.sinema(e, this.fon_tur, YER_, 1.5 + Math.min(t, 8) * 0.02, bc, [[300, 240, 520, hdr(hc, 1.1)]], 0.62, -t * 5, 0.5 < t && t < 0.8 ? 7 : 0);
      boy = 330;
      x = 300; y = -220 + (YER_ - boy * AYAK + 220) * Math.min(1, t / 0.55) ** 2;
      for ([g, s_] of [[230, 0.25], [130, 0.4], [50, 0.8]]) {  // ışık sütunu
        isik_cizgi([x, -80], [x, 380], g * Math.max(0.12, 1 - t * 0.55), hdr(hc, 1.2), s_);
      }
      if (p >= 1) {
        r = (t - 0.55) * 620;
        if (r < 560) {
          Ciz.ellipse(ekran, [...hdr(acik(hc, 0.5), 1.4), 255 * (1 - r / 560)], [x - r, YER_ - r * 0.16, r * 2, r * 0.32], 9 - r / 70);
        }
      }
      Ciz.golge(ekran, x, YER_ + 4, 105 * yumusak, 14, 0.8);
      ez = t > 0.55 ? Math.max(0, 0.16 - Math.abs(t - 0.62)) : -0.05;
      g = kahraman_sprite(this.kostum, boy, t < 0.55 ? 6 : t > 1 ? 4 : 0);
      ekran.sprite(g, x, y + boy * AYAK * ez, 1 + ez, 1 - ez + Math.sin(t * 3) * 0.006);
      for (let i = 0; i < 34; i++) {
        a = i * 2.4 + t * 1.5;
        Ciz.circle(ekran, hdr(acik(hc, 0.4), 1.5), [x + Math.cos(a) * (90 + i * 3), 250 + Math.sin(a * 1.3) * 130], 1 + mod(i, 3));
      }
      M.sahne_bitir(undefined, undefined, undefined, undefined, 0.55 < t && t < 1.15 ? [[0.3, YER_ / H, (t - 0.55) * 1.2, 0.05 * (1 - (t - 0.55) / 0.6)]] : [], undefined, undefined, undefined, 0.7, undefined, undefined, 1.0);
      kx = W + 300 - 610 * yumusak;
      yaz("KAHRAMAN", kx, 150, hc, 22, undefined, true);
      yaz(tr_buyuk(k[0]), kx, 195, BEYAZ, 46, undefined, true, 480);
      yaz(`Güç: ${eleman(GUC, this.kostum)[0]} (${eleman(GUC, this.kostum)[1]})`, kx, 243, ALTIN, 18, undefined, undefined, 480);
      yaz(`Seviye ${this.sv()}`, kx, 272, GRI, 17);
      this.serit_ciz(yumusak);
      if (t > 0.7) {
        this.konusma_kutusu(k[0], hc, Dil.kes(this.satirlar[0], this.harf), 412, T_(this.satirlar[0]));
      }
    } else if (this.asama === 1) {  // düşman element fırtınasıyla gelir
      let in_ = Math.min(1, t / 0.8);
      this.sinema(e, this.fon_tur, YER_, 1.45 + Math.min(t, 8) * 0.02, bc, [[690, 250, 560, hdr(bc, 1.2)]], 0.5, t * 5, 0.8 < t && t < 1.35 ? 9 : 0);
      for (let i = 0; i < 44; i++) {
        x = mod(i * 137, W);
        let f = mod(t * 0.8 + i * 0.071, 1);
        if (e === 0) {
          let h = Math.min(1, t) * (50 + mod(i * 53, 170)) * (1 + 0.3 * Math.sin(t * 9 + i));
          isik_cizgi([x, H - 60], [x + Math.sin(t * 5 + i) * 10, H - 60 - h], 26, [255, 70 + i * 2, 10], 0.55);
          isik(x, H - 60 - f * 430, 12, hdr(bc, 2));
        } else if (e === 1) {
          let y0 = H - Math.min(1, t) * 150 + Math.sin(topla2(t * 3, i)) * 26;
          Ciz.circle(ekran, [...bc, 60], [x, y0 + 30], 46);
          Ciz.circle(ekran, [...acik(bc, 0.5), 170], [mod(x + 40, W), H - f * 500], 3 + mod(i, 6), 1.5);
        } else if (e === 2) {
          Ciz.polygon(ekran, karistir([90, 70, 50], koyu(bc, 0.3), mod(i, 5) / 5), yildiz_noktalari(x, H - 60 - Math.sin(f * Math.PI) * 330, 6 + mod(i, 18), 5, 0.72, i + t * 2));
        } else if (e === 3) {
          r = 40 + i * 9;
          Ciz.arc(ekran, [...acik(bc, 0.2), 120], [690 - r, 440 - i * 9, r * 2, 50], topla2(t * 9, i), topla2(t * 9, i) + 3.6, 2.5);
        } else if (e === 4) {
          Ciz.polygon(ekran, hdr(acik(bc, 0.3), 1.1), [[x - 6, f * H - 46], [x + 6, f * H - 46], [x, f * H]]);
        } else if (i < 5 && Math.random() < 0.35) {
          yildirim([x, 0], [690 + rast.randint(-220, 220), YER_], bc, 5);
        }
      }
      boy = b.tur >= 4 ? 350 : 310;
      let ucan = ucan_mi(this.boslar[0].n) && !this.ekstrem();
      let hy = YER_ - boy * AYAK - (ucan ? 30 : 0);
      x = 690; y = -260 + (hy + 260) * in_ ** 2;
      isik(x, y, 330, hdr(bc, 0.8));
      Ciz.golge(ekran, x, YER_ + 4, 120 * in_, 15, 0.8);
      if (this.ekstrem()) {
        for (const [i, q] of sirali(this.boslar)) {
          ciz_orta(boss_sprite(q.n, 170, t > 1.2 ? 4 : 0), 540 + mod(i, 3) * 170, y - 80 + Math.floor(i / 3) * 160);
        }
      } else {
        ez = !ucan ? Math.max(0, 0.13 - Math.abs(t - 0.86) * 0.8) : 0;
        ekran.sprite(boss_sprite(this.boslar[0].n, boy, t < 0.8 ? ucan ? 0 : 6 : t > 1.2 ? 4 : 0), x, y + (ucan ? Math.sin(t * 3) * 6 : 0) + boy * AYAK * ez, 1 + ez, 1 - ez);
      }
      if (0.8 < t && t < 2.2) {  // iniş tozu
        for (let i = 0; i < 18; i++) {
          a = i * 0.37 - 3.3;
          let u = t - 0.8;
          Ciz.golge(ekran, x + Math.cos(a) * u * 300 * (mod(i, 2) ? 1 : 1.3), YER_ - Math.abs(Math.sin(a)) * u * 60, 30 + u * 50, 18 + u * 24, 0.4 * Math.max(0, 1 - u / 1.4), [150, 140, 145]);
        }
      }
      M.sahne_bitir(undefined, undefined, undefined, undefined, 0.8 < t && t < 1.5 ? [[0.69, YER_ / H, (t - 0.8) * 1.3, 0.07 * (1 - (t - 0.8) / 0.7)]] : [], 0.007 * Math.max(0, 1 - Math.abs(t - 0.95) * 3), undefined, undefined, 0.8, undefined, undefined, 1.05);
      kx = -300 + 560 * yumusak;
      yaz(b.tur < 4 ? "DÜŞMAN" : b.tur === 4 ? "BÜYÜK BOSS" : b.tur === 5 ? "TANRI" : "SON", kx, 150, bc, 22, undefined, true);
      yaz(this.ekstrem() ? "EFENDİLER" : tr_buyuk(b.ad), kx, 196, BEYAZ, 46, undefined, true, 480);
      yaz(this.ekstrem() ? "Hepsi birden!" : b.unvan, kx, 244, acik(bc, 0.35), 19, undefined, undefined, 480);
      this.serit();
      if (t > 0.7) {
        let metin = this.satirlar[0];
        let ad = b.ad, rk = bc;
        if (metin.startsWith("Sen: ")) {
          ad = k[0]; rk = hc; metin = metin.slice(5);
        }
        this.konusma_kutusu(ad, rk, Dil.kes(metin, this.harf), 412, T_(metin));
      }
    } else {
      M.sahne_basla(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, [8, 5, 18]);
      p = 1 - (1 - Math.min(1, t / 0.25)) ** 3;
      Ciz.polygon(ekran, koyu(hc, 0.7), [[0, 0], [590, 0], [410, H], [0, H]]);
      Ciz.polygon(ekran, koyu(bc, 0.7), [[590, 0], [W, 0], [W, H], [410, H]]);
      for (let i = 0; i < 46; i++) {  // hız çizgileri
        y = mod(i * 71, H);
        let sol = mod(i, 2);
        x = mod(i * 193 + t * (900 + i * 13), 760) - 130;
        x = sol ? x : W - x;
        let sinir = 590 - 180 * y / H;
        if (x < sinir === Boolean(dolu(sol))) {
          isik_cizgi([x - 60, y], [x + 60, y], 3, acik(sol ? hc : bc, 0.3), 0.7);
        }
      }
      let kay = t * 14;
      M.isik_ver(M.p_sprite, [[500, 300, 620, [330, 280, 200]]], [0.85, 0.85, 0.95]);
      ciz_orta(kahraman_sprite(this.kostum, 360, 4), -220 + 440 * p + kay, 310);
      ciz_orta(boss_sprite(this.boslar[0].n, 390, 4), W + 220 - 440 * p - kay, 305);
      yildirim([590, 0], [410, H], [255, 230, 190], 12);
      isik(500, 300, 260, [380, 270, 90]);
      M.sahne_bitir(undefined, undefined, undefined, undefined, [[0.5, 0.5, t * 1.3, 0.06 * Math.max(0, 1 - t)]], 0.008 * Math.max(0, 1 - t * 2), undefined, undefined, 0.6, undefined, 0.12 * Math.max(0, 1 - t * 3), 1.1);
      yaz("VS", 500 + rast.randint(-2, 2), 300, ALTIN, Math.trunc(190 - 80 * p), undefined, true);
      this.serit();
    }
    yaz("Tık / Enter: ilerle      ESC / Boşluk: sahneyi geç", 500, H - 26, GRI, 15);
  }

  /** birinci şahıs: yerde yatarken gökyüzünden inen Thor'a bakış */
  thor_ciz() {
    let k;
    let t = this.kare_t;
    let z = 1.25;
    M.sahne_basla(5, 0, t * 6, 0, [z, z, -125, -60], [], [], Math.max(0, 1 - mod(t * 1.3, 1) * 4), 0.75);
    ekran.gorunum(1, 1, 0, 0);
    let p = Math.min(1, t / 2.5);
    let boy = 220 + 260 * p;
    let y = -220 + 480 * p + Math.sin(t * 2) * 6;
    M.isik_ver(M.p_sprite, [[500 + boy * 0.2, y - 60, 460, [190, 260, 420]]], [0.75, 0.78, 1.0]);
    for (k = 0; k < 14; k++) {
      Ciz.golge(ekran, mod(k * 173 + t * 25, 1300) - 150, mod(k, 4) * 38 + 10, 210, 52, 0.5, [52, 56, 84]);
    }
    if (t < 2.8 || mod(Math.trunc(t * 3), 7) === 0) {
      yildirim([500, 0], [500 + rast.randint(-200, 200), 450], [140, 200, 255]);
    }
    isik(500, y, 300 + 60 * p, [120, 160, 290]);
    let g = boss_sprite(30, 480, t > 2.2 && mod(Math.trunc(t * 2), 5) === 0 ? 4 : 0, false).copy();
    g.w = g.h = boy;
    ciz_orta(g, 500, y);
    yildirim([500 + boy * 0.2, y - boy * 0.12], [rast.randint(600, 1000), 0], [170, 220, 255], 5);
    k = KARAKTER[this.kostum];
    for (const yon of [-1, 1]) {  // kendi ellerin
      let x = 500 + yon * 470;
      Ciz.polygon(ekran, koyu(renk(k[4]), 0.3), [[x + yon * 40, 600], [x + yon * 150, 600], [x - yon * 30, 485], [x - yon * 75, 520]]);
      Ciz.circle(ekran, koyu(renk(k[2]), 0.15), [x - yon * 65, 490 + Math.sin(t * 3) * 5], 38);
    }
    M.sahne_bitir(undefined, undefined, undefined, undefined, undefined, 0.002, undefined, undefined, 1.0, undefined, undefined, 1.1);
    if (t >= 2.5) {
      if (this.satirlar.length && this.thor_dedi !== this.satirlar) {
        this.thor_dedi = this.satirlar; this.thor_n = 0;
      }
      if (this.satirlar.length && this.thor_n !== this.satirlar.length) {
        this.thor_n = this.satirlar.length;
        Konus.de(this.satirlar[0], Konus.boss(30));
      }
      this.konusma_kutusu("THOR", [120, 190, 255], Dil.kes(this.satirlar[0], this.harf), 456, T_(this.satirlar[0]));
      yaz(Kol.aktif ? Kol.dugme_adi(0) + ": ilerle" : "Z / ENTER / TIK", 800, 584, [255, 230, 80], 14);
    }
  }

  ulti_ciz() {
    let v;
    let t = this.kare_t, j = this.kusam[3];
    let c = YET[j][5];
    M.sahne_basla(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, hdr(c, 0.07));
    for (let k = 0; k < 90; k++) {
      let a = k * 2.4, r = 90 + mod(t * 1300 + k * 37, 650);
      let u = 60 + r * 0.25;
      isik_cizgi([500 + Math.cos(a) * r, 300 + Math.sin(a) * r], [500 + Math.cos(a) * (r + u), 300 + Math.sin(a) * (r + u)], 3 + r * 0.008, c, 1.1);
    }
    isik(500, 290, 160 + t * 300, hdr(c, 1.1));
    for (let k = 0; k < 3; k++) {
      Ciz.circle(ekran, [...hdr(c, 1.6), 200], [500, 300], mod(t * 520 + k * 190, 620), 3);
    }
    let p = 1 - (1 - Math.min(1, t * 3)) ** 3;
    M.isik_ver(M.p_sprite, [[700, 260, 560, hdr(c, 1.6)]], [0.75, 0.75, 0.85]);
    let g = kahraman_sprite(this.kostum, 420, 4).copy();
    g.w = g.h = 330 + t * 110;
    for (let i = 3; i > 0; i--) {  // hareket izleri
      let h = g.copy();
      [h.alfa, h.ek] = [0.16 * Math.max(0, 1 - t), c.map(v => v / 400)];
      ciz_orta(h, -220 + p * 610 + t * 26 - i * 60 * (1 - p) - i * 8, 305);
    }
    ciz_orta(g, -220 + p * 610 + t * 26, 305);
    ciz_orta(simge(j, 150 + 10 * Math.sin(t * 9)), 1220 - p * 480, 290);
    v = Math.max(0, (t - 1.05) * 6);
    M.sahne_bitir(undefined, undefined, undefined, undefined, undefined, 0.004 + v * 0.01, [v, v, v], undefined, 0.7, undefined, 0.16 * Math.max(0, 1 - t * 2) + v * 0.2, 1.2);
    if (t > 0.3) {
      yaz(tr_buyuk(YET[j][0]) + "!", 500 + rast.randint(-3, 3), 505, ALTIN, Math.trunc(62 + Math.max(0, 0.5 - t) * 150), undefined, true, 960);
    }
    this.serit();
  }

  kayra_ciz() {
    let t = this.saat_t;
    M.sahne_basla(0, 6, t * 10, 0, [1, 1, 0, 0], [], [[500, 260, 500, [330, 270, 170]]], 0, 0.55);
    for (let k = 0; k < 130; k++) {
      let a = k * 0.5 + t * (0.2 + mod(k, 3) * 0.1), r = 30 + k * 5;
      Ciz.circle(ekran, hdr([120 + k, 100, 255], 1.3), [500 + Math.cos(a) * r, 220 + Math.sin(a) * r * 0.45], 1.5 + mod(k, 3));
    }
    isik(500, 210, 260 + 40 * Math.sin(t * 2), [260, 200, 110]);
    for (let k = 0; k < 3; k++) {
      Ciz.polygon(ekran, [330, 280, 190], yildiz_noktalari(500, 210, 140 + k * 40, 6 + k * 2, 0.82, t * 0.3 * (k + 1)), 2);
    }
    ciz_orta(boss_sprite(45, 330, 0, false), 500, 215 + Math.sin(t) * 8);
    M.sahne_bitir(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, 0.7, undefined, undefined, 1.1);
  }

  yok_de(soz, kisi) {
    if (this.yok_soz !== soz) {
      this.yok_soz = soz;
      Konus.de(soz, kisi);
    }
  }

  yok_ciz() {
    let t = this.kare_t;
    let yazi = null;
    if (t < 9) {
      if (this.hikaye.acik) this.hikaye_bitti();
      M.sahne_basla(undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, [Math.max(0, Math.min(t - 4, 1)) * 60, 0, 6]);
      if (t > 6) {
        ekran.gorunum(1, 1, rast.uniform(-9, 9), rast.uniform(-9, 9));
      }
      for (let n = 0; n < 30; n++) {
        let p = Math.min(1, Math.max(0, t - n * 0.13) / 1.5);
        let x = 500 + Math.cos(n + p * 2) * 450 * (1 - p), y = 300 + Math.sin(n * 1.7 + p * 2) * 280 * (1 - p);
        if (p < 1) {
          isik(x, y, 60, BOSLAR[n].renk);
          ciz_orta(boss_sprite(n, 70, 0), x, y);
        }
      }
      isik(500, 300, 90 + t * 55, [330, 0, 90]);
      let g = kahraman_sprite(this.kostum, 420, 4).copy();
      g.w = g.h = 180 + t * 28;
      ciz_orta(g, 500, 300);
      M.sahne_bitir(undefined, undefined, undefined, undefined, undefined, 0.001 + Math.max(0, t - 5) * 0.003, undefined, undefined, 0.8, undefined, Math.max(0, t - 6) * 0.05, 1.2);
      this.yok_de(t < 6 ? "Artık hepsinin ruhu bende." : "Kimse kalmayacak.", Konus.kahraman(this.kostum));
      yaz(t < 6 ? "Artık hepsinin ruhu bende." : "Kimse kalmayacak.", 500, 560, [255, 90, 90], 24);
    } else {
      ekran.fill([0, 0, 0]);
      let r = new Rastgele(7);
      for (let k = 0, _kn = Math.trunc(Math.min(t - 9, 3) * 12); k < _kn; k++) {
        Ciz.line(ekran, [230, 230, 255], [500, 300], [r.randrange(W), r.randrange(H)], 1 + mod(k, 3));
      }
      let soz = eleman(["Sen. Evet, ekranın başındaki.", "Beni buraya kadar sen getirdin.", "Artık oynanacak bir şey kalmadı.", "Hoşça kal."], Math.min(3, Math.trunc((t - 9) / 2)));
      this.yok_de(soz, Konus.kahraman(this.kostum));
      yaz(soz, 500, 500, BEYAZ, 44, undefined, true);
    }
    if (t > 17) {
      this.sakla();
      this.cikti || this.cikis();
    }
  }

  // ---------- grafik ayarı ----------
  grafik_uygula() {
    M.ayar = {...KALITE[this.grafik][1]};
    M.bloom = this.parilti; M.huzme = this.huzme; M.yansima = this.yansitma; M.bukul = this.bukulme;
  }

  // ---------- kamera ----------
  /** odaklanınca yakınlaşır, yolda karakteri izler */
  kamera(dt, hemen = false) {
    let x = 500, y = 300, z = 1.0;
    if (dolu(this.yol)) {
      x = sinirla(this.x + 130, 500, this.dunya_en - 500);
      if (this.yol.cik > 0) {
        x = this.yol.kapi; y = 400; z = 1 + 0.7 * this.yol.cik;
      }
    }
    if (this.odak?.length > 0) {
      this.odak[0] -= dt;
      [, x, y, z] = this.odak;
      if (this.odak[0] <= 0) {
        this.odak = null;
      }
    }
    let k = hemen ? 1 : 1 - Math.exp(-dt * (this.odak?.length > 0 ? 7 : 4.5));
    this.kam_x += (x - this.kam_x) * k;
    this.kam_y += (y - this.kam_y) * k;
    this.kam_z += (z - this.kam_z) * k;
    z = this.kam_z;
    let ox = sinirla(500 - this.kam_x * z, W - this.dunya_en * z, 0), oy = sinirla(300 - this.kam_y * z, H - H * z, 0);
    this.gor = [z, z, ox, oy]; this.kam = -ox / z;
  }

  ekrana(x, y) {
    let [z, , ox, oy] = this.gor;
    return [x * z + ox, y * z + oy];
  }

  // ---------- kasalar ve ganimet ----------
  kasa_koy(x, y = null) {
    let n = rast.randint(38, 48);
    let c = new Cisim(x, y == null ? ZEMIN - n / 2 : y, n, n, [[128, 72, 44], [92, 104, 104], [156, 108, 62], [146, 104, 60], [140, 168, 190], [96, 84, 112]][this.fon_e], "kasa", 1e9, 3);
    this.fizik.cisimler.push(c);
    return c;
  }

  ganimet_cikar(x, y, tur = null) {
    let havuz = Object.keys(GANIMET).filter(k => !(k === "bomba" && dolu(this.yol)));
    tur = tur || rast.choices(havuz, havuz.map(k => GANIMET[k][2]))[0];
    this.ganimet.push({x: x, y: y, vx: rast.uniform(-70, 70), vy: -430, tur: tur, t: 0, omur: 14, fitil: 1.5});
    this.d.halka(x, y, GANIMET[tur][1], 60, 0.3, 6);
  }

  ganimet_guncelle(dt) {
    let once;
    for (const q of this.ganimet.slice()) {
      q.t += dt;
      q.omur -= dt;
      q.vy += 1300 * dt;
      q.x = sinirla(q.x + q.vx * dt, 20, this.dunya_en - 20);
      once = q.y; q.y = q.y + q.vy * dt;
      let r = 16;
      for (const alt of [...this.fizik.platformlar.filter(p => p.left < q.x && q.x < p.right).map(p => p.top), ZEMIN]) {
        if (q.vy > 0 && (once + r <= alt + 1 && alt + 1 <= q.y + r + 1)) {
          q.y = alt - r; q.vy = q.vy > 130 ? -q.vy * 0.38 : 0; q.vx = q.vx * 0.6;
          break;
        }
      }
      for (const p of this.fizik.platformlar) {
        if (q.y > p.top - r + 1 && q.y - r < p.bottom && q.x + r > p.left && q.x - r < p.right) {
          if (once - r >= p.bottom - 3) { q.y = p.bottom + r; q.vy = Math.max(0, q.vy); }
          else { let yan = q.x < p.centerx ? -1 : 1; q.x += yan * 4; q.vx = yan * Math.abs(q.vx); }
        }
      }
      if (q.tur === "bomba") {
        q.fitil -= dt;
        if (q.fitil <= 0) {
          cikar(this.ganimet, q);
          this.bomba_patlat(q.x, q.y);
        }
        continue;
      }
      let u = this.uzaklik(q.x, q.y);
      if (q.t > 0.35 && u < 90) {  // yakındaysa sana doğru gelir
        let a = Math.atan2(this.y - q.y, this.x - q.x);
        q.x += Math.cos(a) * 340 * dt;
        q.y += Math.sin(a) * 340 * dt;
      }
      if (q.t > 0.35 && u < 22) {
        cikar(this.ganimet, q);
        this.ganimet_al(q.tur);
      } else if (q.omur <= 0) {
        cikar(this.ganimet, q);
      }
    }
  }

  ganimet_al(tur) {
    let [ad, rk, ] = GANIMET[tur];
    if (tur === "can") {
      let v = Math.trunc(this.tavan() * 0.25);
      this.can = Math.min(this.tavan(), this.can + v);
      ad = `+${v} CAN`;
    } else if (tur === "enerji") {
      this.bs = tekrar([0.0], 4); this.guc_bekle = 0;
    } else if (tur === "guc") {
      this.buff[6] = Math.max(al(this.buff, 6, 0), 7);
    } else if (tur === "hiz") {
      this.hizli_t = 8;
    } else {
      this.xp[String(this.kostum)] = al(this.xp, String(this.kostum), 0) + 60;
    }
    this.d.sayilar.push([this.x, this.y - 62, [ad, rk], 1.5]);
    this.d.halka(this.x, this.y, rk, 90, 0.4, 8);
    this.d.patla(this.x, this.y, rk, 18, 260, 6, -100, 0.7);
    efekt_sesi("al", this.ses);
  }

  /** kasadan çıkan bomba: yakındaki herkese vurur */
  bomba_patlat(x, y) {
    let d = this.d;
    d.patla(x, y, [255, 120, 40], 80, 520, 10);
    d.patla(x, y, [255, 230, 150], 25, 300, 7);
    d.halka(x, y, [255, 150, 60], 190, 0.5, 18);
    d.salla = Math.max(d.salla, 0.4);
    this.fizik.moloz(x, y, 8, [60, 54, 66], 460, 9);
    efekt_sesi("patla", this.ses);
    for (const b of this.boslar) {
      if (uzak(b, x, y) < 140) {
        d.vur(b, 120 + b.maks * 0.04, false);
      }
    }
    if (this.uzaklik(x, y) < 125 && this.koru <= 0 && !this.dokunulmaz()) {
      this.hasar_al(17 / BOSS_HASAR * this.hasar_carpani, this.x > x ? 700 : -700);
    }
  }

  // ---------- boss yere yıkılır ----------
  devril(b) {
    let g = b.g;
    this.yatan.push({n: b.n, boy: b.boy, hw: b.hw, renk: b.renk, x: g.x, ay: g.ay, vy: -330, vx: -b.yon * 130, yon: b.yon, aci: 0.0, w: 0.0, t: 0, yerde: false, soz: ""});
  }

  yatan_guncelle(dt) {
    for (const q of this.yatan) {
      q.t += dt;
      if (!q.yerde) {
        q.vy += YERCEKIMI * 0.8 * dt;
        let once = q.ay;
        q.ay += q.vy * dt;
        q.x = sinirla(q.x + q.vx * dt, q.boy * 0.78, W - q.boy * 0.78);
        for (const p of this.fizik.platformlar) {
          if (q.vy > 0 && p.left < q.x && q.x < p.right && once <= p.top + 3 && q.ay >= p.top) {
            let yan = (q.x < p.centerx ? p.left > q.boy * 0.8 : p.right > W - q.boy * 0.8) ? -1 : 1;
            q.ay = p.top; q.vy = 0; q.vx = yan * 260;
          }
        }
        q.w = Math.min(q.w + 330 * dt, 420);
        q.aci = Math.min(82, q.aci + q.w * dt);
        if (q.ay >= ZEMIN && q.vy > 0) {
          if (q.vy > 260 || q.aci < 80) {
            this.d.salla = Math.max(this.d.salla, 0.3);
            this.d.patla(q.x, ZEMIN - 4, [170, 160, 160], 16, 260, 7, 300, 0.6);
            efekt_sesi("inis", this.ses);
          }
          q.ay = ZEMIN; q.vy = q.vy > 200 ? -q.vy * 0.3 : 0; q.vx = q.vx * 0.5;
          q.yerde = q.aci >= 80 && q.vy === 0;
        }
      } else {
        q.aci = Math.min(90, q.aci + 60 * dt);
        if (Math.random() < 6 * dt) {  // gücü tüterek uçar
          this.d.parca(q.x + rast.uniform(-0.4, 0.4) * q.boy, ZEMIN - rast.uniform(6, 40), rast.uniform(-12, 12), -60, rast.uniform(0.6, 1.3), acik(q.renk, 0.3), 6, -30);
        }
      }
    }
  }

  yatan_ciz(q) {
    let a = radyan(q.aci);
    let yan = -q.yon, boy = q.boy;
    let g = boss_sprite(q.n, boy, q.aci < 60 && !ucan_mi(q.n) ? 6 : 0, q.yon < 0).copy();
    let sol = Math.min(1, q.t / 2.5);
    g.ton = [1 - 0.35 * sol, 1 - 0.38 * sol, 1 - 0.32 * sol];
    g.kenar = g.kenar.map(v => v * (1 - 0.7 * sol));
    let x = q.x + yan * Math.sin(a) * boy * AYAK * 0.55;
    let y = q.ay - (boy * AYAK * Math.cos(a) + q.hw * 1.02 * Math.sin(a));
    Ciz.golge(ekran, x, ZEMIN + 4, boy * (0.3 + 0.26 * Math.sin(a)), 13, 0.8);
    ekran.sprite(g, x, y, undefined, undefined, yan * q.aci);
  }

  // ---------- bölüm sonu yolu ----------
  /** boss yenildi: yolun sonundaki kapıya yürümek gerekir */
  yol_ac() {
    let son = this.yatan.at(-1);
    this.yol = {t: 0, kapi: this.YOL_BOY - 150, cik: 0};
    son.soz = this.ekstrem() ? EFENDI_SON : BOSLAR[son.n].veda;
    this.dunya_en = this.govde.sag = Cisim.SAG = this.YOL_BOY;
    this.d.mermiler.length = 0;
    this.tehlikeler.length = 0;
    this.yazi = null;
    let r = new Rastgele();
    let x = 1130;
    while (x < this.YOL_BOY - 420) {  // yolda ganimet kasaları
      this.kasa_koy(x);
      x += r.randint(230, 330);
    }
    this.fizik.platformlar.push(new Rect(1240, 378, 170, 24), new Rect(1560, 330, 170, 24));
    this.kasa_koy(1645, 330 - 24);
    efekt_sesi("kazan", this.ses);
  }

  yol_guncelle(dt) {
    let y = this.yol;
    y.t += dt;
    if (!y.cik) {
      if (this.x > y.kapi - 24 && this.govde.ay > ZEMIN - 130) {
        y.cik = 0.001;
        efekt_sesi("kapi", this.ses);
        this.d.halka(y.kapi, ZEMIN - 120, this.kapi_renk(), 300, 0.7, 20);
      }
      return;
    }
    y.cik += dt / 1.15;
    this.govde.istek = 0;
    this.govde.x += (y.kapi - this.govde.x) * Math.min(1, 5 * dt);
    if (Math.random() < 0.7) {
      let a = rast.uniform(0, TAU);
      this.d.parca(this.x + Math.cos(a) * 70, this.y + Math.sin(a) * 70, -Math.cos(a) * 180, -Math.sin(a) * 180, 0.35, this.kapi_renk(), 6);
    }
    if (y.cik >= 1) {
      this.kazandi();
      if (this.durum === "sonuc" && (this.mod === "hikaye" && this.bolum < 30 || this.mod === "tanri" && this.tanri)) {
        this.duyuru = [this.mesaj, 4.0];
        if (this.mod === "hikaye") {
          this.bolum += 1;
        }
        this.baslat();
      }
    }
  }

  kapi_renk() {
    if (this.mod === "hikaye") {
      return this.bolum < 30 ? BOSLAR[this.bolum].renk : ALTIN;
    }
    if (this.mod === "tanri" && this.tanri < 14) {
      return TANRI_RENK[this.tanri + 1];
    }
    return ALTIN;
  }

  yol_hud() {
    let k, p;
    let y = this.yol, t = this.saat_t;
    if (y.t < 3.4) {
      k = Math.min(1, Math.max(0, y.t - 0.9) * 4);
      if (k > 0) {
        yaz("ZAFER!", 500, 215, ALTIN, Math.trunc(150 - 62 * k), undefined, "baslik");
      }
    } else if (this.x < y.kapi - 420) {
      let a = Math.sin(t * 5) * 8;
      yaz("İLERİ", 846, 270, [255, 240, 190], 30, undefined, true);
      for (k = 0; k < 3; k++) {
        p = Math.max(0.15, Math.sin(t * 6 - k * 0.9));
        let x = 910 + k * 20 + a * 0.4;
        Ciz.lines(ekran, [255, 214, 90, 255 * p], false, [[x, 256], [x + 13, 270], [x, 284]], 6);
      }
    }
    p = sinirla((this.x - 150) / (y.kapi - 150), 0, 1);
    panel([596, 8, 396, 66], undefined, undefined, ALTIN);
    yaz(this.mod !== "hikaye" || this.bolum >= 30 ? "Kapıya yürü" : `Bölüm ${this.bolum + 1} kapısına yürü`, 794, 26, ALTIN, 16, undefined, true);
    Ciz.rect(ekran, [16, 12, 28], [620, 46, 348, 12], undefined, 6);
    Ciz.rect(ekran, this.kapi_renk(), [620, 46, Math.max(12, 348 * p), 12], undefined, 6);
    Ciz.circle(ekran, BEYAZ, [620 + 348 * p, 52], 8);
  }

  // ---------- sahneler ----------
  /** sinema şeritleri */
  serit_ciz(p = 1.0) {
    if (p > 0) {
      Ciz.rect(ekran, SIYAH, [0, 0, W, 54 * p]);
      Ciz.rect(ekran, SIYAH, [0, H - 54 * p, W, 54 * p]);
    }
  }

  /** yakın plan arena: zemin ekranda 'yer' yüksekliğinde; sonra ekran koordinatında çizilir */
  sinema(e, tur, yer, z, c, isiklar = [], sahne = 0.8, kay = 0, sars = 0) {
    let [sx, sy] = this.sarsinti ? [rast.uniform(-sars, sars), rast.uniform(-sars, sars)] : [0, 0];
    let gor = [z, z, 500 - 560 * z + kay + sx, yer - ZEMIN * z + sy];
    M.sahne_basla(e, tur, 0, 0, gor, [], isiklar.map(([x, y, r, rk]) => [(x - gor[2]) / z, (y - gor[3]) / z, r / z, rk]), 0, sahne, c.map(v => v / 255));
    ekran.gorunum(1, 1, sx, sy);
    M.isik_ver(M.p_sprite, isiklar, ORTAM[e].map(v => v / 200));
  }
}
sinif_verisi(Oyun, {
  ALAN: ["hikaye", "dil", "tuslar_s", "kol_s", "hassas", "kol_hiz", "kol_yardim", "kol_ters", "ilerleme", "xp", "stat", "yasak", "kusam", "thor_geldi", "kostum", "ses", "tam", "zorluk", "tanri", "muzik", "kontrol", "sarsinti", "sayilar_acik", "sahneler", "hitbox", "grafik", "parilti", "huzme", "yansitma", "bukulme", "fps", "pencere_boy", "konusma", "titresim", "tuslar_ata", "kol_ata"],
  son_dx: 0,
  kizar: 0,
  siyril: 0,
  siyril_t: 0,
  super_t: 0,
  roket_t: 0,
  kombo_guc: 1,
  PAUSE: new Rect(478, 40, 44, 34),
  dunya_en: W,
  gor: [1, 1, 0, 0],
  kam: 0.0,
  sars: [0, 0],
  kam_x: 500.0,
  kam_y: 300.0,
  kam_z: 1.0,
  odak: null,
  YOL_BOY: 2150,
});

// =====================================================================
//                      YETENEK ÖNİZLEMESİ (savaş klibi)
// =====================================================================
class Onizleme {
  constructor(...a) {
    this.kur_(...a);
  }

  kur_(j, kostum) {
    this.j = j; this.kostum = kostum; this.t = 0; this.sonraki = 0.35;
    this.d = new Dunya(600, 360, 303);
    this.d.kx = 75; this.d.ky = 260;
    this.kukla = {x: 450, y: 242, r: 40, hw: 22, hh: 60, oy: 0, can: 1e9, maks: 1e9, sersem: 0, n: mod(j, 5) * 5 + mod(j, 4)};
    this.ucan = ucan_mi(this.kukla.n);
    this.d.dusmanlar = [this.kukla];
    this.mermi_t = 0;
  }

  guncelle(dt) {
    this.t += dt;
    let d = this.d, k = this.kukla;
    if (k.sersem > 0) {
      k.sersem -= dt;
    } else {
      k.x = 450 + Math.sin(this.t * 1.1) * 55;
      k.y = this.ucan ? 160 + Math.sin(this.t * 1.7) * 55 : 242 - Math.max(0, Math.sin(this.t * 2.4)) ** 0.6 * 46 * (Math.sin(this.t * 1.2) > 0);
    }
    // "fare" düşmanı takip eder
    d.mx = k.x + Math.sin(this.t * 3) * 14; d.my = k.y + Math.cos(this.t * 2.3) * 14;
    this.mermi_t -= dt;
    if (this.mermi_t <= 0) {
      this.mermi_t = 0.45;
      let a = Math.atan2(d.ky - k.y, d.kx - k.x) + rast.uniform(-0.3, 0.3);
      d.mermiler.push({x: k.x - 40, y: k.y, vx: Math.cos(a) * 210, vy: Math.sin(a) * 210, renk: [255, 90, 90], r: 8, bekle: 0, don: 0});
    }
    for (const m of d.mermiler.slice()) {
      if (m.don > 0) {
        m.don -= dt;
        continue;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      if (m.x < 110 || !(0 < m.y && m.y < 360)) {
        cikar(d.mermiler, m);
      }
    }
    this.sonraki -= dt;
    if (this.sonraki <= 0 && !(d.yetenekler.length > 0)) {
      yetenek_at(d, this.j);
      this.sonraki = 0.8;
    }
    d.kalkan_iste = 0;
    d.guncelle(dt);
  }

  /** yetenek klibini (600x360) verilen yere k_ ölçeğinde çizer */
  ciz(x, y, k_) {
    let d = this.d, k = this.kukla;
    let eski = ekran.gorunum(k_, k_, x, y);
    ekran.set_clip([0, 0, 600, 360]);
    ciz_boy(arena(mod(this.j, 6)), 0, 0, 600, 360);
    let g = boss_sprite(k.n, 140, 0);
    if (al(k, "vuruldu", 0) > 0) {
      g = g.copy();
      g.ek = [0.35, 0.35, 0.35];
    }
    Ciz.golge(ekran, k.x, 306, 44, 8, 0.7);
    ciz_orta(g, k.x, k.y);
    Ciz.golge(ekran, d.kx, 306, 34, 7, 0.7);
    ciz_orta(kahraman_sprite(this.kostum, 100, d.yetenekler.length > 0 ? 4 : 0), d.kx, d.ky);
    d.ciz(ekran);
    for (const m of d.mermiler) {
      isik(m.x, m.y, 24, m.renk);
      Ciz.circle(ekran, m.renk, [m.x, m.y], 7);
      Ciz.circle(ekran, BEYAZ, [m.x, m.y], 3);
    }
    Ciz.circle(ekran, BEYAZ, [d.mx, d.my], 12, 2);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      Ciz.line(ekran, [255, 90, 90], [d.mx + dx * 8, d.my + dy * 8], [d.mx + dx * 19, d.my + dy * 19], 2);
    }
    ekran.set_clip(null);
    ekran.gorunum(...eski);
  }
}

// =====================================================================
//                               MENÜLER
// =====================================================================
class Menuler extends Oyun {

  /** canlı menü sahnesi: gece dağları, yörüngedeki elementler, korlar */
  arka_plan(sade = false, icerik = null) {
    let i, x, y;
    let t = this.saat_t;
    if (this.durum === "grafik") {  // grafik ekranında arenalar sırayla gösterilir
      let e = mod(Math.trunc(t / 6), 6);
      M.sahne_basla(e, 0, 500 + Math.sin(t * 0.06) * 480, 0, [1, 1, 0, 0], [], [[500, 420, 300, [150, 120, 90]]], 0, 0.95);
      ortam_ciz(e, t, ekran);
      M.sahne_bitir([800, 130], ZEMIN, [0, 0.4, 0, 0, 0.42, 0.24][e], e === 0 ? 1 : 0);
      return;
    }
    if (this.durum === "harita") return this.harita_fonu();
    let kur = aralik(6).map(i => [500 + Math.cos(t * 0.22 + i * TAU / 6) * 450, 285 + Math.sin(t * 0.22 + i * TAU / 6) * 215]);
    M.sahne_basla(5, 7, t * 16, 0, [1, 1, 0, 0], [], sirali(kur).map(([i, [x, y]]) => [x, y, 230, hdr(ELEMENT[i][1], 0.8)]), 0, 0.9, undefined, undefined, [0.95, 0.88, 1.05]);
    if (mod(Math.trunc(t * 1.4), 7) === 0) {  // kayan yıldız
      let p = mod(t * 1.4, 1);
      x = 100 + mod(Math.trunc(t * 1.4) * 97, 500) + p * 260; y = 40 + p * 110;
      isik_cizgi([x - 90, y - 38], [x, y], 4, [255, 245, 220], 1.2 * (1 - p), 1);
    }
    for ([i, [x, y]] of sirali(kur)) {  // altı element küresi
      let c = ELEMENT[i][1];
      let a = t * 0.22 + i * TAU / 6;
      for (let k = 1; k < 12; k++) {
        let q = a - k * 0.03;
        isik(500 + Math.cos(q) * 450, 285 + Math.sin(q) * 215, 22 - k * 1.5, hdr(c, 1.2 - k * 0.09));
      }
      isik(x, y, 70, c);
      if (!sade) {
        Ciz.circle(ekran, hdr(c, 1.25), [x, y], 11);
        Ciz.circle(ekran, [300, 300, 310], [x - 3, y - 3], 3.6);
      }
    }
    for (i = 0; i < 60; i++) {  // korlar
      x = mod(i * 137.5 + Math.sin(t + i) * 26, W);
      y = 610 - mod(t * (22 + mod(i, 5) * 11) + i * 61, 470);
      Ciz.circle(ekran, hdr(ELEMENT[mod(i, 6)][1], 1.4), [x, y], 1 + mod(i, 3) * 0.7);
    }
    if (icerik) {
      icerik(t);
    }
    M.sahne_bitir([820, 130], undefined, undefined, undefined, undefined, undefined, undefined, undefined, 0.55, undefined, undefined, 0.95);
  }

  buton(metin, x, y, g, h, is_, rk = [82, 56, 170], boy = 19, aktif = true, alt = null) {
    let fare = fare_yeri();
    let ust = aktif && new Rect(x, y, g, h).collidepoint(fare);
    if (!aktif) {
      rk = [52, 48, 64];
    }
    let k = [metin, x, y];
    let v = al(this.canli, k, 0);  // yumuşak büyüme
    v = this.canli[k] = v + ((ust ? 1 : 0) - v) * 0.28;
    if (ust && !esit(ozellik(this, "_uzerinde", null), k)) {
      this._uzerinde = k;
      efekt_sesi("tik", this.ses * 0.35);
    }
    let r = new Rect(x - 6 * v, y - 3 * v, g + 12 * v, h + 6 * v);
    if (v > 0.05) {
      Ciz.rect(ekran, [...acik(rk, 0.2), 60 * v], r.inflate(12, 12), undefined, 18);
    }
    Ciz.rect(ekran, [0, 0, 0, 90], r.move(0, 5), undefined, 12);
    Ciz.rect(ekran, koyu(rk, 0.45), r.move(0, 3), undefined, 12);
    Ciz.rect(ekran, karistir(koyu(rk, 0.12), acik(rk, 0.16), v), r, undefined, 12);
    Ciz.rect(ekran, [255, 255, 255, 26 + 22 * v], [r.x + 4, r.y + 3, r.w - 8, r.h * 0.42], undefined, 9);
    Ciz.rect(ekran, karistir(acik(rk, 0.35), ALTIN, v), r, 2, 12);
    if (metin) {
      yaz(metin, r.centerx, r.centery - (alt ? 9 : 0), aktif ? BEYAZ : GRI, boy, true, true, r.w - 14);
    }
    if (alt) {
      yaz(alt, r.centerx, r.centery + (h < 44 ? 9 : 14), [235, 225, 255], h < 44 ? 11 : 13, undefined, undefined, r.w - 14);
    }
    if (aktif) {
      this.dugmeler.push([new Rect(x, y, g, h), is_]);
    }
  }

  baslik_yaz(metin, y = 38, boy = 40) {
    yaz(metin, 500, y, ALTIN, boy, true, "baslik", 960);
    Ciz.line(ekran, ALTIN, [380, y + boy * 0.66], [620, y + boy * 0.66], 2);
  }

  git(durum) {
    this.durum = durum;
    efekt_sesi("tik", this.ses);
  }

  alt_menu(durum) {
    this.onceki = this.durum;
    this.sifir_onay = false;
    this.git(durum);
  }

  geri() {
    let d = this.durum;
    if (d === "ayar" && this.dil_sayfa) { this.dil_sayfa = false; return; }
    if (d === "kontroller" && this.tus_sayfa) {
      this.tus_sayfa = 0; this.atanan = null;
    } else if (d === "kontroller" && this.kombo_sayfa) {
      this.kombo_sayfa = 0;
    } else if (["ayar", "kontroller", "nasil", "istatistik", "grafik"].includes(d)) {
      if (["kontroller", "grafik"].includes(d) && this.onceki === "ayar") {
        this.durum = "ayar"; this.onceki = this.ayar_oncesi;
      } else {
        this.durum = this.onceki;
      }
    } else if (d === "modlar") {
      this.durum = "menu";
    } else if (d === "gorus") {
      this.durum = "modlar";
    } else if (d === "zorluk") {
      this.durum = this.mod === "hikaye" ? "gorus" : "modlar";
    } else if (["bolumler", "harita"].includes(d)) {
      this.durum = this.hikayede() ? "modlar" : "zorluk";
    } else if (d === "kostum") {
      this.durum = dolu(this.savas_akisi) ? al({hikaye: "bolumler", pvp: "harita", yaratici: "harita"}, this.mod, "zorluk") : "menu";
    } else if (d === "yetenek") {
      this.surukle = null;
      this.durum = dolu(this.savas_akisi) ? "kostum" : "menu";
    } else if (d === "duraklat") {
      this.devam_et();
    } else if (["sonuc", "kaybettin"].includes(d)) {
      this.durum = "menu";
    }
  }

  // ---------- akış ----------
  oyna() {
    this.savas_akisi = true;
    this.git("modlar");
  }

  hikayeye_devam() {
    this.mod = "hikaye";
    if (!this.hikaye.acik) return this.mod_sec("hikaye");
    this.bolum = this.hikaye.bolum;
    this.baslat();
  }

  karakterler() {
    this.mod = "hikaye"; this.savas_akisi = false;
    this.git("kostum");
  }

  yetenek_ekrani() {
    this.kullanilabilir();
    this.surukle = null; this.onizleme = null;
    this.bak = this.kusam.find(j => j >= 0) ?? 0;
    this.git("yetenek");
  }

  yetenekler_menu() {
    this.mod = "hikaye"; this.savas_akisi = false;
    this.yetenek_ekrani();
  }

  mod_sec(m) {
    this.mod = m;
    this.git(m !== "hikaye" ? "zorluk" : this.hikaye.acik ? "bolumler" : "gorus");
  }

  zor_sec(z) {
    this.zorluk = z;
    if (this.mod === "hikaye") return this.hikaye_ac(z);
    this.sakla();
    this.git(al({hikaye: "bolumler", pvp: "harita", yaratici: "harita"}, this.mod, "kostum"));
  }

  bolum_sec(n) {
    this.bolum = n;
    this.git("kostum");
  }

  giy(i) {
    if (dolu(this.acik_mi(i))) {
      this.kostum = i;
      this.sakla();
      this.yetenek_ekrani();
    }
  }

  rakip_sec(yon) {
    let n = this.mod === "yaratici" ? 46 : 45;
    this.rakip = mod(topla2(this.rakip, yon), n);
  }

  devam_et() {
    if (this.s3) { this.durum = "sahis"; Sahis.kilitle(); return; }
    this.durum = "oyun";
    this.d.ses = this.ses; this.d.sayi_goster = this.sayilar_acik;
  }

  sonraki_bolum() {
    this.bolum += 1;
    this.baslat();
  }

  sonuc_devam() {
    this.savas_akisi = true;
    this.durum = al({hikaye: "bolumler", tanri: "kostum"}, this.mod, "menu");
  }

  kayra_savas() {
    this.mod = "kayra";
    this.baslat();
  }

  yok_et() {
    this.durum = "yok"; this.kare_t = 0;
    efekt_sesi("gelis", this.ses);
  }

  cikis() {
    this.sakla();
    this.cikti = true;
    Muzik.dur();
    M.tam_ekran(false);
    const k = document.getElementById("mesaj");
    k.textContent = "Oyun kaydedildi. Görüşürüz!\n\nSekmeyi kapatabilir ya da oyuna dönmek için tıklayabilirsin.";
    k.hidden = false;
    k.onclick = () => { k.hidden = true; k.onclick = null; this.cikti = false; this.durum = "menu"; };
    window.close();
  }

  degistir(ne, yon = 1) {
    if (["ses", "muzik", "konusma"].includes(ne)) {
      this[ne] = sinirla(topla2(ozellik(this, ne), 10 * yon), 0, 100);
      if (ne === "konusma") {
        Konus.sus();
        Konus.de(KARAKTER[this.kostum][6], Konus.kahraman(this.kostum));
      }
    } else if (ne === "tam") {
      this.tam = !dolu(this.tam);
      M.tam_ekran(this.tam);
      if (!dolu(this.tam)) {
        M.pencere_boyu(...eleman(this.BOYLAR, this.pencere_boy));
      }
    } else if (ne === "kontrol") {
      this.kontrol = this.kontrol === "wasd" ? "fare" : "wasd";
    } else {
      this[ne] = !dolu(ozellik(this, ne));
    }
    this.sakla();
    efekt_sesi("tik", this.ses);
  }

  kontrol_sec(k) {
    this.kontrol = k; this.hedef = null;
    this.sakla();
    efekt_sesi("kazan", this.ses * 0.5);
  }

  sifirla() {
    this.ilerleme = 1; this.xp = {}; this.stat = {}; this.yasak = []; this.thor_geldi = false; this.tanri = 0;
    this.kostum = 0; this.kusam = [0, 1, 2, 22]; this.hikaye_bitti();
    this.sakla();
    this.durum = "menu"; this.onceki = "menu";
  }

  // ---------- yetenek yuvaları ----------
  yuva_kutusu(i) {
    return new Rect(14 + i * 154, 478, 146, 108);
  }

  yerlestir(j, hedef) {
    if (j >= ULTI !== (hedef === 3)) {
      this.uyari = [hedef === 3 ? "4. yuva yalnızca ULTİ içindir" : "ULTİ sadece 4. yuvaya girer", 2];
      return;
    }
    let eski = eleman(this.kusam, hedef);
    if (icinde(j, this.kusam)) {
      this.kusam[this.kusam.indexOf(j)] = eski;
    }
    this.kusam[hedef] = j;
    this.sakla();
    efekt_sesi("at", this.ses);
  }

  /** tıklayınca uygun yuvaya koyar */
  tak(j) {
    if (icinde(j, this.kusam) || !dolu(this.y_acik(j))) {
      return;
    }
    if (j >= ULTI) {
      this.yerlestir(j, 3);
    } else if (icinde(-1, this.kusam.slice(0, 3))) {
      this.yerlestir(j, this.kusam.indexOf(-1));
    } else {
      dilim_ata(this.kusam, 0, 3, [this.kusam[1], this.kusam[2], j]);
      this.sakla();
      efekt_sesi("at", this.ses);
    }
  }

  surukle_basla(p) {
    for (const [r, j, yuva] of dizi(this.kutular)) {
      if (r.collidepoint(p) && dolu(this.y_acik(j))) {
        this.surukle = {j: j, yuva: yuva, bas: p};
        efekt_sesi("tik", this.ses);
        return true;
      }
    }
    return false;
  }

  surukle_birak(p) {
    if (!dolu(this.surukle)) {
      return;
    }
    let j = this.surukle.j, yuva = this.surukle.yuva, bas = this.surukle.bas;
    this.surukle = null;
    let oynadi = uzunluk(p[0] - bas[0], p[1] - bas[1]) > 8;
    let hedef = aralik(4).find(i => this.yuva_kutusu(i).collidepoint(p)) ?? null;
    if (!dolu(oynadi)) {
      if (yuva == null) {
        this.tak(j);
      }
    } else if (hedef != null) {
      this.yerlestir(j, hedef);
    } else if (yuva != null) {  // yuvadan dışarı sürüklendi: boşalt
      this.kusam[yuva] = -1;
      this.sakla();
    }
  }

  yuva_bosalt(p) {
    for (let i = 0; i < 4; i++) {
      if (this.yuva_kutusu(i).collidepoint(p)) {
        this.kusam[i] = -1;
        this.sakla();
        efekt_sesi("tik", this.ses);
      }
    }
  }

  kilit_ciz(x, y) {
    Ciz.arc(ekran, GRI, [x - 8, y - 14, 16, 18], 0, Math.PI, 3);
    Ciz.rect(ekran, GRI, [x - 11, y - 5, 22, 16], undefined, 3);
  }

  yetenek_ciz(dt) {
    let aciklama, ad, baslik, bekle, deger, etiket, hasar, j, k, oran, r, rk, ulti, y0;
    this.arka_plan(true);
    panel([0, 0, W, H], [8, 5, 20], 150, undefined, 0);
    yaz("YETENEKLERİNİ SEÇ", 318, 28, ALTIN, 30, true, "baslik");
    let fare = fare_yeri();
    this.kutular = [];
    for ([baslik, y0, rk] of [["NORMAL YETENEKLER  (1 · 2 · 3)", 58, [170, 160, 255]], ["ULTİ YETENEKLER  (4)", 250, [255, 130, 140]]]) {
      yaz(baslik, 16, y0 - 9, rk, 14, false, true);
    }
    let _jn = YET.length;
    for (j = 0; j < _jn; j++) {
      ulti = j >= ULTI;
      k = ulti ? j - ULTI : j;
      r = new Rect(14 + mod(k, 8) * 77, (ulti ? 270 : 68) + Math.floor(k / 8) * 58, 74, 55);
      let acik_ = this.y_acik(j);
      let secili = this.kusam.includes(j);
      let ust = r.collidepoint(fare);
      if (ust && !dolu(this.surukle)) {
        this.bak = j;
      }
      panel(r, ulti && acik_ ? [84, 24, 40] : acik_ ? [40, 30, 82] : [30, 28, 38], 235, secili ? ALTIN : ust ? BEYAZ : [90, 76, 130], 8, secili || ust ? 3 : 1);
      if (acik_) {
        ekran.blit(simge(j, 34), [r.centerx - 17, r.y + 3]);
        yaz(YET[j][0], r.centerx, r.bottom - 9, BEYAZ, 11, undefined, undefined, 70, false);
        if (secili) {
          Ciz.circle(ekran, ALTIN, [r.right - 9, r.y + 9], 8);
          yaz(String(this.kusam.indexOf(j) + 1), r.right - 9, r.y + 9, SIYAH, 11, undefined, true, undefined, false);
        }
      } else {
        this.kilit_ciz(r.centerx, r.y + 22);
        yaz(j === IYI_Y ? "iyi son" : j === GIZLI_Y ? "GİZLİ" : `Bölüm ${this.gerek(j)}`, r.centerx, r.bottom - 9, GRI, 11, undefined, undefined, undefined, false);
      }
      this.kutular.push([r, j, null]);
    }
    yaz("Sürükleyip yuvaya bırak (ya da tıkla)  ·  Sağ tık: yuvayı boşalt", 318, 465, [220, 220, 245], 14);
    for (let i = 0; i < 4; i++) {
      r = this.yuva_kutusu(i);
      j = this.kusam[i];
      let uygun = this.surukle && this.surukle.j >= ULTI === (i === 3);
      let kenar = uygun?.length > 0 ? [120, 255, 160] : i === 3 ? [255, 100, 120] : [150, 130, 230];
      panel(r, i === 3 ? [60, 18, 32] : [26, 20, 52], 240, kenar, 14, uygun?.length > 0 && r.collidepoint(fare) ? 4 : 2);
      yaz(i === 3 ? "ULTİ · 4" : `YUVA · ${i + 1}`, r.centerx, r.y + 13, i !== 3 ? ALTIN : [255, 160, 170], 13, undefined, true);
      if (j >= 0 && !(this.surukle?.length > 0 && esit(this.surukle.yuva, i))) {
        ekran.blit(simge(j, 56), [r.centerx - 28, r.y + 26]);
        yaz(YET[j][0], r.centerx, r.bottom - 14, BEYAZ, 13, undefined, undefined, r.w - 10);
        this.kutular.push([r, j, i]);
        if (r.collidepoint(fare) && !dolu(this.surukle)) {
          this.bak = j;
        }
      } else {
        yaz("+", r.centerx, r.y + 56, [130, 120, 170], 40);
      }
    }
    // sağ panel: savaş klibi
    panel([632, 8, 360, 584], undefined, undefined, [130, 110, 200]);
    yaz("SAVAŞ KLİBİ", 812, 30, ALTIN, 17, undefined, true);
    j = this.surukle?.length > 0 ? this.surukle.j : this.bak;
    if (!this.onizleme || this.onizleme.j !== j || this.onizleme.kostum !== this.kostum) {
      this.onizleme = new Onizleme(j, this.kostum);
    }
    this.onizleme.guncelle(dt);
    this.onizleme.ciz(638, 48, 0.58);
    Ciz.rect(ekran, YET[j][5], [637, 47, 350, 211], 2);
    [ad, hasar, bekle, , , , aciklama] = YET[j];
    ulti = j >= ULTI;
    yaz(ad, 812, 284, acik(YET[j][5], 0.25), 26, undefined, true, 340);
    yaz(ulti ? "ULTİ YETENEK" : "NORMAL YETENEK", 812, 312, ulti ? [255, 130, 140] : [170, 160, 255], 13, undefined, true);
    for ([k, [etiket, deger, oran, rk]] of sirali([["Hasar", String(Math.trunc(hasar * YETENEK_CARPANI)), hasar / 900, [235, 80, 90]], ["Bekleme", `${bicim(bekle * (dolu(ulti) ? 1.6 : 1), ".0f")} sn`, bekle / 45, [90, 170, 255]]])) {
      let y = 338 + k * 28;
      yaz(etiket, 648, y - 9, GRI, 15, false);
      Ciz.rect(ekran, [30, 24, 50], [726, y - 5, 178, 11], undefined, 5);
      Ciz.rect(ekran, rk, [726, y - 5, 178 * Math.min(1, oran * 0.9 + 0.1), 11], undefined, 5);
      yaz(deger, 976 - font(15, true).size(deger)[0], y - 10, BEYAZ, 15, false, true);
    }
    yaz(aciklama, 812, 398, [230, 230, 250], 15, undefined, undefined, 340);
    yaz("Tüm yetenekler farenin gösterdiği yere gider.", 812, 420, [150, 255, 180], 13);
    if (ozellik(this, "uyari", null)?.length > 0 && this.uyari[1] > 0) {
      yaz(this.uyari[0], 812, 446, [255, 140, 120], 15, undefined, true);
      this.uyari = [this.uyari[0], this.uyari[1] - dt];
    }
    if (!this.y_acik(j)) {
      yaz("Bu yetenek henüz kilitli", 812, 446, [255, 190, 120], 14);
    }
    if (this.savas_akisi) {
      this.buton("SAVAŞ!", 650, 474, 324, 58, this.baslat.bind(this), [30, 140, 75], 26);
    } else {
      this.buton("KAYDET", 650, 474, 324, 58, (() => this.git("menu")), [30, 140, 75], 24);
    }
    this.buton("Geri", 650, 544, 156, 38, this.geri.bind(this), undefined, 16);
    this.buton("Ana Menü", 818, 544, 156, 38, (() => this.git("menu")), undefined, 16);
    if (this.surukle?.length > 0) {
      let [mx, my] = fare;
      isik(mx, my, 60, koyu(eleman(YET, this.surukle.j)[5], 0.3));
      ekran.blit(simge(this.surukle.j, 60), [mx - 30, my - 30]);
    }
  }

  // ---------- ana menü ----------
  ana_ciz() {
    let g, i, is_, k, x, yazi;
    this.arka_plan(undefined, this._ana_sahne.bind(this));
    let t = this.saat_t;
    if (!("_harfler" in Menuler)) {  // başlık: dalgalanan altın harfler
      let q = 2.5;
      let f = yaziTipi(Math.trunc(52 * q), _YOL.baslik);
      let harfler = [];
      x = 500 - f.size("ELEMENTLERE KARŞI")[0] / q / 2;
      for (const h of dizi("ELEMENTLERE KARŞI")) {
        g = f.render(h, true, BEYAZ);
        let r = new Yuzey(g.get_size());
        r.blit(degrade([[0, [255, 252, 214]], [0.42, [255, 208, 86]], [0.55, [214, 120, 34]], [1, [255, 190, 90]]], g.get_size()), [0, 0]);
        r.blit(g, [0, 0], null, CARPA);
        let w = g.get_width() / q, yy = g.get_height() / q;
        harfler.push([x, new HD(new Doku(r), w, yy, undefined, 0.55, [1, 0.8, 0.4])]);
        x += f.size(h)[0] / q;
      }
      Menuler._harfler = harfler;
    }
    isik(500, 62, 360, [120, 50, 130]);
    for ([i, [x, g]] of sirali(Menuler._harfler)) {
      let y = 58 + Math.sin(t * 2.2 + i * 0.45) * 3 - g.h / 2;
      k = g.copy();
      k.hacim = 0; k.ton = [0.1, 0, 0.08]; k.alfa = 0.8;
      ekran.blit(k, [x + 2.5, y + 4]);
      ekran.blit(g, [x, y]);
    }
    let plaka = new Rect(355, 106, 290, 38);  // imza plakası
    panel(plaka, [30, 14, 40], 235, ALTIN, 19, 2);
    ekran.set_clip(plaka.inflate(-8, -6));
    let px = plaka.x + mod(t * 150, 620) - 160;
    Ciz.polygon(ekran, [255, 220, 160, 70], [[px, plaka.y], [px + 34, plaka.y], [px + 12, plaka.bottom], [px - 22, plaka.bottom]]);
    ekran.set_clip(null);
    yaz("Direct by Kayra Özyer", plaka.centerx, plaka.centery, [255, 232, 160], 21, true, "baslik", 230);
    for (x of [plaka.x + 22, plaka.right - 22]) {
      Ciz.polygon(ekran, ALTIN, yildiz_noktalari(x, plaka.centery, 9, 5, 0.45, t * 1.5));
    }
    this.buton("DEVAM ET", 350, 164, 300, 60, this.hikayeye_devam.bind(this), [190, 90, 30], 23, undefined, this.hikaye.acik ? `Bölüm ${this.hikaye.bolum} · ${eleman(BOSLAR, this.hikaye.bolum - 1).ad}` : "Yeni hikâye başlat");
    this.buton("OYNA", 350, 236, 300, 56, this.oyna.bind(this), [165, 36, 74], 27);
    for ([k, [yazi, is_]] of sirali([["Karakterler", this.karakterler.bind(this)], ["Yetenekler", this.yetenekler_menu.bind(this)], ["Grafik", (() => this.alt_menu("grafik"))], ["Ayarlar", (() => this.alt_menu("ayar"))], ["Kontroller", (() => this.alt_menu("kontroller"))], ["Nasıl Oynanır", (() => this.alt_menu("nasil"))], ["İstatistikler", (() => this.alt_menu("istatistik"))], ["Çıkış", this.cikis.bind(this)]])) {
      this.buton(yazi, 350 + mod(k, 2) * 154, 306 + Math.floor(k / 2) * 50, 146, 42, is_, yazi === "Grafik" ? [30, 110, 140] : yazi === "Çıkış" ? [80, 40, 60] : [82, 56, 170], 17);
    }
    let c = renk(KARAKTER[this.kostum][4]);
    panel([60, 502, 220, 60], undefined, 215, acik(c, 0.3));
    yaz(KARAKTER[this.kostum][0], 170, 520, ALTIN, 18, undefined, true, 205);
    yaz(`Sv ${Math.min(50, 1 + Math.floor(al(this.xp, String(this.kostum), 0) / 200))}  ·  ${eleman(GUC, this.kostum)[0]}`, 170, 544, BEYAZ, 13, undefined, undefined, 205);
    k = mod(Math.trunc(t / 3.6), 15);
    panel([712, 502, 236, 60], undefined, 215, TANRI_RENK[k]);
    yaz(TANRILAR[k], 830, 520, acik(TANRI_RENK[k], 0.3), 18, undefined, true);
    yaz(TANRI_UNVAN[k], 830, 544, BEYAZ, 13, undefined, undefined, 222);
    yaz(`Kontrol: ${this.kontrol === "wasd" ? "Klavye + Fare" : "Sadece Fare"}${Kol.var_ ? " + Oyun kolu" : ""}   ·   F11: tam ekran`, 500, 582, [200, 195, 230], 14);
    if (typeof Secim !== "undefined") this.buton(Secim.yazi(8), 846, 14, 140, 36, () => Secim.degistir(), [150, 70, 24], 14);
  }

  // ---------- kontroller ----------
  tus_ciz(metin, x, y, g = 34, h = 32, yanik = false) {
    Ciz.rect(ekran, [14, 10, 26], [x, y + 3, g, h], undefined, 6);
    Ciz.rect(ekran, yanik ? [235, 170, 50] : [62, 56, 86], [x, y, g, h], undefined, 6);
    Ciz.rect(ekran, yanik ? [255, 232, 160] : [110, 100, 140], [x, y, g, h], 2, 6);
    yaz(metin, x + g / 2, y + h / 2, yanik ? SIYAH : [170, 165, 200], 14, undefined, true, undefined, false);
  }

  fare_ciz(x, y, sol = false, sag = false, orta = false) {
    let g = 70, h = 104;
    Ciz.rect(ekran, [62, 56, 86], [x, y, g, h], undefined, 34);
    for (const [yanik, rx, kose] of [[sol, x, {border_top_left_radius: 34}], [sag, x + g / 2, {border_top_right_radius: 34}]]) {
      if (yanik) {
        Ciz.rect(ekran, [235, 170, 50], [rx, y, g / 2, 46], kose.w, kose.border_radius, kose.border_top_left_radius, kose.border_top_right_radius);
      }
    }
    Ciz.line(ekran, [20, 14, 36], [x + g / 2, y], [x + g / 2, y + 46], 2);
    Ciz.line(ekran, [20, 14, 36], [x, y + 46], [x + g, y + 46], 2);
    Ciz.rect(ekran, orta ? [90, 230, 255] : [30, 24, 48], [x + g / 2 - 6, y + 12, 12, 24], undefined, 6);
    Ciz.rect(ekran, [170, 160, 210], [x, y, g, h], 2, 34);
  }

  kombo_ac(n) {
    this.kombo_sayfa = n; this.kombo_bak = 0; this.kombo_t = this.saat_t;
  }

  /** F E dizisini renkli tuşlarla gösterir */
  tuslar_ciz(tuslar, x, y) {
    for (const [i, h] of sirali(dizi(tuslar))) {
      let r = [x + i * 27, y - 11, 23, 22];
      Ciz.rect(ekran, h === "F" ? [196, 62, 54] : [52, 104, 206], r, undefined, 6);
      Ciz.rect(ekran, h === "F" ? [255, 225, 190] : [190, 220, 255], r, 1.5, 6);
      yaz(Kumanda.ad(h === "F" ? "yumruk" : "tekme"), x + i * 27 + 11.5, y, BEYAZ, 13, undefined, true, 20, false);
    }
  }

  /** Kontroller > Kombolar: liste + canlı gösterim */
  kombolar_ciz() {
    let ac, ad, durum, i, kare, liste, tus;
    this.baslik_yaz("KOMBOLAR ve HAREKETLER", 30, 30);
    let fare = fare_yeri(), s = this.kombo_sayfa;
    let sekmeler = ["Hareketler", "Yerde", "Özel durumlar"];
    for ([i, ad] of sirali(sekmeler)) {
      this.buton(ad, 24 + i * 210, 62, 200, 36, ((i) => () => this.kombo_ac(i + 1))(i), s === i + 1 ? [150, 100, 20] : [70, 48, 130], 17);
    }
    if (s === 1) {
      liste = HAREKETLER.map(([ad, tus, ac, kare]) => [ad, "", Kumanda.metin(tus), ac, kare]);
    } else {
      liste = KOMBOLAR.filter(k => (k[2] === "yer") === (s === 2)).map(k => [k[0], k[1], Kumanda.metin(k[3] || ""), k[4], k[6]]);
    }
    let yuk = liste.length > 11 ? 30 : liste.length > 8 ? 43 : 53;
    for ([i, [ad, tus, durum, ac, ]] of sirali(liste)) {
      let r = new Rect(24, 108 + i * yuk, 640, yuk - 5);
      if (r.collidepoint(fare) && this.kombo_bak !== i) {
        this.kombo_bak = i; this.kombo_t = this.saat_t;
      }
      let sec = this.kombo_bak === i;
      panel(r, sec ? [62, 42, 108] : [24, 20, 46], 236, sec ? ALTIN : [90, 78, 136], 9, 2);
      yaz(ad, r.x + 14, r.centery - 11, sec ? ALTIN : BEYAZ, 16, false, true, 170);
      if (tus) {
        if (durum) {
          yaz(durum, r.x + 196, r.centery - 9, [170, 230, 255], 13, false, undefined, 124);
        }
        this.tuslar_ciz(tus, r.x + (durum ? 326 : 200), r.centery);
        yaz(ac, r.x + (durum ? 412 : 346), r.centery - 9, [214, 212, 232], 13, false, undefined, durum ? 220 : 286);
      } else {
        yaz(durum, r.x + 170, r.centery - 10, [170, 230, 255], 14, false, true, 176);
        yaz(ac, r.x + 352, r.centery - 9, [214, 212, 232], 13, false, undefined, 280);
      }
    }
    this.kombo_bak = Math.min(this.kombo_bak, liste.length - 1);
    [ad, tus, durum, ac, kare] = liste[this.kombo_bak];
    panel([680, 62, 296, 470], [16, 12, 34], 240, [130, 110, 200], 14);
    yaz(ad, 828, 90, ALTIN, 21, undefined, true, 270);
    let t = mod(this.saat_t - this.kombo_t, 1.9);
    i = Math.min(kare.length - 1, Math.trunc(t / 0.3));
    let poz = kare[i], aci = 0;
    let c = acik(renk(KARAKTER[this.kostum][4]), 0.3);
    isik(828, 300, 190, hdr(c, 0.32));
    Ciz.golge(ekran, 828, 398, 70, 10, 0.8);
    let x = 828, y = 300, sx = 1;
    let hava = [5, 6, 7, 36, 37, 38, "t"].includes(poz);
    if (["t", "y"].includes(poz)) {  // takla / yuvarlanma
      [aci, poz, y] = [mod(t / 0.6, 1) * 360 * (poz === "y" ? 1 : -1), 35, 300 + (poz === "y" ? 34 : 0)];
    } else if (poz === "d") {
      sx = Math.cos(t * 16) || 0.1; poz = 34;
    }
    if (hava) {
      y -= 34;
    }
    let g = kahraman_sprite(this.kostum, 230, poz, false);
    ekran.sprite(g, x, y, sx, 1, aci);
    if ([32, 33, 34, 36, 37, 39].includes(poz) && mod(t, 0.3) < 0.2) {
      let p = mod(t, 0.3) / 0.2;
      for (let q = 0; q < 8; q++) {
        let a = -1.2 + q * 0.3;
        if (q / 8 < p * 1.4) {
          isik_cizgi([x + Math.cos(a) * 118, y + Math.sin(a) * 104], [x + Math.cos(a + 0.3) * 118, y + Math.sin(a + 0.3) * 104], 4 + q * 1.3, hdr(c, 1.3 * (1 - p)), 0.7);
        }
      }
    }
    if (tus) {
      if (durum) {
        yaz(durum, 828, 436, [170, 230, 255], 15, undefined, true);
      }
      let u = tus.length * 27 - 4;
      this.tuslar_ciz(tus, 828 - u / 2, 462);
    } else {
      yaz(durum, 828, 450, [170, 230, 255], 17, undefined, true, 270);
    }
    yaz(ac, 828, 500, BEYAZ, 14, undefined, undefined, 276);
    yaz(`${Kumanda.ad("yumruk")}: yumruk   ${Kumanda.ad("tekme")}: tekme`, 828, 126, GRI, 14);
    this.buton("Geri", 410, 548, 180, 40, this.geri.bind(this));
  }

  kontroller_ciz() {
    if (this.kombo_sayfa) {
      return this.kombolar_ciz();
    }
    let fare = fare_yeri();
    if (this.tus_sayfa) {
      return this.atama_ciz();
    }
    this.baslik_yaz("KONTROLLER", 34, 34);
    let T_ = (...e) => e.map(k => Kumanda.ad(k)).join(" / ");
    let kartlar = [["wasd", "KLAVYE + FARE  /  OYUN KOLU", [[T_("sol", "sag"), `yürü  ·  ${T_("asagi")}: hızlı düş`], [T_("zipla"), "zıpla (kanatlılar: basılı tut, uç)"], [(Kol.aktif ? "Sağ çubuk + " : "Fare + ") + T_("ates"), "nişan al, ateş et"], [T_("y1", "y2", "y3", "y4"), "yetenek kullan (sonuncusu ulti)"], [Kumanda.ad("guc", true), "karakter gücü"], [T_("egil", "siyril"), "eğil, kay  /  sıyrıl"], [T_("yumruk", "tekme"), "yumruk / tekme (kombolara bak!)"]]], ["fare", "SADECE FARE", [["Sağ tık", "oraya yürü (basılı tut: takip)"], ["Yukarıya sağ tık", "zıpla (kanatlılar uçar)"], ["Sol tık basılı", "imlece ateş et"], ["Tekerlek", "yetenek / güç seç"], ["Orta tık", "seçileni kullan"], ["Alttaki kutu", "tıkla: onu seç"], ["Üstteki düğme", "duraklat"]]]];
    for (const [i, [kod, ad, satirlar]] of sirali(kartlar)) {
      let r = new Rect(22 + i * 486, 76, 470, 460);
      let secili = this.kontrol === kod;
      let ust = r.collidepoint(fare);
      panel(r, secili ? [44, 30, 80] : [22, 18, 42], 238, secili ? ALTIN : ust ? BEYAZ : [100, 86, 150], 16, secili ? 4 : 2);
      yaz(ad, r.centerx, r.y + 24, secili ? ALTIN : BEYAZ, 23, undefined, true);
      let x = r.x, y = r.y;
      if (kod === "wasd") {
        let var_ = (k) => Kumanda.bul(k) !== null;
        for (let n = 0; n < 4; n++) {
          this.tus_ciz(String(n + 1), x + 52 + n * 39, y + 52, undefined, undefined, var_(49 + n));
        }
        for (const [n, h] of sirali(dizi("QWER"))) {
          this.tus_ciz(h, x + 62 + n * 39, y + 90, undefined, undefined, var_(h.charCodeAt(0) + 32));
        }
        for (const [n, h] of sirali(dizi("ASDF"))) {
          this.tus_ciz(h, x + 74 + n * 39, y + 128, undefined, undefined, var_(h.charCodeAt(0) + 32));
        }
        this.tus_ciz("ESC", x + 10, y + 52, undefined, undefined, true);
        this.tus_ciz("BOŞLUK", x + 134, y + 166, 116, 28, var_(32));
        this.tus_ciz("SHIFT", x + 72, y + 166, 58, 28, var_(312));
        this.tus_ciz("CTRL", x + 14, y + 166, 54, 28, var_(310));
        let sl = Kumanda.bul(331), sg = Kumanda.bul(333), kisa = (e) => e ? EYLEM[e][0].split(" / ")[0] : "";
        this.fare_ciz(x + 330, y + 70, sl, sg);
        yaz(kisa(sl), x + 316, y + 58, ALTIN, 13, undefined, undefined, 90);
        yaz(kisa(sg), x + 416, y + 58, ALTIN, 13, undefined, undefined, 90);
        yaz("nişan", x + 365, y + 188, [200, 200, 230], 13);
      } else {
        this.fare_ciz(x + 200, y + 68, true, true, true);
        for (const [metin, tx, ty, ux, uy, rk] of [["SOL: ateş", 96, 76, 218, 88, ALTIN], ["SAĞ: yürü", 372, 76, 252, 88, ALTIN], ["TEKERLEK: seç", 96, 150, 232, 92, [90, 230, 255]], ["ORTA TIK: kullan", 376, 150, 238, 100, [90, 230, 255]]]) {
          Ciz.line(ekran, rk, [x + tx + (tx < 200 ? 52 : -52), y + ty], [x + ux, y + uy], 2);
          yaz(metin, x + tx, y + ty, rk, 14, undefined, true);
        }
        yaz("Klavyeye hiç gerek yok", x + 235, y + 188, [200, 200, 230], 13);
      }
      for (const [n, [tus, is_]] of sirali(satirlar)) {
        let sy = y + 214 + n * 30;
        panel([x + 16, sy - 12, 156, 25], [60, 46, 100], 255, undefined, 6);
        yaz(tus, x + 94, sy, [255, 232, 160], 14, undefined, true, 148);
        yaz(is_, x + 184, sy - 10, BEYAZ, 15, false, undefined, 276);
      }
      yaz(secili ? "SEÇİLİ" : "Seçmek için tıkla", r.centerx, r.bottom - 20, secili ? [140, 255, 170] : GRI, 16, undefined, true);
      this.dugmeler.push([r, (() => this.kontrol_sec(kod))]);
    }
    this.buton("Geri", 90, 548, 140, 40, this.geri.bind(this));
    this.buton("TUŞ ATAMA ve OYUN KOLU", 246, 548, 330, 40, (() => { this.tus_sayfa = 1; efekt_sesi("tik", this.ses); }), [30, 110, 140], 18);
    this.buton("KOMBOLAR ve HAREKETLER", 592, 548, 320, 40, (() => this.kombo_ac(1)), [170, 100, 20], 18);
  }

  /** Kontroller > Tuş atama: her eyleme iki klavye/fare tuşu, iki kol düğmesi */
  atama_ciz() {
    this.baslik_yaz("TUŞ ATAMA", 30, 30);
    let bs = this.tus_sayfa === 2, TA = bs ? "tuslar_s" : "tuslar_ata", KA = bs ? "kol_s" : "kol_ata", EY = bs ? EYLEM_S : EYLEM;
    if (!this.atanan) for (const [i, ad] of [[1, "3. ŞAHIS"], [2, "1. ŞAHIS"]]) this.buton(ad, i === 1 ? 24 : 136, 14, 106, 36, () => { this.tus_sayfa = i; efekt_sesi("tik", this.ses); }, this.tus_sayfa === i ? [176, 118, 30] : undefined, 15);
    let an = this.atanan, fare = fare_yeri();
    panel([22, 60, 956, 480], [18, 14, 36], 236, [130, 110, 200], 14);
    yaz("KLAVYE / FARE", 455, 76, ALTIN, 14, undefined, true);
    yaz("OYUN KOLU" + (Kol.var_ ? "  (bağlı)" : ""), 800, 76, Kol.var_ ? [150, 255, 180] : ALTIN, 14, undefined, true);
    for (const [i, e] of sirali(Object.keys(EY))) {
      let y = 90 + i * 29.6;
      if (mod(i, 2) === 0) {
        Ciz.rect(ekran, [255, 255, 255, 10], [30, y, 940, 29], undefined, 6);
      }
      yaz(EY[e][0], 44, y + 4, BEYAZ, 16, false, true, 230);
      for (const [n, [liste, yer, x, g]] of sirali([[TA, 0, 290, 160], [TA, 1, 458, 160], [KA, 0, 640, 156], [KA, 1, 804, 156]])) {
        let r = new Rect(x, y + 2, g, 25), k = this[liste][e][yer];
        let sec = an && an[0] === liste && an[1] === e && an[2] === yer;
        let ust = !an && r.collidepoint(fare);
        panel(r, sec ? [150, 90, 20] : n < 2 ? [58, 44, 104] : [26, 74, 92], 250, sec || ust ? ALTIN : [96, 84, 146], 7, 2);
        let ad = sec ? (mod(Math.trunc(this.saat_t * 3), 2) ? "bas..." : "") : k == null ? "—" : n < 2 ? Kumanda.tus_adi(k) : Kol.dugme_adi(k);
        yaz(ad, r.centerx, r.centery, k == null && !sec ? GRI : BEYAZ, 14, undefined, true, g - 12);
        if (!an) {
          this.dugmeler.push([r, (() => { this.atanan = [liste, e, yer]; efekt_sesi("tik", this.ses); })]);
        }
      }
    }
    if (an) {
      yaz(an[0].startsWith("kol") ? (Kol.var_ ? "Kolda bir düğmeye bas  ·  Esc: vazgeç  ·  Delete: boşalt" : "Oyun kolu bağlı değil: kolu tak ve bir düğmesine bas  ·  Esc: vazgeç") : "Yeni tuşa ya da fare düğmesine bas  ·  Esc: vazgeç  ·  Delete: boşalt", 500, 568, [255, 232, 160], 17, undefined, true);
      return;
    }
    this.buton("Geri", 60, 550, 150, 38, this.geri.bind(this));
    this.buton("Varsayılana dön", 226, 550, 210, 38, (() => { this[TA] = bs ? varsayilan3(2) : varsayilan(2); this[KA] = bs ? varsayilan3(3) : varsayilan(3); this.sakla(); efekt_sesi("al", this.ses); }), [170, 30, 50], 16);
    this.buton(this.titresim ? "Kol titreşimi: Açık" : "Kol titreşimi: Kapalı", 452, 550, 210, 38, (() => { this.degistir("titresim"); Kol.titre(0.7, 0.3); }), this.titresim ? [30, 120, 75] : [110, 45, 60], 16);
    if (bs) {                                                 // 1. şahıs: kolun kendi ayarları
      const hz = v => () => { this.kol_hiz = sinirla(this.kol_hiz + v, 30, 250); this.sakla(); }, ac = v => v ? "Açık" : "Kapalı", rk = v => v ? [30, 120, 75] : [110, 45, 60];
      this.buton("−", 676, 550, 30, 38, hz(-10), undefined, 20); yaz(`%${this.kol_hiz}`, 734, 561, ALTIN, 15, undefined, true); yaz("Kol bakış hızı", 734, 579, GRI, 11, undefined, undefined, 54); this.buton("+", 762, 550, 30, 38, hz(10), undefined, 20);
      this.buton("Nişan yardımı", 800, 550, 88, 38, () => { this.kol_yardim = !this.kol_yardim; this.sakla(); efekt_sesi("tik", this.ses); }, rk(this.kol_yardim), 13, true, ac(this.kol_yardim));
      this.buton("Dikey ters", 894, 550, 84, 38, () => { this.kol_ters = !this.kol_ters; this.sakla(); efekt_sesi("tik", this.ses); }, rk(this.kol_ters), 13, true, ac(this.kol_ters));
    } else yaz("Aynı tuşu seçersen yer değiştirirler.", 820, 569, GRI, 14, undefined, undefined, 290);
  }

  /** seçilen kutu için basılan ilk tuş */
  tus_ata(tus, fare) {
    let [liste, e, yer] = this.atanan;
    if (tus == null && fare == null) {
      return;
    }
    if (tus === TUS.ESCAPE || tus === TUS.F11) {
      this.atanan = null;
    } else if (tus === 346) {
      if (this[liste][e].length > 1) {  // eylem tuşsuz kalmasın
        this[liste][e].splice(Math.min(yer, this[liste][e].length - 1), 1);
        this.sakla();
      }
      this.atanan = null;
    } else if (liste.startsWith("tuslar")) {
      Kumanda.ata(this, liste, e, yer, tus ?? 330 + fare);
      this.atanan = null;
      efekt_sesi("al", this.ses);
    } else {
      this.atanan = null;
    }
  }

  // ---------- diğer ekranlar ----------
  ayar_ciz() {
    if (this.dil_sayfa) return this.dil_ciz();
    this.baslik_yaz("AYARLAR", 34, 34);
    panel([250, 70, 500, 476], undefined, undefined, [130, 110, 200]);
    let y = 78;
    for (const [ad, ne] of [["Müzik sesi", "muzik"], ["Efekt sesi", "ses"], ["Konuşma sesi", "konusma"]]) {
      let v = ozellik(this, ne);
      yaz(ad, 270, y + 8, BEYAZ, 19, false);
      this.buton("−", 480, y, 44, 40, (() => this.degistir(ne, -1)), undefined, 22);
      Ciz.rect(ekran, [30, 24, 50], [534, y + 14, 130, 13], undefined, 6);
      Ciz.rect(ekran, ALTIN, [534, y + 14, 130 * v / 100, 13], undefined, 6);
      yaz(`%${v}`, 599, y + 36, GRI, 12);
      this.buton("+", 674, y, 44, 40, (() => this.degistir(ne, 1)), undefined, 22);
      y += 47;
    }
    let ac = (v) => v ? ["Açık", [30, 120, 75]] : ["Kapalı", [110, 45, 60]];
    let savasta = this.onceki === "duraklat";
    let satirlar = [["Tam ekran (F11)", "tam", ac(this.tam)], ["Ekran sarsıntısı", "sarsinti", ac(this.sarsinti)], ["Hasar sayıları", "sayilar_acik", ac(this.sayilar_acik)], ["Giriş sahneleri", "sahneler", ac(this.sahneler)], ["Hitbox göster", "hitbox", ac(this.hitbox)]];
    for (const [ad, ne, [deger, rk]] of satirlar) {
      yaz(ad, 270, y + 8, BEYAZ, 19, false);
      this.buton(deger, 534, y, 184, 38, (() => this.degistir(ne)), rk, 17);
      y += 44;
    }
    y -= 4;
    this.buton("Dil / Language", 34, 78, 200, 44, () => { this.dil_sayfa = true; efekt_sesi("tik", this.ses); }, [30, 110, 140], 18, undefined, DILLER[this.dil]);
    panel([34, 134, 200, 100], undefined, undefined, [130, 110, 200]);
    yaz("1. şahıs fare hızı", 134, 154, BEYAZ, 15);
    this.buton("−", 46, 176, 44, 40, () => { this.hassas = Math.max(20, this.hassas - 10); this.sakla(); }, undefined, 22);
    yaz(`%${this.hassas}`, 134, 196, ALTIN, 19, undefined, true);
    this.buton("+", 178, 176, 44, 40, () => { this.hassas = Math.min(300, this.hassas + 10); this.sakla(); }, undefined, 22);
    this.buton("Grafik...", 270, y + 6, 130, 40, (() => this.kontrol_ac("grafik")), [30, 110, 140], 17);
    this.buton("Kontroller...", 410, y + 6, 130, 40, this.kontrol_ac.bind(this), undefined, 17);
    this.buton(this.sifir_onay ? "Emin misin? Evet, sil" : "İlerlemeyi sıfırla", 550, y + 6, 168, 40, this.sifir_onay ? this.sifirla.bind(this) : this.sifir_sor.bind(this), [170, 30, 50], 16, !savasta);
    this.buton("Kaydı dosyaya indir", 270, y + 54, 219, 36, () => { Kayit.indir(this.kayit_verisi()); this.kayit_mesaj = "Kayıt indirildi: karsi_kayit.json"; }, undefined, 16);
    this.buton("Dosyadan kayıt yükle", 499, y + 54, 219, 36, () => Kayit.sec(v => this.kayit_yukle(v)), undefined, 16, !savasta);
    if (this.kayit_mesaj) yaz(this.kayit_mesaj, 500, y + 99, GRI, 13);
    this.buton("Geri", 410, 550, 180, 40, this.geri.bind(this));
  }

  /** Ayarlar > Dosyadan kayıt yükle */
  kayit_yukle(veri) {
    if (!veri) { this.kayit_mesaj = "Bu dosya bir oyun kaydı değil."; return; }
    Kayit.yaz(veri);
    this.yukle();
    this.grafik_uygula();
    this.kayit_mesaj = "Kayıt yüklendi.";
  }

  sifir_sor() {
    this.sifir_onay = true;
  }

  kontrol_ac(ekran_ = "kontroller") {
    this.ayar_oncesi = this.onceki;
    this.onceki = "ayar"; this.durum = ekran_;
  }

  nasil_ciz() {
    this.baslik_yaz("NASIL OYNANIR", 34, 34);
    panel([110, 74, 780, 456], undefined, undefined, [130, 110, 200]);
    let metin = [["Amaç", "Altı elementin efendilerini yen, tanrılara meydan oku, Yaratıcı Kayra'ya ulaş."], ["Zıpla", Kumanda.metin("Boşluk ile zıpla. Havadaki zeminler katıdır: yanından zıplayıp üstüne çık. Kanatlılar Boşluk basılıyken uçar.")], ["Hareketler", Kumanda.metin("Ctrl eğil ve kay, Shift sıyrıl, havada ya da duvarda Boşluk: ters takla. Hasar alınca koruma YOK!")], ["Kombolar", Kumanda.ad("yumruk") + ": " + T_("Yumruk") + ", " + Kumanda.ad("tekme") + ": " + T_("Tekme") + ". " + T_("Sırayla bas, kombo olur (Kontroller > Kombolar)")], ["Yetenek", "3 normal + 1 ulti seç. Hepsi nişan aldığın yere gider."], ["Güç", "Her karakterin kendine özel bir gücü vardır."], ["Uyarılar", "Kırmızı çizgi, daire ya da şerit: kaç! Alçak lazerin üstünden zıpla, yükseğinde yerde kal."], ["Bosslar", "Canı yarıya inen boss ÖFKELENİR ve hızlanır."], ["Kutular", "Ateş edip kır: can, 2 kat hasar, hız, hazır yetenek ya da BOMBA çıkar (bosslara da vurur)."], ["İlerleme", "Boss yere yıkılınca yol açılır: ileri yürü, ışıklı kapıdan geç, yeni bölüm başlar."], ["Seviye", "Kazandıkça karakterin seviye atlar: daha çok can ve hasar."], ["Kolay mod", "Kolay zorlukta bir kereliğine gökyüzünden yardım gelebilir..."]];
    for (const [k, [b, a]] of sirali(metin)) {
      let y = 94 + k * 38;
      panel([126, y - 15, 128, 30], [70, 48, 130], 255, undefined, 8);
      yaz(b, 190, y, ALTIN, 16, undefined, true);
      yaz(a, 270, y - 11, BEYAZ, 16, false, undefined, 606);
    }
    this.buton("Geri", 410, 548, 180, 40, this.geri.bind(this));
  }

  istatistik_ciz() {
    this.baslik_yaz("İSTATİSTİKLER", 34, 34);
    panel([250, 80, 500, 440], undefined, undefined, [130, 110, 200]);
    let st = this.stat;
    let acik_kar = toplam(sirali(dizi(GOREV)).filter(([i, [k, n]]) => !icinde(i, this.yasak) && (k === "bolum" ? this.ilerleme - 1 : al(st, k, 0)) >= n).map(([i, [k, n]]) => 1));
    let veriler = [["Geçilen bölüm", `${this.ilerleme - 1} / 30`], ["Yenilen düşman", al(st, "oldur", 0)], ["Yenilen büyük boss", al(st, "bos", 0)], ["Kullanılan ulti", al(st, "ulti", 0)], ["Ölüm sayısı", al(st, "olum", 0)], ["Açık karakter", `${acik_kar} / ${KARAKTER.length}`], ["Sıradaki tanrı", TANRILAR[mod(this.tanri, 15)]], ["En yüksek seviye", Math.max(...dizi([1, ...Object.values(this.xp).map(v => Math.min(50, 1 + Math.floor(v / 200)))]))], ["İyi son", dolu(al(st, "iyi")) ? "Açıldı" : "Henüz değil"]];
    for (const [k, [a, v]] of sirali(dizi(veriler))) {
      let y = 108 + k * 46;
      yaz(a, 280, y - 11, BEYAZ, 18, false);
      yaz(String(v), 660, y, ALTIN, 19, undefined, true);
      Ciz.line(ekran, [80, 68, 120], [270, y + 21], [730, y + 21]);
    }
    this.buton("Geri", 410, 548, 180, 40, this.geri.bind(this));
  }

  menu_ciz(dt) {
    let a, ac, alt, bilgi, e, fare, g, is_, k, m, rk, x, y, yazi, z;
    let d = this.durum;
    this.dugmeler = [];
    if (d === "menu") {
      return this.ana_ciz();
    }
    if (d === "yetenek") {
      return this.yetenek_ciz(dt);
    }
    if (d === "secim") {
      this.kayra_ciz();
      yaz("Seçimini yap.", 500, 410, BEYAZ, 24, undefined, true);
      this.buton("1) YOK EDİCİLİK GÜCÜNÜ AL", 90, 450, 390, 70, this.yok_et.bind(this), [150, 20, 40]);
      this.buton("2) REDDET VE SAVAŞ", 520, 450, 390, 70, this.kayra_savas.bind(this), [30, 110, 160]);
      return;
    }
    if (d === "grafik") {
      this.arka_plan();
      return this.grafik_ciz();
    }
    if (d === "duraklat" || ["ayar", "kontroller"].includes(d) && this.onceki === "duraklat" || d === "kontroller" && this.onceki === "ayar" && this.ayar_oncesi === "duraklat") {
      this.s3 ? this.s3.ciz(false) : this.savas_ciz(undefined, false);
      panel([0, 0, W, H], [6, 4, 16], 190, undefined, 0);
    } else {
      this.arka_plan(true);
      panel([0, 0, W, H], [8, 5, 20], 110, undefined, 0);
    }
    if (d === "ayar") {
      return this.ayar_ciz();
    }
    if (d === "kontroller") {
      return this.kontroller_ciz();
    }
    if (d === "nasil") {
      return this.nasil_ciz();
    }
    if (d === "istatistik") {
      return this.istatistik_ciz();
    }
    let geri_var = ["modlar", "gorus", "zorluk", "bolumler", "kostum", "harita"].includes(d);
    if (d === "duraklat") {
      this.baslik_yaz("DURAKLATILDI", 100);
      for ([k, [yazi, is_, rk]] of sirali([["DEVAM", this.devam_et.bind(this), [30, 130, 75]], ["Yeniden Başla", this.baslat.bind(this), [82, 56, 170]], ["Karakter / yetenek değiştir", this.tekrar_hazirlan.bind(this), [82, 56, 170]], ["Kontroller", (() => this.alt_menu("kontroller")), [82, 56, 170]], ["Ayarlar", (() => this.alt_menu("ayar")), [82, 56, 170]], ["Ana Menü", (() => this.git("menu")), [130, 40, 60]]])) {
        this.buton(yazi, 350, 158 + k * 62, 300, 52, is_, rk, 21);
      }
    } else if (d === "modlar") {
      this.baslik_yaz("MOD SEÇ", 50);
      let modlar = [["HİKAYE", "hikaye", "30 bölüm, 6 element", [190, 90, 30]], ["EXTREM", "extrem", "6 efendi aynı anda", [165, 36, 74]], ["TANRI MODU", "tanri", "15 tanrı arka arkaya", [90, 60, 180]], ["1 vs 1", "pvp", "rakibini ve haritanı seç", [30, 110, 150]]];
      if (dolu(al(this.stat, "iyi"))) {
        modlar.push(["YARATICI MODU", "yaratici", "her şey açık", [30, 130, 90]]);
      }
      for ([k, [a, m, alt, rk]] of sirali(dizi(modlar))) {
        this.buton(a, 320, 100 + k * 84, 360, 70, ((m) => () => this.mod_sec(m))(m), rk, 23, undefined, alt);
      }
    } else if (d === "gorus") {
      this.gorus_ciz();
    } else if (d === "zorluk") {
      this.baslik_yaz("ZORLUK", 70);
      if (this.mod === "hikaye") yaz("Bakış açısı ve zorluk bu hikâye bitene kadar değiştirilemez.", 500, 112, [255, 220, 150], 16);
      for ([k, z] of sirali(ZORLUK)) {
        this.buton(z[0], 320, 140 + k * 105, 360, 84, ((k) => () => this.zor_sec(k))(k), [[30, 130, 75], [180, 120, 30], [165, 36, 60]][k], 26, undefined, `düşman canı %${Math.trunc(z[1] * 100)}  ·  hasarı %${Math.trunc(z[2] * 100)}  ·  saldırı hızı %${yuvarla(z[3] * 100)}`);
      }
    } else if (d === "bolumler") {
      this.baslik_yaz("BÖLÜMLER", 34, 34);
      fare = fare_yeri();
      bilgi = null;
      for (let i = 0; i < 30; i++) {
        ac = i < (this.hikaye.acik ? this.hikaye.bolum : this.ilerleme);
        x = 30 + mod(i, 5) * 190; y = 68 + Math.floor(i / 5) * 78;
        this.buton("", x, y, 180, 70, (() => this.bolum_sec(i + 1)), koyu(ELEMENT[Math.floor(i / 5)][1], mod(i, 5) < 4 ? 0.55 : 0.35), undefined, ac);
        ciz_orta(boss_sprite(i, mod(i, 5) < 4 ? 66 : 74, 0), x + 34, y + 36);
        if (!ac) {
          panel([x + 8, y + 6, 52, 58], [20, 18, 28], 215);
          this.kilit_ciz(x + 34, y + 36);
        }
        yaz(`BÖLÜM ${i + 1}`, x + 118, y + 24, ac ? BEYAZ : GRI, 16, undefined, true);
        yaz(mod(i, 5) === 4 ? "BÜYÜK BOSS" : ELEMENT[Math.floor(i / 5)][0], x + 118, y + 47, mod(i, 5) === 4 ? ALTIN : [220, 220, 240], 13);
        if (new Rect(x, y, 180, 70).collidepoint(fare)) {
          bilgi = i;
        }
      }
      if (bilgi == null && this.hikaye.acik) yaz(`${this.hikaye.gorus ? "1. ŞAHIS" : "3. ŞAHIS"}  ·  ${ZORLUK[this.hikaye.zorluk][0]}  ·  hikâye bitene kadar kilitli`, 500, 538, ALTIN, 16, undefined, true);
      if (bilgi != null) {
        yaz(bilgi < (this.hikaye.acik ? this.hikaye.bolum : this.ilerleme) ? `${eleman(BOSLAR, bilgi).ad}` : "Kilitli: önceki bölümü geç", 500, 538, acik(eleman(ELEMENT, Math.floor(bilgi / 5))[1], 0.2), 18, undefined, true);
      }
    } else if (d === "kostum") {
      this.baslik_yaz("KARAKTERİNİ SEÇ", 30, 30);
      fare = fare_yeri();
      bilgi = this.kostum;
      for (const [i, kos] of sirali(KARAKTER)) {
        x = 16 + mod(i, 8) * 122; y = 62 + Math.floor(i / 8) * 140; ac = this.acik_mi(i);
        let ust = new Rect(x, y, 114, 132).collidepoint(fare);
        if (ust) {
          bilgi = i;
        }
        this.buton("", x, y, 114, 132, (() => this.giy(i)), i === this.kostum ? [120, 80, 200] : koyu(renk(kos[4]), 0.55), undefined, ac);
        g = kahraman_sprite(i, 100, ust && dolu(ac) ? 4 : 0);
        if (!ac) {
          g = g.copy();
          g.fill([55, 55, 70], CARP);
        }
        ciz_orta(g, x + 57, y + 52);
        let n;
        [k, n] = GOREV[i];
        yaz(kos[0], x + 57, y + 100, ac ? BEYAZ : GRI, 13, undefined, true, 108);
        alt = this.yasak.includes(i) ? "YASAK" : ac ? `Sv ${Math.min(50, 1 + Math.floor(al(this.xp, String(i), 0) / 200))}` : n > 1 || ["bos", "olum"].includes(k) ? `${n} ${eleman(GOREV_YAZI, k)}` : GOREV_YAZI[k];
        yaz(alt, x + 57, y + 118, ALTIN, 12, undefined, undefined, 108);
        if (!ac) {
          this.kilit_ciz(x + 96, y + 18);
        }
      }
      g = GUC[bilgi];
      panel([110, 486, 780, 58], undefined, undefined, acik(renk(KARAKTER[bilgi][4]), 0.3));
      yaz(`${eleman(KARAKTER, bilgi)[0]}  —  ${g[0]}: ${g[1]}  (${g[2]} sn)`, 500, 503, ALTIN, 17, undefined, true, 760);
      let dps = g[5] * g[6] / g[4] * ATIS_CARPANI;
      yaz(`Hız %${Math.trunc(g[3] * 100)}   ·   Atış gücü ${Math.trunc(dps)}   ·   Zırh %${Math.trunc(g[7] * 100)}`, 500, 527, BEYAZ, 14);
    } else if (d === "harita") {
      this.baslik_yaz("HARİTA VE RAKİP", 36, 34);
      for (k = 0; k < YENI_ARENA + YENI_SAYI; k++) {
        this.buton(ARENA3[k].ad, 30 + mod(k, 2) * 176, 80 + Math.floor(k / 2) * 46, 168, 40, ((k) => () => { this.harita = k; efekt_sesi("tik", this.ses); })(k), k === this.harita ? [176, 118, 30] : koyu(ELEMENT[ARENA3[k].e][1], 0.55), 17);
      }
      this.rakip = mod(this.rakip, this.mod === "yaratici" ? 46 : 45);
      let b = BOSLAR[this.rakip];
      panel([590, 80, 380, 366], undefined, undefined, b.renk);
      yaz("RAKİP", 780, 100, GRI, 15, undefined, true);
      isik(780, 250, 150, koyu(b.renk, 0.5));
      ciz_orta(boss_sprite(this.rakip, 240, 0), 780, 250);
      yaz(b.ad, 780, 390, acik(b.renk, 0.2), 22, undefined, true, 360);
      yaz(b.unvan, 780, 420, BEYAZ, 14);
      this.buton("‹", 600, 230, 46, 56, (() => this.rakip_sec(-1)), undefined, 30);
      this.buton("›", 914, 230, 46, 56, (() => this.rakip_sec(1)), undefined, 30);
      this.buton("« 5", 600, 300, 46, 34, (() => this.rakip_sec(-5)), undefined, 15);
      this.buton("5 »", 914, 300, 46, 34, (() => this.rakip_sec(5)), undefined, 15);
      this.buton("KARAKTER SEÇ", 640, 462, 280, 62, (() => this.git("kostum")), [30, 130, 75], 23);
    } else {
      let t = this.saat_t;
      if (d === "sonuc") {
        for (k = 0; k < 80; k++) {
          Ciz.polygon(ekran, ELEMENT[mod(k, 6)][1], yildiz_noktalari(mod(k * 173 + Math.sin(t + k) * 20, W), mod(k * 61 + t * (60 + mod(k, 4) * 20), H), 4 + mod(k, 5), 5, 0.45, t * 2 + k));
        }
        this.baslik_yaz(this.mod !== "kayra" || al(this.stat, "iyi") ? "ZAFER" : "SİLİNDİN", 90, 54);
        ciz_orta(kahraman_sprite(this.kostum, 220, 4), 500, 250);
        yaz(this.mesaj, 500, 380, BEYAZ, 20, undefined, true, 940);
        if (this.mod === "hikaye" && this.bolum < 30) {
          this.buton("SONRAKİ BÖLÜM", 340, 410, 320, 60, this.sonraki_bolum.bind(this), [30, 130, 75], 23);
          this.buton("Bölümler", 340, 482, 154, 44, this.sonuc_devam.bind(this), undefined, 17);
          this.buton("Ana Menü", 506, 482, 154, 44, (() => this.git("menu")), undefined, 17);
        } else {
          this.buton("DEVAM", 340, 420, 320, 60, this.sonuc_devam.bind(this), [30, 130, 75], 23);
        }
      } else {
        this.baslik_yaz("KAYBETTİN", 90, 54);
        yaz("Element seni yuttu... ama hikaye bitmedi.", 500, 160, BEYAZ, 20);
        ciz_orta(boss_sprite(this.s3 ? this.s3.ana : !this.ekstrem() ? this.bolum - 1 : 4, 180, 4), 500, 284);
        this.buton("TEKRAR DENE", 340, 392, 320, 60, this.baslat.bind(this), [165, 36, 74], 23);
        this.buton("Karakter / yetenek değiştir", 340, 464, 320, 44, this.tekrar_hazirlan.bind(this), undefined, 17);
        this.buton("Ana Menü", 410, 522, 180, 40, (() => this.git("menu")), undefined, 17);
      }
    }
    if (geri_var) {
      this.buton("Geri", 310, 552, 180, 38, this.geri.bind(this));
      this.buton("Ana Menü", 510, 552, 180, 38, (() => this.git("menu")));
    }
  }

  tekrar_hazirlan() {
    this.savas_akisi = true;
    this.git("kostum");
  }

  // =================================================================
  //                        KARE ve GİRDİLER
  // =================================================================
  kare(dt) {
    this.saat_t += dt;
    M.kare_basla(this.saat_t);
    let d = this.durum;
    Konus.guncelle(dt);
    if (d === "oyun") {
      this.isinma.next();
      this.guncelle(dt);
      Konus.laf(dt, this);
    } else if (d === "giris") {
      this.giris_guncelle(dt);
    } else if (d === "sahis") {
      this.s3.guncelle(dt);
    } else if (d === "sahne3") {
      this.sahne3.guncelle(dt);
    } else if (["thor", "yok"].includes(d)) {
      this.kare_t += dt;
    } else if (d === "ulti") {
      this.kare_t += dt;
      if (this.kare_t > 1.25) {
        this.durum = "oyun"; this.poz = 0.9;
        this.fare_hedefi();
        this.d.kx = this.x; this.d.ky = this.y;
        yetenek_at(this.d, this.kusam[3]);
        efekt_sesi("patla", this.ses);
      }
    }
    d = this.durum;
    if (d !== this.ses_durum) {  // sahne değişti: yarım kalan söz kesilir
      if (d !== "ulti" && this.ses_durum !== "ulti") {
        Konus.sus();
      }
      this.ses_durum = d;
    }
    Muzik.ayarla(this.SAVAS_DURUMLARI.includes(d) ? "savas" : "menu", this.muzik * (Konus.mesgul() ? 0.5 : 1));
    if (d === "oyun") {
      this.savas_ciz();
    } else if (d === "giris") {
      this.giris_ciz();
    } else if (d === "ulti") {
      this.ulti_ciz();
    } else if (d === "thor") {
      this.thor_ciz();
    } else if (d === "yok") {
      this.yok_ciz();
    } else if (d === "sahis") {
      this.s3.ciz();
    } else if (d === "sahne3") {
      this.dugmeler = [];
      this.sahne3.ciz();
    } else if (d === "diyalog") {
      this.diyalog_ciz(dt);
    } else {
      this.menu_ciz(dt);
    }
    if (d !== this.son_durum) {
      let sakin = ["oyun", "ulti", "duraklat", "sahis"];
      if (!(sakin.includes(d) && [...sakin, "diyalog"].includes(this.son_durum))) {
        this.gecis = 0.22;
      }
      this.son_durum = d;
    }
    if (this.gecis > 0) {
      panel([0, 0, W, H], [0, 0, 0], Math.floor(Math.trunc(255 * Math.min(1, this.gecis / 0.22)) / 15) * 15, undefined, 0);
      this.gecis -= dt;
    }
    if (this.duyuru?.length > 0) {  // önceki bölümün sonucu, yeni bölüm başlarken
      let [m, t] = this.duyuru;
      let p = Math.min(1, (4 - t) * 4, t * 2);
      let en = font(18, true).size(m)[0] + 50;
      panel([500 - en / 2, -44 + 104 * p, en, 38], [20, 14, 34], 235, ALTIN, 19);
      yaz(m, 500, -25 + 104 * p, [255, 236, 170], 18, undefined, true);
      this.duyuru = t > dt ? [m, t - dt] : null;
    }
    this.fps_deger += (1 / Math.max(0.001, dt) - this.fps_deger) * 0.05;
    if (this.fps) {
      yaz(`${bicim(this.fps_deger, ".0f")} FPS`, 962, 588, [150, 255, 180], 13, undefined, true);
    }
  }

  diyalog_ciz(dt) {
    let ad, rk;
    let m = this.satirlar[0];
    let once = Math.trunc(this.harf);
    if (this.harf === 0 && m) {
      Konus.de(m, Konus.boss(this.sonra === "secim" ? 45 : this.bolum - 1));
    }
    this.harf = Math.min(m.length, this.harf + 34 * dt);
    if (Math.trunc(this.harf) !== once && mod(Math.trunc(this.harf), 3) === 0 && !Konus.mesgul()) {
      efekt_sesi("harf", this.ses);
    }
    if (this.sonra === "secim") {
      this.kayra_ciz();
      ad = BOSLAR[45].ad; rk = BOSLAR[45].renk;
    } else {
      let b = eleman(BOSLAR, this.bolum - 1);
      this.savas_ciz(undefined, false);
      panel([0, 0, W, H], [6, 4, 16], 90, undefined, 0);
      isik(700, 260, 180, koyu(b.renk, 0.5));
      ciz_orta(boss_sprite(this.bolum - 1, 250, 0), 700, 270);
      ad = b.ad; rk = b.renk;
    }
    this.konusma_kutusu(ad, rk, Dil.kes(m, this.harf), 420, T_(m));
    yaz(Kol.aktif ? Kol.dugme_adi(0) + ": ilerle" : "Z / ENTER / TIK", 820, 554, BEYAZ, 14);
  }

  olay(e) {
    if (e.type === OLAY.QUIT) {
      this.cikis();
    }
    let d = this.durum;
    let tus = e.type === OLAY.KEYDOWN ? e.key : null;
    let fare = e.type === OLAY.MOUSEBUTTONDOWN ? e.button : null;
    if (this.atanan) {
      return this.tus_ata(tus, fare);
    }
    if (d === "oyun" && !e.kol && tus !== TUS.F11 && !(fare === 1 && this.PAUSE.collidepoint(e.pos))) {  // basılan tuşun eylemi
      let ey = Kumanda.bul(tus ?? (fare && this.kontrol === "wasd" ? 330 + fare : 0));
      tus = ey ? EYLEM[ey][1] : null;
    }
    let ileri = [TUS.z, TUS.RETURN, TUS.KP_ENTER].includes(tus) || fare === 1;
    if (tus === TUS.F11) {
      this.degistir("tam");
    } else if (d === "sahis") {
      this.s3.olay(e);
    } else if (d === "sahne3") {
      this.sahne3.olay(e, dolu(ileri) || tus === TUS.SPACE, tus);
    } else if (d === "diyalog") {
      if (dolu(ileri) || tus === TUS.SPACE) {
        this.ilerle();
      }
    } else if (d === "thor") {
      if (dolu(ileri)) {
        this.thor_ilerle();
      }
    } else if (d === "giris") {
      if ([TUS.SPACE, TUS.ESCAPE].includes(tus)) {
        this.durum = "oyun";
      } else if (dolu(ileri) && this.kare_t > 0.25) {
        this.giris_tik();
      }
    } else if (d === "oyun") {
      if (tus === TUS.SPACE) {
        this.zipla_iste = 0.12;
      } else if ([TUS.LSHIFT, TUS.RSHIFT].includes(tus)) {
        this.atil();
      } else if ([TUS.f, TUS.e].includes(tus)) {
        this.vurus_tusu(tus === TUS.f ? "F" : "E");
      } else if ([TUS.n1, TUS.n2, TUS.n3, TUS.n4].includes(tus)) {
        this.kullan(tus - TUS.n1);
      } else if ([TUS.ESCAPE, TUS.p].includes(tus) || fare === 1 && this.PAUSE.collidepoint(e.pos)) {
        this.durum = "duraklat";
      } else if (tus === TUS.r) {
        this.guc_kullan();
      } else if (this.kontrol === "wasd") {
        return;
      } else if (e.type === OLAY.MOUSEWHEEL && dolu(e.y)) {
        this.secili = mod(this.secili - (e.y > 0 ? 1 : -1), 5);
        efekt_sesi("tik", this.ses);
      } else if (fare === 2) {
        this.fare_hedefi();
        this.secileni_kullan();
      } else if (fare === 3) {
        this.hedef = sinirla((e.pos[0] - this.gor[2]) / this.gor[0], 20, this.dunya_en - 20);
      } else if (fare === 1) {
        for (let i = 0; i < 5; i++) {
          if (this.hud_kutu(i).collidepoint(e.pos)) {
            this.secili = i;
            efekt_sesi("tik", this.ses);
          }
        }
      }
    } else if (!["ulti", "yok"].includes(d)) {
      if (tus === TUS.ESCAPE) {
        this.geri();
      } else if (d === "secim" && [TUS.n1, TUS.n2].includes(tus)) {
        (tus === TUS.n1 ? this.yok_et.bind(this) : this.kayra_savas.bind(this))();
      } else if (fare === 1) {
        if (d === "yetenek" && dolu(this.surukle_basla(e.pos))) {
          return;
        }
        for (const [r, f] of dizi(this.dugmeler)) {
          if (r.collidepoint(e.pos)) {
            this.dugmeler = [];
            f();
            break;
          }
        }
      } else if (fare === 3 && d === "yetenek") {
        this.yuva_bosalt(e.pos);
      } else if (esit(e.type, OLAY.MOUSEBUTTONUP) && e.button === 1 && d === "yetenek") {
        this.surukle_birak(e.pos);
      }
    }
  }

  _ana_sahne(t) {
    let c = renk(KARAKTER[this.kostum][4]);
    isik(170, 340, 230, hdr(c, 0.6));
    Ciz.polygon(ekran, [20, 14, 34], [[30, 600], [78, 462], [130, 446], [240, 448], [282, 474], [320, 600]]);
    Ciz.polygon(ekran, [74, 58, 104], [[78, 462], [130, 446], [240, 448], [282, 474], [236, 462], [120, 458]]);
    for (let i = 0; i < 16; i++) {
      let a = t * 1.6 + i * TAU / 16;
      Ciz.circle(ekran, hdr(acik(c, 0.4), 1.5), [170 + Math.cos(a) * 100, 424 + Math.sin(a) * 22], 1.5 + mod(i, 3));
    }
    let g = kahraman_sprite(this.kostum, 290, mod(t, 6) > 5 ? 4 : 0);
    ekran.sprite(g, 170, 325 - 126 * Math.sin(t * 2.6) * 0.008, 1, 1 + Math.sin(t * 2.6) * 0.008);
    let k = mod(Math.trunc(t / 3.6), 15);  // tanrılar geçidi
    let p = mod(t, 3.6) / 3.6;
    isik(830, 330, 240, hdr(TANRI_RENK[k], 0.6));
    g = boss_sprite(30 + k, 300, 0).copy();
    g.alfa = Math.min(1, p * 5, (1 - p) * 5);
    ciz_orta(g, 830 + (1 - Math.min(1, p * 4)) * 40, 320 + Math.sin(t * 2) * 6);
  }

  // ---------- grafik seçme bölümü ----------
  grafik_sec(k) {
    this.grafik = k;
    this.grafik_uygula();
    this.sakla();
    efekt_sesi("kazan", this.ses * 0.4);
  }

  grafik_degis(ne) {
    this[ne] = !dolu(ozellik(this, ne));
    this.grafik_uygula();
    this.sakla();
    efekt_sesi("tik", this.ses);
  }

  boyut_sec(k) {
    if (dolu(this.tam)) {
      this.degistir("tam");
    }
    this.pencere_boy = k;
    M.pencere_boyu(...eleman(this.BOYLAR, k));
    this.sakla();
    efekt_sesi("tik", this.ses);
  }

  grafik_ciz() {
    let a, ad, b, i, k, ne, v, y;
    this.baslik_yaz("GRAFİK", 34, 34);
    let bilgi = ["Zayıf bilgisayarlar: en hızlı", "Dengeli görüntü ve hız", "Önerilen: bütün efektler açık", "En keskin: güçlü ekran kartı ister"];
    let fare = fare_yeri();
    for ([k, [ad, a]] of sirali(KALITE)) {
      let r = new Rect(30 + k * 238, 74, 226, 150);
      let secili = this.grafik === k, ust = r.collidepoint(fare);
      let c = [[90, 130, 160], [70, 150, 120], [170, 110, 40], [170, 50, 110]][k];
      panel(r, koyu(c, secili ? 0.45 : 0.72), 225, secili ? ALTIN : ust ? BEYAZ : acik(c, 0.1), 14, secili ? 4 : 2);
      yaz(tr_buyuk(ad), r.centerx, r.y + 28, secili ? ALTIN : BEYAZ, 24, undefined, true);
      yaz(bilgi[k], r.centerx, r.y + 56, [225, 225, 240], 13, undefined, undefined, 212);
      for ([i, [ne, v]] of sirali([["Çözünürlük", (a.olcek - 0.5) / 0.75], ["Detay", a.detay / 2 * 0.9 + 0.1], ["Efekt", a.parca / 1.3]])) {
        y = r.y + 82 + i * 17;
        yaz(ne, r.x + 14, y - 9, GRI, 12, false);
        Ciz.rect(ekran, [16, 12, 26], [r.x + 92, y - 4, 118, 8], undefined, 4);
        Ciz.rect(ekran, acik(c, 0.25), [r.x + 92, y - 4, 118 * Math.min(1, v), 8], undefined, 4);
      }
      yaz(secili ? "SEÇİLİ" : "Seç", r.centerx, r.bottom - 14, secili ? [150, 255, 170] : GRI, 13, undefined, true);
      this.dugmeler.push([r, ((k) => () => this.grafik_sec(k))(k)]);
    }
    panel([30, 238, 462, 290], undefined, 225, [130, 110, 200]);
    yaz("EFEKTLER", 261, 260, ALTIN, 17, undefined, true);
    for ([i, [ad, ne]] of sirali([["Parıltı (bloom)", "parilti"], ["Güneş ve ay ışınları", "huzme"], ["Su ve buz yansıması", "yansitma"], ["Isı ve patlama bükülmesi", "bukulme"], ["FPS göster", "fps"]])) {
      y = 282 + i * 48; v = ozellik(this, ne);
      yaz(ad, 50, y + 8, BEYAZ, 18, false);
      this.buton(v ? "Açık" : "Kapalı", 330, y, 144, 38, ((ne) => () => this.grafik_degis(ne))(ne), v ? [30, 120, 75] : [110, 45, 60], 16);
    }
    panel([508, 238, 462, 290], undefined, 225, [130, 110, 200]);
    yaz("PENCERE", 739, 260, ALTIN, 17, undefined, true);
    let masa = [ekranBoyu()][0];
    for ([i, [a, b]] of sirali(this.BOYLAR)) {
      let sig = a <= masa[0] && b <= masa[1] - 60;
      this.buton(`${a} × ${b}` + (sig ? "" : "  (sığmaz)"), 528 + mod(i, 2) * 216, 282 + Math.floor(i / 2) * 48, 206, 40, ((i) => () => this.boyut_sec(i))(i), this.pencere_boy === i && !this.tam ? [170, 110, 40] : [82, 56, 170], 16, sig);
    }
    this.buton("Tam ekran", 744, 378, 206, 40, (() => this.degistir("tam")), this.tam ? [170, 110, 40] : [82, 56, 170], 16);
    yaz(`Ekran kartın: ${M.kart}`, 739, 450, [220, 220, 240], 14, undefined, undefined, 430);
    yaz(`Şu an: ${M.vp[2]} × ${M.vp[3]}  ·  ${bicim(this.fps_deger, ".0f")} FPS`, 739, 474, [150, 255, 180], 15, undefined, true);
    yaz("Oyun kasarsa çözünürlük kendiliğinden düşer.", 739, 500, GRI, 13);
    this.buton("Geri", 410, 545, 180, 40, this.geri.bind(this));
  }
}
sinif_verisi(Menuler, {
  kombo_sayfa: 0,
  tus_sayfa: 0,
  ses_durum: "menu",
  kombo_bak: 0,
  kombo_t: 0,
  SAVAS_DURUMLARI: ["sahis", "sahne3", "oyun", "giris", "ulti", "thor", "diyalog", "duraklat"],
  son_durum: "",
  ayar_oncesi: "menu",
  uyari: null,
  thor_tur: false,
  kutular: [],
  BOYLAR: [[1000, 600], [1250, 750], [1500, 900], [1800, 1080], [2200, 1320]],
});
