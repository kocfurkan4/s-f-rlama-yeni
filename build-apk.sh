#!/bin/bash

echo "================================================"
echo "   SIFIRLAMA ASİSTANI - APK OLUŞTURMA"
echo "================================================"
echo ""

# Renk kodları
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Node.js kontrolü
echo -e "${YELLOW}[1/8]${NC} Node.js kontrol ediliyor..."
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js bulunamadı!${NC}"
    echo "Lütfen Node.js kurun: https://nodejs.org/"
    exit 1
fi
echo -e "${GREEN}✓ Node.js bulundu: $(node --version)${NC}"
echo ""

# NPM paketlerini yükle
echo -e "${YELLOW}[2/8]${NC} NPM paketleri yükleniyor..."
npm install
echo -e "${GREEN}✓ Paketler yüklendi${NC}"
echo ""

# Capacitor başlat
echo -e "${YELLOW}[3/8]${NC} Capacitor yapılandırılıyor..."
npx cap init "Sıfırlama Asistanı" com.sifirlama.asistani --web-dir=. 2>/dev/null || echo "Capacitor zaten başlatılmış"
echo -e "${GREEN}✓ Capacitor hazır${NC}"
echo ""

# Android platformu ekle
echo -e "${YELLOW}[4/8]${NC} Android platformu ekleniyor..."
npx cap add android 2>/dev/null || echo "Android platformu zaten mevcut"
echo -e "${GREEN}✓ Android platformu hazır${NC}"
echo ""

# Sync
echo -e "${YELLOW}[5/8]${NC} Dosyalar senkronize ediliyor..."
npx cap sync
echo -e "${GREEN}✓ Senkronizasyon tamamlandı${NC}"
echo ""

# Android SDK kontrolü
echo -e "${YELLOW}[6/8]${NC} Android SDK kontrol ediliyor..."
if [ ! -f "android/local.properties" ]; then
    echo -e "${YELLOW}⚠ Android SDK yapılandırması bulunamadı${NC}"
    echo "Android Studio'da projeyi açıp SDK'yı yapılandırmanız gerekebilir"
fi
echo ""

# APK oluşturma seçeneği
echo -e "${YELLOW}[7/8]${NC} APK oluşturma yöntemi seçin:"
echo "1) Android Studio'da aç (Önerilen - GUI ile)"
echo "2) Komut satırından oluştur (Gradle ile)"
read -p "Seçim (1 veya 2): " choice

if [ "$choice" = "1" ]; then
    echo -e "${YELLOW}[8/8]${NC} Android Studio açılıyor..."
    npx cap open android
    echo ""
    echo -e "${GREEN}✓ Android Studio'da şunları yapın:${NC}"
    echo "  1. Build → Build Bundle(s) / APK(s) → Build APK(s)"
    echo "  2. İşlem bitince 'locate' linkine tıklayın"
    echo "  3. APK: android/app/build/outputs/apk/debug/app-debug.apk"
elif [ "$choice" = "2" ]; then
    echo -e "${YELLOW}[8/8]${NC} APK oluşturuluyor..."
    cd android
    chmod +x gradlew
    ./gradlew assembleDebug
    cd ..
    echo ""
    echo -e "${GREEN}✓ APK oluşturuldu!${NC}"
    echo "Konum: android/app/build/outputs/apk/debug/app-debug.apk"
else
    echo -e "${RED}Geçersiz seçim!${NC}"
    exit 1
fi

echo ""
echo "================================================"
echo -e "${GREEN}   ✓ İŞLEM TAMAMLANDI${NC}"
echo "================================================"
echo ""
echo "📱 APK'yı telefona yüklemek için:"
echo "   1. APK dosyasını telefona gönderin"
echo "   2. Dosya yöneticisinden açın"
echo "   3. 'Bilinmeyen kaynaklardan yükleme'ye izin verin"
echo "   4. Yükle'ye tıklayın"
echo ""
