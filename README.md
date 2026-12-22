# Mahalle Maçı ’95

90’ların İstanbul mahallesinde geçen 3 boyutlu sokak futbolu oyunu. Kurulum gerekmez, oyun internetsiz de çalışır. Ahenk spikeri ilk kullanımda internet ister.

## GitHub Pages’te yayınlama
1. Bu klasördeki her şeyi deponun ana dizinine yükle.
2. **Settings → Pages → Branch: main / (root)** seçip kaydet.

## Kontroller
| İşlem | Klavye | Dokunmatik |
|---|---|---|
| Koş | WASD / ok tuşları | Sol alttaki kumanda ya da sahaya dokunma |
| Depar | Sol Shift | Çift dokunma |
| Şut (baktığın yöne; basılı tut: sert şut; havadaki topa: kafa) | Boşluk | Şut düğmesi |
| Çalım (top sendeyken) / kayarak top kapma | C | Çalım / Kay düğmesi |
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

## Mahalle spikeri
Spiker, [Ahenk Cep Türkçe TTS](https://github.com/ozguradmin/ahenk-turkish-tts) ile kullanıcının cihazında konuşur; metin dışarı gönderilmez. İlk kullanımda model Hugging Face'ten, çalıştırıcı jsDelivr'den iner (yaklaşık 21 MB). Üretilen cümleler tarayıcıda saklanır. Açılamazsa cihazın Türkçe sesi konuşur. Cümleler `js/8-spiker.js` içindeki `SPK` listesindedir.

Ses yapaydır, gerçek bir kişiye ait değildir. Atıf: Ahenk (https://github.com/ozguradmin/ahenk-turkish-tts), CC BY 4.0. Veri: *Alania Turkish Synthetic Speech by PatientDesk AI* ve *Alania Turkish Domain Text by PatientDesk AI* (CC BY 4.0). Motor kodu Apache-2.0: `ahenk-kaynak/LICENSE`, `ahenk-kaynak/NOTICE`.

## Dosyalar
- `js/1-sahne.js` sahne, ışık, saha
- `js/2-insanlar.js` karakter çizimi ve hareketi
- `js/3-mahalle.js` dükkânlar ve sokak
- `js/4-manzara.js` deniz, Kız Kulesi, yeni evler
- `js/5-ses.js` sesler ve konuşmalar
- `js/6-oyuncular.js` kadro (`KADRO`), özellikler, takım seçimi
- `js/7-olaylar.js` kenara gelen çocuklar, anneler, izin (`SURE`: maç süresi)
- `js/8-spiker.js` spiker, `js/ahenk-isci.js` paketlenmiş Ahenk motoru (kaynağı `ahenk-kaynak/`)
- `js/9-kurallar.js` mahalle kuralları, penaltı, olaylar, yeni hareketler, hayvanlar
- `js/10-oyun.js` maç akışı ve kontroller
