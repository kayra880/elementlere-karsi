# Elementlere Karşı

**Direct by Kayra Özyer**

Tarayıcıda oynanan 2D boss savaşı oyunu. Kurulum yok, dış kütüphane yok: JavaScript ve WebGL2 ile yazıldı.

![Oyundan bir savaş](resimler/savas.png)

## Oynamak için

- **İnternetten:** https://kayra880.github.io/elementlere-karsi/
- **Bilgisayarda:** yeşil **Code** düğmesinden **Download ZIP** ile indir, klasöre çıkar, `index.html` dosyasına çift tıkla.

Güncel Chrome, Edge ya da Firefox ve WebGL2 destekleyen bir ekran kartı gerekir. Klavye ve fare ile oynanır.

## Neler var

- 6 element, 30 bölüm, 15 tanrı ve son savaş; 46 düşmanın her birinin kendi sözleri
- 23 karakter, onlarca yetenek ve ulti
- 8 özel hareket, 24 kombo (oyunda: Kontroller > Kombolar)
- Kutulardan can, güç, hız ya da bomba çıkar
- Düşük, Orta, Yüksek ve Ultra grafik seçenekleri

## Kontroller

| Tuş | Ne yapar |
| --- | --- |
| A / D | yürü |
| Boşluk | zıpla; havada ve duvarda ters takla |
| Ctrl (ya da C) | eğil; koşarken kay |
| Shift | sıyrıl; eğilirken yuvarlan |
| F / E | yumruk / tekme, sırayla basınca kombo |
| Fare + sol tık | nişan al, ateş et |
| 1 2 3 4 | yetenekler (4 = ulti) |
| R / sağ tık | karakterin gücü |
| ESC / F11 | duraklat / tam ekran |

İlerleme tarayıcıda saklanır. Ayarlar ekranından dosyaya indirip başka bir bilgisayarda yükleyebilirsin.

## Dosyalar

| Dosya | İçinde ne var |
| --- | --- |
| `js/oyun.js` | oyunun kendisi: karakterler, bosslar, kombolar, menüler |
| `js/motor.js` | WebGL2 grafik motoru |
| `js/golge.js` | ekran kartı programları (GLSL) |
| `js/ses_giris.js` | ses, müzik, klavye, fare, kayıt |
| `js/cekirdek.js` | küçük yardımcılar |
| `js/basla.js` | açılış ve oyun döngüsü |