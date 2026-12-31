# Virdly (`virdly.pages.dev`)

Çocuklar ve Z kuşağı gençler için geliştirilmiş; giriş gerektirmeyen, sakin, oyunlaştırılmış **namaz, tesbihat, vird ve iyilik** takip defteri.

## Özellikler
- **5 Vakit Namaz Takibi:** Sabah vaktinin giriş ve çıkış saati, vaktinde işaretleme, kaza defteri ve günlük ilerleme çubuğu. Güneşin doğmadığı veya batmadığı günlerde İskandinav yöntemi Mekke enlemini, Diyanet yöntemi vakitlerin oluştuğu en yakın enlemi kullanır.
- **Dokunsal Tesbih & Zikirmatik:** 33×3 namaz tesbihatı, büyük namaz tesbihatı, özel zikir ekleme, titreşim ve yumuşak ses seçeneği.
- **Vird, Hatim & Kur’an Hedefleri:** Günlük sayfa, salavat, dua, Esmâü’l-Hüsnâ ve üç aylar takibi.
- **İyilik & Sünnet Defteri:** Özelleştirilebilir günlük alışkanlıklar.
- **Oyunlaştırma:** XP, seviye atlama, rozetler, haftalık görevler ve ısı haritası.
- **Sıfır Sürtünme, Çevrimdışı PWA & Gizlilik:** Kendinden barındırılan fontlar, çevrimdışı destek ve yalnızca cihazın `localStorage` alanında tutulan veriler; tek tıkla JSON yedeklenip geri yüklenebilir.

## Geliştirme

```bash
npm install
npm run dev
```

## Test, Kontrol ve Build

```bash
npm test
npm run check
npm run build
npm run test:e2e
```

## Cloudflare Pages (`virdly.pages.dev`) Dağıtımı

Cloudflare projesi GitHub'a bağlı değildir; push siteyi güncellemez. İlk kullanımda `npx wrangler login` ile giriş yapın, sonra `main` dalında:

```bash
npm run deploy
```

Komut projeyi derler ve `dist` klasörünü yayınlar. Başka bir dalda çalıştırılırsa canlı siteyi değiştirmez, önizleme adresi üretir.
