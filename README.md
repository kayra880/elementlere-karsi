# Elementlere Karşı

**Direct by Kayra Özyer**

Tarayıcıda oynanan 3D boss savaşı oyunu. Kurulum yok, dış kütüphane yok: JavaScript ve WebGL2 ile yazıldı.

![Oyundan bir savaş](resimler/savas.png)

## Oynamak için

- **İnternetten:** https://kayra880.github.io/elementlere-karsi/
- **Bilgisayarda:** [Releases](https://github.com/kayra880/elementlere-karsi/releases/latest) sayfasından ZIP dosyasını indir, klasöre çıkar, `index.html` dosyasına çift tıkla.

Güncel Chrome, Edge ya da Firefox ve WebGL2 destekleyen bir ekran kartı gerekir. Orta düzey bir bilgisayar yeter; zayıf bilgisayarda Grafik ekranından Düşük seçilebilir. Klavye ve fare ya da oyun kolu ile oynanır.

## Neler var

- 3D karakterler, bosslar ve arenalar; ışık, gölge, yansıma
- 6 element, 30 bölüm, 15 tanrı ve son savaş; 46 düşmanın her birinin kendi sözleri
- Kahramanlar ve bosslar Türkçe konuşur, her birinin sesi farklı
- 23 karakter, onlarca yetenek ve ulti
- 8 özel hareket, 24 kombo (oyunda: Kontroller > Kombolar)
- Kutulardan can, güç, hız ya da bomba çıkar
- Oyun kolu desteği ve değiştirilebilir tuşlar
- Düşük, Orta, Yüksek ve Ultra grafik seçenekleri

## Kontroller

Hepsi oyunda **Kontroller > Tuş atama ve oyun kolu** ekranından değiştirilebilir.

| Ne yapar | Klavye ve fare | Oyun kolu (Xbox düzeni) |
| --- | --- | --- |
| yürü | A / D ya da ok tuşları | sol çubuk |
| zıpla; havada ve duvarda ters takla | Boşluk ya da W | A |
| platformdan in | S | sol çubuk aşağı |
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

## Konuşma sesi

Konuşmayı bilgisayarda yüklü Türkçe ses okur. Türkçe ses yoksa oyun kendi ürettiği daha mekanik sesi kullanır. Windows'ta Türkçe ses, Ayarlar > Saat ve dil > Konuşma bölümünden eklenebilir. Sesin düzeyi oyunun Ayarlar ekranındadır.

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
| `js/kumanda.js` | tuş atama ve oyun kolu |
| `js/konus.js` | karakter sesleri |
| `js/cekirdek.js` | küçük yardımcılar |
| `js/basla.js` | açılış ve oyun döngüsü |