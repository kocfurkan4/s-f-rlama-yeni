# APK Oluşturma - Capacitor Yöntemi (Lokal)

## 🛠️ Gelişmiş Yöntem: Capacitor ile Lokal APK

Bu yöntemle bilgisayarınızda APK oluşturabilirsiniz (web hosting gerektirmez).

---

## 📋 Gereksinimler

### 1. Node.js Kurulumu
- **İndir:** https://nodejs.org/
- LTS sürümünü indirin ve kurun
- Kontrol: Terminal/CMD'de `node --version`

### 2. Android Studio Kurulumu
- **İndir:** https://developer.android.com/studio
- Android Studio'yu kurun
- SDK Manager'dan Android SDK Platform 33 kurun
- Android SDK Build-Tools 33.0.0 kurun

### 3. Java JDK 11
- **İndir:** https://www.oracle.com/java/technologies/downloads/
- JDK 11 veya üzeri kurun

---

## 🚀 Adım Adım Kurulum

### Adım 1: Proje Klasörü Oluştur

Yeni bir klasör oluşturun ve içine girip şu dosyaları koyun:
```
sifirlama-app/
├── zeroing-app.html (index.html olarak yeniden adlandır)
├── manifest.json
├── sw.js
└── README.md
```

### Adım 2: Terminal/CMD Aç

Klasöre git:
```bash
cd sifirlama-app
```

### Adım 3: NPM Paketlerini Yükle

```bash
# Capacitor CLI kur
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
```

### Adım 4: Capacitor Başlat

```bash
npx cap init "Sıfırlama Asistanı" com.sifirlama.asistani --web-dir=.
```

### Adım 5: Android Platformu Ekle

```bash
npx cap add android
```

### Adım 6: Android Studio'da Aç

```bash
npx cap open android
```

### Adım 7: APK Oluştur

Android Studio'da:
1. **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. İşlem bitince "locate" linkine tıklayın
3. APK dosyası: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 🎯 Hızlı Komutlar (Özet)

```bash
# 1. Proje oluştur
mkdir sifirlama-app
cd sifirlama-app

# 2. Dosyaları kopyala (index.html, manifest.json, sw.js)

# 3. Capacitor kur
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android

# 4. Başlat
npx cap init "Sıfırlama Asistanı" com.sifirlama.asistani --web-dir=.

# 5. Android ekle
npx cap add android

# 6. Sync
npx cap sync

# 7. Android Studio'da aç ve APK oluştur
npx cap open android
```

---

## 📱 APK İmzalama (Release için)

Debug APK test için yeterli. Release için:

### 1. Keystore Oluştur
```bash
keytool -genkey -v -keystore my-release-key.keystore -alias sifirlama -keyalg RSA -keysize 2048 -validity 10000
```

### 2. build.gradle Düzenle
`android/app/build.gradle` dosyasına ekle:
```gradle
android {
    signingConfigs {
        release {
            storeFile file('my-release-key.keystore')
            storePassword 'sifreniz'
            keyAlias 'sifirlama'
            keyPassword 'sifreniz'
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

### 3. Release APK Oluştur
Android Studio'da:
- **Build** → **Generate Signed Bundle / APK**
- APK seçin
- Keystore'u seç ve şifreleri gir
- Release seçin
- Finish

---

## 🔧 Sorun Giderme

### "SDK location not found" Hatası
1. Android Studio → Preferences → Appearance & Behavior → System Settings → Android SDK
2. SDK Location'ı kopyala
3. Proje klasöründe `android/local.properties` oluştur:
```
sdk.dir=/Users/kullanici/Library/Android/sdk
```

### "Gradle sync failed" Hatası
```bash
cd android
./gradlew clean
cd ..
npx cap sync
```

### APK bulunamıyor
```bash
cd android
./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 💡 İpuçları

1. **İlk kez APK oluşturuyorsanız:** PWABuilder yöntemi daha kolay
2. **Özelleştirme yapmak istiyorsanız:** Capacitor kullanın
3. **Play Store'a yükleyecekseniz:** Release APK oluşturun
4. **Test için:** Debug APK yeterli

---

## 📊 Karşılaştırma

| Özellik | PWABuilder | Capacitor |
|---------|-----------|-----------|
| Zorluk | ⭐⭐☆☆☆ | ⭐⭐⭐⭐☆ |
| Süre | 10 dk | 30-60 dk |
| Gereksinim | Web hosting | Node.js, Android Studio |
| Özelleştirme | Sınırlı | Tam kontrol |
| Boyut | ~5 MB | ~10 MB |

---

## ✅ Önerilen Yöntem

**Başlangıç için:** PWABuilder
**Gelişmiş kullanım için:** Capacitor

Her iki yöntem de tam işlevsel APK oluşturur!
