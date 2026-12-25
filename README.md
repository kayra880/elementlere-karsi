# Elementlere Karşı

**Direct by Kayra Özyer**

Tarayıcıda oynanan 3D boss savaşı oyunu. İster yandan, ister kendi gözlerinden oyna. Kurulum yok, dış kütüphane yok: JavaScript ve WebGL2 ile yazıldı.

![1. şahıs modunda bir savaş](resimler/sahis.png)

## Oyna

- **Hemen tarayıcıda:** https://kayra880.github.io/elementlere-karsi/
- **Bilgisayarına indir:**
  1. [Releases](https://github.com/kayra880/elementlere-karsi/releases/latest) sayfasında **Assets** altındaki `elementlere-karsi.zip` dosyasını indir. ("Source code" yazanlar oyunun kaynak kodudur, onları indirme.)
  2. ZIP dosyasına sağ tıkla, **Tümünü ayıkla** de.
  3. Klasördeki **OYUNU BASLAT.html** dosyasına çift tıkla. İnternet gerekmez.

Güncel Chrome, Edge ya da Firefox ve WebGL2 destekleyen bir ekran kartı gerekir. Orta düzey bir bilgisayar yeter; yavaş çalışırsa Grafik ekranından Düşük seçilebilir.

## Neler var

- **İki bakış açısı:** 3. şahısta platformlar, kombolar ve taklalar; 1. şahısta serbest dolaşılan 3D arenalar, kendi ellerin ve rün büyüleri. Bakış açısı ve zorluk hikâyenin başında seçilir, hikâye bitene kadar değişmez.
- **Katı zeminler (3. şahıs):** havadaki zeminlerin içinden kimse geçemez; yanından zıplayıp üstüne çıkarsın. İri bir boss altından geçerken zemini yukarı iter, üstündeysen seni de kaldırır.
- **Rün büyüleri (1. şahıs):** sağ tıkı basılı tut, fareyle okları çiz, bırak. Hatasız çizersen büyü daha güçlü çıkar.
- **16 arena:** Volkan, Ada, Kanyon, Orman, Buzul, Fırtına Tepesi, Müze, Kütüphane, Opera Sahnesi, Eski Gar, Şato Salonu, Dökümhane, Büyük Sera, Gece Limanı, Uzay İstasyonu, Gece Pazarı
- 6 element, 30 bölüm, 15 tanrı ve son savaş
- 1\. şahısta 15. bölümde yolunu kaybetmiş yaşlı bir kadın. Ona yardım edip etmemek sana kalmış, ama seçimin hikâyenin sonunu değiştirir.
- 24 karakter, onlarca yetenek ve ulti, 24 kombo
- Ara sahneler ve gerçek kayıtlardan yapılmış karakter sesleri
- 20 dil (Ayarlar > Dil). Bütün diyaloglar, ara sahneler ve menüler çevrildi; yetenek açıklaması ve karakter unvanı gibi bazı metinler Türkçe dışındaki dillerde İngilizce görünür.
- İki bakış açısında da tam oyun kolu desteği: nişan yardımı, titreşim, ayarlanabilir bakış hızı ve değiştirilebilir düğmeler
- Düşük, Orta, Yüksek ve Ultra grafik seçenekleri

![3. şahıs modunda bir savaş](resimler/savas.png)
## Kontroller

Hepsi oyunda **Kontroller > Tuş atama ve oyun kolu** ekranından değiştirilebilir.

### 3. şahıs

| Ne yapar | Klavye ve fare | Oyun kolu (Xbox düzeni) |
| --- | --- | --- |
| yürü | A / D ya da ok tuşları | sol çubuk |
| zıpla; havada ve duvarda ters takla | Boşluk ya da W | A |
| havadayken hızlı düş | S | sol çubuk aşağı |
| eğil; koşarken kay | Ctrl ya da C | LT |
| sıyrıl; eğilirken yuvarlan | Shift | B |
| yumruk / tekme, sırayla basınca kombo | F / E | X / Y |
| nişan al | fare | sağ çubuk (boş bırakınca en yakın düşman) |
| ateş et | sol tık | RT |
| 1., 2., 3. yetenek | 1 2 3 | yön tuşları: sol, yukarı, sağ |
| ulti | 4 | RB |
| karakterin gücü | R ya da sağ tık | LB |
| duraklat | ESC ya da P | Start |
| tam ekran | F11 | |

### 1. şahıs

| Ne yapar | Klavye ve fare | Oyun kolu (Xbox düzeni) |
| --- | --- | --- |
| yürü | W A S D | sol çubuk |
| bak | fare | sağ çubuk |
| zıpla; havada bir daha | Boşluk | A |
| eğil; koşarken kay | Ctrl ya da C | LT |
| sıyrıl | Shift | B |
| ateş et | sol tık | RT |
| rün çiz (basılı tut) | sağ tık + fare | LB + sağ çubuk ya da yön tuşları |
| bossa dön | Q | sağ çubuğa bas (R3) |
| yumruk; tam zamanında basınca mermiyi karşıla | F | X |
| tekme | E | Y |
| karakterin gücü | R | RB |
| duraklat | ESC ya da P | Start |

## Sesler

Karakterlerin sesleri beş gerçek ses kaydından yapıldı; her karakter bunları kendi tonunda kullanır. Oyunda yapay zekâ ya da bilgisayar sesi yok. Diyaloglar yalnız Türkçede uzun uzun seslendirilir; öbür dillerde kısa bir sesle birlikte yazı olarak görünür.

İlerleme tarayıcıda saklanır. Ayarlar ekranından dosyaya indirip başka bir bilgisayarda yükleyebilirsin.

## Dosyalar

| Dosya | İçinde ne var |
| --- | --- |
| `js/oyun.js` | oyunun kendisi: karakterler, bosslar, kombolar, menüler |
| `js/motor.js` | WebGL2 grafik motoru |
| `js/orgu.js` | 3D model üretici |
| `js/uc_boyut.js` | 3D sahne: iskelet, kamera, gölge, arenalar |
| `js/golge.js` | ekran kartı programları (GLSL) |
| `js/ses_giris.js` | ses, müzik, klavye, fare, kayıt |
| `js/arenalar.js` | on yeni arena ve eşyaları |
| `js/sahis.js` | 1. şahıs savaşı, rün büyüleri, hikâye akışı |
| `js/sahis3d.js` | 1. şahıs grafikleri: ışık, eller, efektler |
| `js/sahis_sahne.js` | ara sahneler ve cadı hikâyesi |
| `js/dil.js` | 20 dil |
| `js/kayit_ses.js` | ses kayıtları |
| `js/kumanda.js` | tuş atama ve oyun kolu |
| `js/konus.js` | karakter sesleri |
| `js/cekirdek.js` | küçük yardımcılar |
| `js/basla.js` | açılış ve oyun döngüsü |
