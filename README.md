# 🎯 Sıfırlama Asistanı - Gelişmiş Nişangah Ayar Sistemi

Piyade silahları için AI destekli profesyonel nişangah sıfırlama ve atış analiz uygulaması.

## ✨ Yeni Özellikler

### 🤖 AI Destekli Hedef Analizi
- **Claude AI** kullanarak hedef fotoğraflarını otomatik analiz eder
- Atışları tespit eder ve merkeze olan sapmaları hesaplar
- Hedef kağıdı ve atışların net görülebilirliğini kontrol eder
- Fotoğraf kalitesi yetersizse **uyarı verir**

### 📊 10 Üzerinden Atış Puanlama Sistemi
Resmi askeri belgelerden alınan kriterlere göre atışlarınızı puanlar:

- **9-10 Puan (Mükemmel)**: Tüm atışlar dar daire içinde, merkeze yakın
- **7-8 Puan (İyi)**: Atışlar kabul edilebilir dağılımda
- **5-6 Puan (Orta)**: Orta seviye dağılım
- **3-4 Puan (Zayıf)**: Geniş dağılım, geliştirilmeli
- **0-2 Puan (Yetersiz)**: Hedef dışı veya çok geniş dağılım

### 🔍 Detaylı Hata Analizi
Belgeler klasöründeki resmi askeri yayınlardan alınan bilgilerle:

**Tespit Edilen Hata Türleri:**
- Tetik düşürme hataları (%75 oran)
- Nişan alma hataları (%15 oran)
- Nefes kesme hataları (%5-10 oran)
- Silaha hakimiyet eksiklikleri

**Sapma Analizine Göre Hatalar:**
- **Vuruşlar Solda**: Nefes kontrolü hatası veya tetik çekerken sol tarafa çekme
- **Vuruşlar Sağda**: Tetik ani çekme veya sağ tarafa kayma
- **Vuruşlar Yukarıda**: Silaha hakimiyet eksikliği, geri tepmeyi karşılayamama
- **Vuruşlar Aşağıda**: Silahı aşağı bastırma, nişan öncesi göz kırpma

### 💡 Kişiselleştirilmiş Öneriler
Her hataya özel düzeltme önerileri verir:
- Tetik çekme tekniği iyileştirmeleri
- Nişan alma egzersizleri
- Nefes kontrol teknikleri
- Silaha hakimiyet artırma yöntemleri

## 🔧 Kurulum ve Kullanım

### 1. Uygulamayı Açın
`index.html` dosyasını tarayıcınızda açın (Chrome, Firefox, Safari, Edge desteklenir)

### 2. Kullanıcı Girişi
- İlk kez kullanıyorsanız **"Hesap Oluştur"** seçeneğini kullanın
- Kullanıcı adı, şifre ve rütbenizi girin
- Daha sonra bu bilgilerle giriş yapabilirsiniz

**Varsayılan Admin Hesabı:**
- Kullanıcı adı: `admin`
- Şifre: `admin123`

### 3. Vercel'e Deploy Etme (Gerekli)

**ÖNEMLİ:** Mobil cihazlarda AI analizinin çalışması için uygulamanın Vercel'e deploy edilmesi gerekir.

Detaylı deploy talimatları için [DEPLOY.md](./DEPLOY.md) dosyasına bakın.

**Hızlı Adımlar:**
1. GitHub reponuzu güncelleyin
2. Vercel Dashboard'da `ANTHROPIC_API_KEY` environment variable'ını ekleyin
3. Projeyi redeploy edin

**Not:** API anahtarı olmadan da kullanabilirsiniz, ancak temel (simüle) analiz yapılır.

### 4. Atış Analizi Yapın

1. **Silah Tipini Seçin**: MPT-76, G3, Kalaşnikof, M-16, MG-3
2. **Atış Mesafesini Girin**: Metre cinsinden (örn: 25, 100, 200)
3. **Hedef Fotoğrafını Yükleyin**: Kameranızdan çekin veya galeriden seçin
4. **"Analiz Et"** butonuna basın

### 5. Sonuçları İnceleyin

Sistem size şunları gösterir:
- ✅ **Atış Kalite Puanı** (0-10 arası)
- 📏 **Sapma Miktarları** (dikey ve yatay, cm cinsinden)
- ⚠️ **Tespit Edilen Hatalar**
- 💡 **Düzeltme Önerileri**
- 🔧 **Sıfırlama Talimatları** (kaç çıt, hangi yönde)

## 📱 Mobil Kullanım

### PWA (Progressive Web App) Özelliği
Uygulamayı telefonunuzun ana ekranına ekleyebilirsiniz:

**Android:**
1. Chrome'da açın
2. Menü > "Ana ekrana ekle"

**iOS (Safari):**
1. Safari'de açın
2. Paylaş butonu > "Ana Ekrana Ekle"

Artık internet bağlantısı olmadan da kullanabilirsiniz!

## 📂 Desteklenen Silahlar

### MPT-76 Millî Piyade Tüfeği
- 25m ve 100m sıfırlama desteği
- Otomatik çıt değeri hesaplama
- Gez ve arpacık ayar talimatları

### G3 Piyade Tüfeği
- 25m sıfırlama (200m nişangahta)
- Gez tamburu ayar talimatları
- 3 cm dağılım kriteri

### Kalaşnikof / Dragunov / PKM
- 100m sıfırlama
- Arpacık ayar sistemi
- 15 cm dağılım kriteri

### M-16 Piyade Tüfeği
- Karma ayar sistemi
- Arpacık ve gez kombinasyonu

### MG-3 Makineli Tüfek
- 25m sıfırlama
- 300m kontrol talimatları

## 📊 Geçmiş ve İstatistikler

- **Geçmiş** butonu ile tüm atışlarınızı görüntüleyin
- Fotoğrafları tekrar inceleyin
- Gelişiminizi takip edin
- İstenmeyen kayıtları silin

## 🛡️ Admin Panel

Admin hesabıyla giriş yaparsanız:
- Tüm kullanıcıların atışlarını görüntüleyin
- Kullanıcı istatistiklerini inceleyin
- Genel performansı değerlendirin

## 🔒 Gizlilik ve Güvenlik

- Kullanıcı verileri **tarayıcınızda** saklanır (localStorage)
- Fotoğraflar sadece analiz için güvenli backend API üzerinden AI'ye gönderilir
- API anahtarı **server-side'da** güvenli şekilde saklanır (Vercel Environment Variables)
- Client-side'da API anahtarı saklanmaz
- CORS koruması aktif

## 📚 Kaynak Belgeler

Sistem aşağıdaki resmi askeri yayınlardan bilgi kullanır:
- KKY 167-1 (A) Piyade Silahları ile Atış Yönergesi
- KKYY 167-1-4 Piyade Hafif Silahları Mekanik Nişancılık
- KKT 315-31 MG3
- KKT 315-27 HK 33 E Piyade Tüfeği
- KKT 315-25 Kalaşnikof Serisi Tüfekler
- MPT-76 Cep Baskı

## ⚙️ Teknik Detaylar

### Kullanılan Teknolojiler
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **AI Engine**: Claude 3.5 Sonnet (Anthropic)
- **Görüntü İşleme**: Base64 encoding
- **Depolama**: LocalStorage
- **PWA**: Service Worker cache

### Tarayıcı Desteği
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Sistem Gereksinimleri
- Kamera erişimi (atış fotoğrafı için)
- Modern tarayıcı
- İnternet bağlantısı (AI analizi için)

## 🚀 Gelecek Özellikler

- [ ] Çoklu fotoğraf analizi
- [ ] PDF rapor oluşturma
- [ ] Atış istatistikleri grafikleri
- [ ] Eğitim modülü
- [ ] Sesli yönlendirme
- [ ] Rüzgar/hava durumu düzeltmeleri

## 📞 Destek

Sorularınız veya önerileriniz için:
- GitHub Issues kullanabilirsiniz
- Pull Request göndererek katkıda bulunabilirsiniz

## 📄 Lisans

Bu proje eğitim ve askerî eğitim amaçlı geliştirilmiştir.

---

**⚠️ UYARI**: Bu uygulama yardımcı bir araçtır. Kesin sıfırlama için mutlaka uzman gözetiminde ve resmi prosedürlere uygun şekilde çalışılmalıdır.
