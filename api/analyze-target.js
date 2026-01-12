export default async function handler(req, res) {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    // CORS headers for mobile access
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    // Handle preflight OPTIONS request
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        const { imageData, weaponType, distance } = req.body;

        if (!imageData || !weaponType || !distance) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        // Get API key from environment variable
        const apiKey = process.env.ANTHROPIC_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: 'API key not configured',
                message: 'Lütfen Vercel dashboard\'dan ANTHROPIC_API_KEY environment variable\'ını ekleyin'
            });
        }

        // Extract base64 data and media type
        const mediaTypeMatch = imageData.match(/^data:([^;]+);base64,(.+)$/);
        if (!mediaTypeMatch) {
            return res.status(400).json({ error: 'Invalid image data format' });
        }

        const mediaType = mediaTypeMatch[1];
        const base64Data = mediaTypeMatch[2];

        // Prepare prompt based on weapon type and distance
        const weaponPrompts = {
            'mpt76': `MPT-76 Millî Piyade Tüfeği:
- 25 metre sıfırlama: Gez mesafe ayarı "3" konumunda
- 100 metre: 1 çıt = 1 cm
- Standart: 100m'de 4 MOA (12 cm) dağılım
- Kabul edilebilir dağılım: 25m'de 3 cm çaplı daire içinde`,
            'type1': `Kalaşnikof / Dragunov / PKM:
- Sıfırlama: 100 metre
- Kabul kriteri: 4 atımdan en az 3'ü 15 cm çapındaki daire içinde
- Orta vuruş noktası kontrol noktasına 5 cm'den yakın olmalı
- Arpacık yan ayarı: 1 tur = 26 cm (100m'de)`,
            'type2': `G3 Piyade Tüfeği:
- 25 metre sıfırlama: Nişangâh 200m'de (2)
- Kabul kriteri: 3 atım 3 cm çaplı daire içinde
- Orta vuruş noktası: Nişan noktasının 2 cm üzerinde
- Yan ayar: 1/4 tur = 0.9 cm (25m'de)
- Yükseliş ayarı: 1/4 tur = 1 cm (25m'de)`,
            'type3': `M-16 Piyade Tüfeği:
- Karma ayar sistemi
- Arpacıktan dikey ayar
- Gezden yatay ayar`,
            'type4': `MG-3 Makineli Tüfek:
- 25 metre sıfırlama: 3 tek tek atış
- 300 metre kontrol gerekli
- Dağılımın orta noktası nişan noktası ile çakışmalı`
        };

        const qualityCriteria = distance === '25' ? '3' : distance === '100' ? '12' : '15';
        const goodCriteria = distance === '25' ? '5' : distance === '100' ? '20' : '25';
        const averageCriteria = distance === '25' ? '8' : distance === '100' ? '30' : '40';

        const promptText = `Bu bir ${weaponType} silahı ile ${distance} metre mesafeden atılan hedef kağıdı fotoğrafıdır.

SİLAH SIFIRLAMA KRİTERLERİ VE STANDARTLAR:

${weaponPrompts[weaponType] || ''}

ATIŞ HATASI GRUPLARI VE DAĞILIM ORANLARI:
- %75: Tetik düşürme ve gizli nişancılık hataları
- %15: Nişan alma hataları
- %5-10: Nefes kesme ve nişan vaziyeti hataları

SAPMA HATALARI:
- Vuruşlar SOLDA: Nefes kontrolü hatası veya tetik çekerken sol tarafa çekme
- Vuruşlar SAĞDA: Tetik ani çekme veya sağ tarafa kayma
- Vuruşlar YUKARIDA: Silaha hakimiyet eksikliği, geri tepmeyi karşılayamama
- Vuruşlar AŞAĞIDA: Silahı aşağı bastırma, nişan öncesi göz kırpma

DAĞILIM KALİTE KRİTERLERİ:
- Mükemmel (9-10/10): Tüm atışlar ${qualityCriteria} cm çaplı daire içinde, merkeze yakın
- İyi (7-8/10): Atışlar ${goodCriteria} cm çaplı daire içinde
- Orta (5-6/10): Atışlar ${averageCriteria} cm çaplı daire içinde
- Zayıf (3-4/10): Dağınık atışlar, geniş yayılım
- Yetersiz (0-2/10): Hedef dışı atışlar veya çok geniş dağılım

GÖREV: Fotoğrafı yukarıdaki askerî standartlara göre detaylı analiz et ve JSON formatında döndür:

1. HEDEF KAĞIDI TESPİTİ:
   - Hedef kağıdı net görülebiliyor mu?
   - Hedef kağıdının merkezi tespit edilebiliyor mu?
   - Fotoğraf kalitesi yeterli mi? (Bulanık, karanlık, uzak değil mi?)

2. ATIŞ TESPİTİ:
   - Kaç adet atış tespit edildi? (En az 3 atış olmalı)
   - Atışlar net görülebiliyor mu?

3. SAPMA ANALİZİ (cm cinsinden, DİKKATLİ ÖLÇÜM):
   - Dikey sapma: + yukarı (pozitif), - aşağı (negatif)
   - Yatay sapma: + sağ (pozitif), - sol (negatif)
   - Atışların orta vuruş noktasının merkeze uzaklığı

4. DAĞILIM ANALİZİ:
   - Atışların birbirine olan mesafesi (en uzak 2 atış arası mesafe)
   - Dağılım kalitesi: "dar" / "orta" / "geniş"

5. KALİTE PUANI (0-10):
   - Yukarıdaki kriterlere göre objektif puanlama
   - Puanın detaylı gerekçesi (hangi hatalar tespit edildi?)

6. HATALAR VE ÖNERİLER:
   - Tespit edilen spesifik atış hataları (tetik, nişan, nefes, hakimiyet)
   - Nasıl düzeltileceğine dair öneriler

Yanıtını sadece JSON formatında ver:
{
  "targetDetected": boolean,
  "targetCenterFound": boolean,
  "imageQualityOk": boolean,
  "shotCount": number,
  "shotsVisible": boolean,
  "verticalDeviation": number,
  "horizontalDeviation": number,
  "distanceFromCenter": number,
  "groupingDiameter": number,
  "groupingQuality": "dar|orta|geniş",
  "qualityScore": number,
  "scoreReason": "string",
  "errors": ["spesifik hata 1", "spesifik hata 2"],
  "recommendations": ["detaylı öneri 1", "detaylı öneri 2"]
}`;

        // Call Anthropic API
        const response = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01'
            },
            body: JSON.stringify({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 2048,
                messages: [{
                    role: 'user',
                    content: [
                        {
                            type: 'image',
                            source: {
                                type: 'base64',
                                media_type: mediaType,
                                data: base64Data
                            }
                        },
                        {
                            type: 'text',
                            text: promptText
                        }
                    ]
                }]
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('Anthropic API error:', errorData);
            return res.status(response.status).json({
                error: 'API request failed',
                details: errorData
            });
        }

        const data = await response.json();
        const content = data.content[0].text;

        // Extract JSON from response
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const analysisResult = JSON.parse(jsonMatch[0]);
            return res.status(200).json(analysisResult);
        }

        return res.status(500).json({ error: 'Could not parse AI response' });

    } catch (error) {
        console.error('Error in analyze-target:', error);
        return res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
}
