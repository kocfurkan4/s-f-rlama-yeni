@echo off
chcp 65001 >nul
color 0A

echo ================================================
echo    SIFIRLAMA ASİSTANI - APK OLUŞTURMA
echo ================================================
echo.

REM Node.js kontrolü
echo [1/8] Node.js kontrol ediliyor...
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    color 0C
    echo ❌ Node.js bulunamadı!
    echo Lütfen Node.js kurun: https://nodejs.org/
    pause
    exit /b 1
)
node --version
echo ✓ Node.js bulundu
echo.

REM NPM paketlerini yükle
echo [2/8] NPM paketleri yükleniyor...
call npm install
echo ✓ Paketler yüklendi
echo.

REM Capacitor başlat
echo [3/8] Capacitor yapılandırılıyor...
call npx cap init "Sıfırlama Asistanı" com.sifirlama.asistani --web-dir=. 2>nul
echo ✓ Capacitor hazır
echo.

REM Android platformu ekle
echo [4/8] Android platformu ekleniyor...
call npx cap add android 2>nul
echo ✓ Android platformu hazır
echo.

REM Sync
echo [5/8] Dosyalar senkronize ediliyor...
call npx cap sync
echo ✓ Senkronizasyon tamamlandı
echo.

REM Android SDK kontrolü
echo [6/8] Android SDK kontrol ediliyor...
if not exist "android\local.properties" (
    echo ⚠ Android SDK yapılandırması bulunamadı
    echo Android Studio'da projeyi açıp SDK'yı yapılandırmanız gerekebilir
)
echo.

REM APK oluşturma seçeneği
echo [7/8] APK oluşturma yöntemi seçin:
echo 1) Android Studio'da aç (Önerilen - GUI ile)
echo 2) Komut satırından oluştur (Gradle ile)
set /p choice="Seçim (1 veya 2): "

if "%choice%"=="1" (
    echo [8/8] Android Studio açılıyor...
    call npx cap open android
    echo.
    echo ✓ Android Studio'da şunları yapın:
    echo   1. Build → Build Bundle(s^) / APK(s^) → Build APK(s^)
    echo   2. İşlem bitince 'locate' linkine tıklayın
    echo   3. APK: android\app\build\outputs\apk\debug\app-debug.apk
) else if "%choice%"=="2" (
    echo [8/8] APK oluşturuluyor...
    cd android
    call gradlew.bat assembleDebug
    cd ..
    echo.
    echo ✓ APK oluşturuldu!
    echo Konum: android\app\build\outputs\apk\debug\app-debug.apk
) else (
    color 0C
    echo Geçersiz seçim!
    pause
    exit /b 1
)

echo.
echo ================================================
echo    ✓ İŞLEM TAMAMLANDI
echo ================================================
echo.
echo 📱 APK'yı telefona yüklemek için:
echo    1. APK dosyasını telefona gönderin
echo    2. Dosya yöneticisinden açın
echo    3. 'Bilinmeyen kaynaklardan yükleme'ye izin verin
echo    4. Yükle'ye tıklayın
echo.
pause
