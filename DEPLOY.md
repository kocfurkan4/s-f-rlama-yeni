# Vercel'e Deploy Talimatları

Bu uygulama artık Vercel Serverless Functions ile çalışıyor ve mobil cihazlarda da atış analizi yapabiliyor.

## 🚀 Deploy Adımları

### 1. Projeyi Vercel'e Push Edin

GitHub reponuzu güncelleyin:

```bash
git add .
git commit -m "Mobil uyumluluk için backend API eklendi"
git push origin master
```

### 2. Vercel Dashboard'da Environment Variable Ekleyin

1. [Vercel Dashboard](https://vercel.com/dashboard) → Projenize gidin
2. **Settings** → **Environment Variables** bölümüne gidin
3. Yeni bir environment variable ekleyin:
   - **Name**: `ANTHROPIC_API_KEY`
   - **Value**: Anthropic API anahtarınız (https://console.anthropic.com adresinden alabilirsiniz)
   - **Environment**: Production, Preview, Development (hepsini seçin)
4. **Save** butonuna tıklayın

### 3. Projeyi Redeploy Edin

Environment variable'ı ekledikten sonra:

1. **Deployments** sekmesine gidin
2. En son deployment'ın yanındaki **⋮** menüsüne tıklayın
3. **Redeploy** seçeneğini seçin
4. Environment variable'ın yüklenmesi için yeniden deploy işlemini tamamlayın

## ✅ Test Etme

Deploy tamamlandıktan sonra:

1. Mobil cihazınızdan uygulamanızı açın
2. Bir hedef fotoğrafı yükleyin
3. "Analiz Et" butonuna basın
4. AI analizi artık mobil cihazlarda da çalışmalı

## 🔧 Yapılan Değişiklikler

### Backend (Serverless Function)
- ✅ `api/analyze-target.js` - Anthropic API'yi çağıran güvenli backend endpoint
- ✅ CORS desteği eklendi (mobil cihazlar için)
- ✅ API anahtarı server-side'da güvenli şekilde saklanıyor

### Frontend
- ✅ Direct Anthropic API çağrısı kaldırıldı
- ✅ Backend API'yi kullanan yeni fetch fonksiyonu
- ✅ Settings butonu kaldırıldı (artık API anahtarı client-side'da değil)
- ✅ Gelişmiş hata mesajları

### Yapılandırma
- ✅ `vercel.json` - Vercel serverless function yapılandırması

## 📱 Mobil Uyumluluk

Artık uygulama aşağıdaki cihazlarda tam uyumlu:
- ✅ iOS Safari
- ✅ Android Chrome
- ✅ Desktop tarayıcılar
- ✅ PWA (Progressive Web App) modu

## ⚠️ Önemli Notlar

1. **API Anahtarı**: Mutlaka Vercel'de `ANTHROPIC_API_KEY` environment variable'ını ekleyin
2. **Güvenlik**: API anahtarı artık server-side'da, client'a açık değil
3. **CORS**: Backend API'de CORS desteği var, mobil cihazlardan erişim sorunsuz
4. **Rate Limiting**: Anthropic API'nin rate limit'leri var, çok fazla istek göndermeyin

## 🐛 Sorun Giderme

### "API key not configured" hatası alıyorsanız:
- Vercel Dashboard'da environment variable'ı kontrol edin
- Redeploy yapın

### Mobilde hala çalışmıyorsa:
1. Tarayıcı console'unu açın (Remote debugging)
2. Network sekmesinde `/api/analyze-target` isteğini kontrol edin
3. Hata mesajlarını inceleyin

### API çağrıları yavaşsa:
- Anthropic API genellikle 5-15 saniye sürer
- İnternet bağlantınızı kontrol edin
- Fotoğraf boyutunu küçültmeyi deneyin

## 📞 Destek

Sorun yaşarsanız:
1. Browser console'da hata mesajlarını kontrol edin
2. Vercel deployment logs'ları inceleyin
3. GitHub Issues'a sorun açın
