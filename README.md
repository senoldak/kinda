# Kinda (`kinda.pages.dev`)

Çocuklar ve Z kuşağı gençler için geliştirilmiş; giriş gerektirmeyen, sakin, oyunlaştırılmış **namaz, tesbihat, vird ve iyilik** takip defteri.

## Özellikler
- **5 Vakit Namaz Takibi:** Vaktinde, cemaatle ve kaza işaretleme + günlük ilerleme çubuğu.
- **Dokunsal Tesbih & Zikirmatik:** 33×3 namaz tesbihatı (otomatik geçişli), özel zikir ekleme, titreşim ve yumuşak ses seçeneği.
- **Vird & Kur’an Hedefleri:** Günlük sayfa, salavat, dua hedefleri ve özel vird ekleme.
- **İyilik & Sünnet Defteri:** Özelleştirilebilir günlük alışkanlıklar.
- **Oyunlaştırma:** XP, seviye atlama, 6 rozet, haftalık görevler ve 12 haftalık ısı haritası.
- **Sıfır Sürtünme & Gizlilik:** Tüm veriler yalnızca cihazın `localStorage` alanında tutulur; tek tıkla JSON yedeklenip geri yüklenebilir.

## Geliştirme

```bash
npm install
npm run dev
```

## Test ve Build

```bash
npm test
npm run check
npm run build
```

## Cloudflare Pages (`kinda.pages.dev`) Dağıtımı

1. Bu projeyi GitHub deponuza push edin.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Deponuzu seçin ve şu ayarları girin:
   - **Project name:** `kinda` (otomatik `kinda.pages.dev` adresini alır)
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. **Save and Deploy** butonuna tıklayın. `main` dalına her push edildiğinde otomatik güncellenir.
