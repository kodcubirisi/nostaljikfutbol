# Mahalle Maçı ’95

90’ların İstanbul mahallesinde geçen 3 boyutlu sokak futbolu oyunu. Kurulum gerekmez, internetsiz de çalışır.

## GitHub Pages’te yayınlama
1. Bu klasördeki her şeyi deponun ana dizinine yükle.
2. **Settings → Pages → Branch: main / (root)** seçip kaydet.

## Kontroller
| İşlem | Klavye | Dokunmatik |
|---|---|---|
| Koş | WASD / ok tuşları | Sol alttaki kumanda ya da sahaya dokunma |
| Depar | Sol Shift | Çift dokunma |
| Şut | Boşluk | Şut düğmesi |
| Pas (top arkadaşındaysa iste) | X | Pas düğmesi |

👥 düğmesi oyuncu özelliklerini gösterir, ⚙️ menüsünden grafik kalitesi değişir.

## Özellikler nasıl değişir?
| Olay | Etki |
|---|---|
| Gol | Şut +3, Çalım +1; pası veren Pas +2; gol yiyen Kaleci −2, takım arkadaşları Savunma −1 (her seferinde değil) |
| Kurtarış | Kaleci +2, şutu atan Şut −1 |
| Dışarı giden şut | Şut −1 |
| İsabetli / kaptırılan pas | Pas +1 / −1 (her seferinde değil) |
| Top kapma / kaybetme | Savunma +1 / Çalım −1 (her seferinde değil) |
| Çok koşma / nefesin kesilmesi | Hız +1 / −1 |

Bir maçta bir özellik en çok 12 puan değişir. Değerler tarayıcıda saklanır; ⚙️ menüsündeki “Oyuncu gelişimini sıfırla” başa döndürür.

## Dosyalar
- `js/1-sahne.js` sahne, ışık, saha
- `js/2-insanlar.js` karakter çizimi ve hareketi
- `js/3-mahalle.js` dükkânlar ve sokak
- `js/4-manzara.js` deniz, Kız Kulesi, yeni evler
- `js/5-ses.js` sesler ve konuşmalar
- `js/6-oyuncular.js` kadro (`KADRO`), özellikler, takım seçimi
- `js/7-olaylar.js` kenara gelen çocuklar, anneler, izin (`SURE`: maç süresi)
- `js/8-oyun.js` maç kuralları ve kontroller
