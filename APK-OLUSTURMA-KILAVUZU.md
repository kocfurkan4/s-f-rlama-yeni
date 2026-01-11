# APK Oluşturma Kılavuzu - PWABuilder Yöntemi

## 🚀 En Kolay Yöntem: PWABuilder.com

### Adım 1: Dosyaları Web'e Yükleyin
Uygulamanızı bir web sunucusuna yüklemeniz gerekiyor:
- **GitHub Pages** (Ücretsiz, Kolay)
- **Netlify** (Ücretsiz, Hızlı)
- **Vercel** (Ücretsiz, Profesyonel)

### GitHub Pages ile Yükleme (ÖNERİLEN):

1. **GitHub.com**'a gidin ve ücretsiz hesap açın
2. Yeni repository oluşturun: `sifirlama-asistani`
3. Repository'ye şu dosyaları yükleyin:
   - `index.html` (zeroing-app.html'i yeniden adlandırın)
   - `manifest.json`
   - `sw.js`
   - `README.md`

4. Settings → Pages → Source: "main branch" seçin
5. Siteniz yayınlanacak: `https://kullanici-adi.github.io/sifirlama-asistani`

### Adım 2: PWABuilder ile APK Oluşturma

1. **https://www.pwabuilder.com** adresine gidin

2. Sitenizin URL'sini girin:
   ```
   https://kullanici-adi.github.io/sifirlama-asistani
   ```

3. **"Start"** butonuna tıklayın

4. PWA skorunuzu göreceksiniz (manifest ve service worker kontrol edilir)

5. **"Package For Stores"** sekmesine gidin

6. **Android** seçeneğini bulun

7. **"Store Package"** butonuna tıklayın

8. Ayarları yapın:
   ```
   - Package ID: com.sifirlama.asistani
   - App Name: Sıfırlama Asistanı
   - Launcher Name: Sıfırlama
   - Version: 1.0.0
   - Version Code: 1
   ```

9. **"Generate"** butonuna tıklayın

10. APK dosyası indirilecek!

---

## 📱 APK'yı Telefonunuza Yükleme

### Android Cihazda:
1. İndirilen `.apk` dosyasını telefona gönderin
2. Dosya yöneticisinden APK'ya dokunun
3. "Bilinmeyen Kaynaklardan Yükleme"ye izin verin
4. Yükle butonuna basın
5. Uygulama kuruldu! ✅

---

## 🔒 Güvenlik Notu

APK imzalanmamış (unsigned) olacaktır. Play Store'a yüklemek için:
1. Google Play Console hesabı gerekir ($25 tek seferlik)
2. APK'yı imzalamanız gerekir
3. Privacy Policy ve açıklamalar eklemelisiniz

Kişisel kullanım için imzasız APK yeterlidir.

---

## ⚡ Hızlı Test için Alternatif

Web hosting yapmadan test etmek için:
1. **ngrok** veya **localtunnel** kullanın
2. Bilgisayarınızda yerel sunucu çalıştırın
3. Geçici public URL alın
4. PWABuilder'a bu URL'i girin

```bash
# Python ile hızlı sunucu
python -m http.server 8000

# Sonra ngrok ile
ngrok http 8000
```

---

## 📊 PWA Gereksinimlerini Kontrol Etme

PWABuilder'ın APK oluşturabilmesi için:
✅ HTTPS bağlantısı (GitHub Pages otomatik sağlar)
✅ manifest.json dosyası (hazır)
✅ Service Worker (hazır)
✅ 512x512 icon (manifest'te var)
✅ start_url tanımlı (hazır)

Tüm gereksinimler karşılandı! ✅

---

## 🎯 Özet

1. GitHub'a dosyaları yükle
2. GitHub Pages'i aktifleştir
3. PWABuilder.com'a git
4. URL'i gir ve APK oluştur
5. APK'yı indir ve telefonuna kur

**Süre:** 10-15 dakika
**Maliyet:** Ücretsiz
**Zorluk:** Kolay ⭐⭐☆☆☆
