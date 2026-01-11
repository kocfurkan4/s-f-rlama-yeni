# 📱 Sıfırlama Asistanı - APK Paketi

MPT-76 ve diğer piyade tüfekleri için profesyonel nişangâh sıfırlama uygulaması

---

## 🎯 3 Farklı Kurulum Yöntemi

### Yöntem 1: PWA Olarak Kullan (EN KOLAY) ⭐⭐⭐⭐⭐
**Süre:** 2 dakika | **Zorluk:** Çok Kolay

1. `index.html` dosyasını telefonda Chrome/Safari ile aç
2. Tarayıcı menüsünden "Ana ekrana ekle"
3. Tamam! Native uygulama gibi çalışır

📖 **Detaylı talimatlar:** `README.md`

---

### Yöntem 2: Online APK Oluştur (KOLAY) ⭐⭐⭐⭐☆
**Süre:** 10-15 dakika | **Zorluk:** Kolay | **Gereksinim:** Web hosting

#### Adımlar:
1. Dosyaları GitHub Pages'e yükle
2. https://www.pwabuilder.com adresine git
3. URL'inizi girin ve APK oluşturun
4. İndirip telefonunuza yükleyin

📖 **Detaylı talimatlar:** `APK-OLUSTURMA-KILAVUZU.md`

---

### Yöntem 3: Lokal APK Oluştur (GELİŞMİŞ) ⭐⭐⭐☆☆
**Süre:** 30-60 dakika | **Zorluk:** Orta | **Gereksinim:** Node.js + Android Studio

#### Hızlı Başlangıç:

**Linux/Mac:**
```bash
chmod +x build-apk.sh
./build-apk.sh
```

**Windows:**
```cmd
build-apk.bat
```

Script otomatik olarak:
✅ Bağımlılıkları yükler
✅ Capacitor'ı yapılandırır
✅ Android projesini oluşturur
✅ APK'yı derler

📖 **Detaylı talimatlar:** `CAPACITOR-APK-KILAVUZU.md`

---

## 📦 Paket İçeriği

```
📁 sifirlama-apk-paketi/
├── 📄 index.html              # Ana uygulama (zeroing-app.html)
├── 📄 manifest.json           # PWA yapılandırması
├── 📄 sw.js                   # Service Worker
├── 📄 capacitor.config.json   # Capacitor ayarları
├── 📄 package.json            # NPM bağımlılıkları
├── 🔧 build-apk.sh           # Linux/Mac APK oluşturma
├── 🔧 build-apk.bat          # Windows APK oluşturma
├── 📖 README.md              # PWA kurulum talimatları
├── 📖 MAIN-README.md         # Bu dosya
├── 📖 APK-OLUSTURMA-KILAVUZU.md      # Online APK
└── 📖 CAPACITOR-APK-KILAVUZU.md      # Lokal APK
```

---

## 🚀 Hızlı Kararlar

**Sadece test etmek istiyorum:**
→ Yöntem 1 (PWA) kullanın

**Birkaç kişiyle paylaşacağım:**
→ Yöntem 2 (PWABuilder) kullanın

**Tam kontrol istiyorum / Play Store'a yükleyeceğim:**
→ Yöntem 3 (Capacitor) kullanın

---

## 💡 Öneriler

### Kişisel Kullanım için:
```
PWA kullanın - en hızlı ve kolay
```

### Ekip içinde paylaşmak için:
```
PWABuilder ile APK oluşturun
```

### Profesyonel dağıtım için:
```
Capacitor + Release APK + Play Store
```

---

## ⚙️ Sistem Gereksinimleri

### Yöntem 1 (PWA):
- ✅ Android 5.0+ veya iOS 11.3+
- ✅ Chrome/Safari tarayıcı

### Yöntem 2 (PWABuilder):
- ✅ Web hosting (GitHub Pages önerilen)
- ✅ Modern web tarayıcısı

### Yöntem 3 (Capacitor):
- ✅ Node.js 16+
- ✅ Android Studio
- ✅ JDK 11+
- ✅ 10GB+ boş disk alanı

---

## 🎯 Desteklenen Silahlar

✅ **MPT-76** Millî Piyade Tüfeği (Özel optimizasyon)
✅ **Kalaşnikof** / Dragunov / PKM
✅ **G3** Piyade Tüfeği
✅ **M-16** Piyade Tüfeği
✅ **MG-3** Makinalı Tüfek

---

## ✨ Özellikler

### 📱 Platform Desteği
- ✅ Android 5.0+ (API 21+)
- ✅ iOS 11.3+ (Safari)
- ✅ Çevrimdışı çalışma
- ✅ Tam ekran mod

### 🎯 Sıfırlama Özellikleri
- ✅ Otomatik vuruş analizi
- ✅ Çıt değer hesaplama
- ✅ Mesafe bazlı düzeltme
- ✅ Rüzgar düzeltme tablosu
- ✅ Adım adım talimatlar

### 📸 Görüntü İşleme
- ✅ Kamera entegrasyonu
- ✅ Galeri desteği
- ✅ Hedef fotoğraf analizi
- ✅ Orta vuruş noktası hesaplama

---

## 🔒 Güvenlik & Gizlilik

- ✅ Tüm işlemler cihazda yapılır
- ✅ Fotoğraflar sunucuya gönderilmez
- ✅ İnternet gerektirmez (kurulum sonrası)
- ✅ Veri toplama YOK
- ✅ Açık kaynak

---

## 📞 Destek & Sorun Giderme

### Sık Karşılaşılan Sorunlar:

**"APK yüklenmiyor"**
→ Ayarlar → Güvenlik → Bilinmeyen kaynaklara izin ver

**"App won't install"**
→ Eski APK varsa önce sil, sonra yeni APK'yı yükle

**"Gradle build failed"**
→ `build-apk.sh/bat` script'ini yeniden çalıştır

**"Android SDK not found"**
→ Android Studio'yu aç, SDK'yı indir ve yapılandır

---

## 🔄 Güncelleme

### PWA (Yöntem 1):
- Otomatik güncellenir (Service Worker)
- Uygulamayı kapatıp açmanız yeterli

### APK (Yöntem 2-3):
- Yeni APK oluşturup yükleyin
- Eski sürüm üzerine kurulur (aynı package ID)

---

## 📊 Performans

| Özellik | Değer |
|---------|-------|
| APK Boyutu | ~5-10 MB |
| İlk Yükleme | <3 saniye |
| Analiz Süresi | <2 saniye |
| RAM Kullanımı | ~50-100 MB |
| Pil Tüketimi | Minimal |

---

## 🇹🇷 Türkiye'de Geliştirildi

Bu uygulama MPT-76 Millî Piyade Tüfeği resmi dökümanına göre hazırlanmıştır.

---

## 📄 Lisans

MIT License - Özgürce kullanabilir, değiştirebilir ve dağıtabilirsiniz.

---

## ⭐ Başlangıç Yapın!

1. Bir yöntem seçin (yukarıdan)
2. İlgili README'yi okuyun
3. Adımları takip edin
4. Uygulamayı kullanın!

**İyi atışlar! 🎯**
