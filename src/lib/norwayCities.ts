import type { LangKey } from './types';

export interface CityOption {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  timeZone: string;
}

export const DEFAULT_CITY_ID = 'NO3103';

export const CITIES: CityOption[] = [
  // Norveç
  { id: 'NO0301', name: 'Oslo', country: 'Norveç', lat: 59.9139, lon: 10.7522, timeZone: 'Europe/Oslo' },
  { id: 'NO4601', name: 'Bergen', country: 'Norveç', lat: 60.3913, lon: 5.3221, timeZone: 'Europe/Oslo' },
  { id: 'NO5001', name: 'Trondheim', country: 'Norveç', lat: 63.4305, lon: 10.3951, timeZone: 'Europe/Oslo' },
  { id: 'NO1103', name: 'Stavanger', country: 'Norveç', lat: 58.97, lon: 5.7331, timeZone: 'Europe/Oslo' },
  { id: 'NO3301', name: 'Drammen', country: 'Norveç', lat: 59.744, lon: 10.2045, timeZone: 'Europe/Oslo' },
  { id: 'NO3107', name: 'Fredrikstad', country: 'Norveç', lat: 59.2181, lon: 10.9298, timeZone: 'Europe/Oslo' },
  { id: 'NO4204', name: 'Kristiansand', country: 'Norveç', lat: 58.1467, lon: 7.9956, timeZone: 'Europe/Oslo' },
  { id: 'NO5501', name: 'Tromsø', country: 'Norveç', lat: 69.6492, lon: 18.9553, timeZone: 'Europe/Oslo' },
  { id: 'NO1108', name: 'Sandnes', country: 'Norveç', lat: 58.8524, lon: 5.7352, timeZone: 'Europe/Oslo' },
  { id: 'NO3105', name: 'Sarpsborg', country: 'Norveç', lat: 59.2839, lon: 11.1096, timeZone: 'Europe/Oslo' },
  { id: 'NO4003', name: 'Skien', country: 'Norveç', lat: 59.2096, lon: 9.609, timeZone: 'Europe/Oslo' },
  { id: 'NO1508', name: 'Ålesund', country: 'Norveç', lat: 62.4722, lon: 6.1495, timeZone: 'Europe/Oslo' },
  { id: 'NO3907', name: 'Sandefjord', country: 'Norveç', lat: 59.1312, lon: 10.2167, timeZone: 'Europe/Oslo' },
  { id: 'NO1106', name: 'Haugesund', country: 'Norveç', lat: 59.4138, lon: 5.268, timeZone: 'Europe/Oslo' },
  { id: 'NO3905', name: 'Tønsberg', country: 'Norveç', lat: 59.2675, lon: 10.4076, timeZone: 'Europe/Oslo' },
  { id: 'NO3103', name: 'Moss', country: 'Norveç', lat: 59.434, lon: 10.6577, timeZone: 'Europe/Oslo' },
  { id: 'NO4001', name: 'Porsgrunn', country: 'Norveç', lat: 59.1405, lon: 9.6561, timeZone: 'Europe/Oslo' },
  { id: 'NO1804', name: 'Bodø', country: 'Norveç', lat: 67.2804, lon: 14.4049, timeZone: 'Europe/Oslo' },
  { id: 'NO4203', name: 'Arendal', country: 'Norveç', lat: 58.4618, lon: 8.7725, timeZone: 'Europe/Oslo' },
  { id: 'NO3403', name: 'Hamar', country: 'Norveç', lat: 60.7945, lon: 11.068, timeZone: 'Europe/Oslo' },
  { id: 'NO3101', name: 'Halden', country: 'Norveç', lat: 59.1248, lon: 11.3875, timeZone: 'Europe/Oslo' },
  { id: 'NO3909', name: 'Larvik', country: 'Norveç', lat: 59.0533, lon: 10.0352, timeZone: 'Europe/Oslo' },
  { id: 'NO3303', name: 'Kongsberg', country: 'Norveç', lat: 59.6689, lon: 9.6502, timeZone: 'Europe/Oslo' },
  { id: 'NO1506', name: 'Molde', country: 'Norveç', lat: 62.7375, lon: 7.1591, timeZone: 'Europe/Oslo' },
  { id: 'NO5503', name: 'Harstad', country: 'Norveç', lat: 68.7983, lon: 16.5417, timeZone: 'Europe/Oslo' },
  { id: 'NO3407', name: 'Gjøvik', country: 'Norveç', lat: 60.7957, lon: 10.6915, timeZone: 'Europe/Oslo' },
  { id: 'NO3405', name: 'Lillehammer', country: 'Norveç', lat: 61.1153, lon: 10.4662, timeZone: 'Europe/Oslo' },
  { id: 'NO5601', name: 'Alta', country: 'Norveç', lat: 69.9689, lon: 23.2716, timeZone: 'Europe/Oslo' },
  { id: 'NO1806', name: 'Narvik', country: 'Norveç', lat: 68.4385, lon: 17.4273, timeZone: 'Europe/Oslo' },
  { id: 'NO3205', name: 'Lillestrøm', country: 'Norveç', lat: 59.9559, lon: 11.0504, timeZone: 'Europe/Oslo' },

  // Kuzey Avrupa
  { id: 'SE-STO', name: 'Stockholm', country: 'İsveç', lat: 59.3293, lon: 18.0686, timeZone: 'Europe/Stockholm' },
  { id: 'SE-GOT', name: 'Göteborg', country: 'İsveç', lat: 57.7089, lon: 11.9746, timeZone: 'Europe/Stockholm' },
  { id: 'SE-MAL', name: 'Malmö', country: 'İsveç', lat: 55.605, lon: 13.0038, timeZone: 'Europe/Stockholm' },
  { id: 'DK-CPH', name: 'Kopenhag', country: 'Danimarka', lat: 55.6761, lon: 12.5683, timeZone: 'Europe/Copenhagen' },
  { id: 'FI-HEL', name: 'Helsinki', country: 'Finlandiya', lat: 60.1699, lon: 24.9384, timeZone: 'Europe/Helsinki' },
  { id: 'IS-REK', name: 'Reykjavik', country: 'İzlanda', lat: 64.1466, lon: -21.9426, timeZone: 'Atlantic/Reykjavik' },

  // Batı Avrupa
  { id: 'GB-LON', name: 'Londra', country: 'İngiltere', lat: 51.5072, lon: -0.1276, timeZone: 'Europe/London' },
  { id: 'IE-DUB', name: 'Dublin', country: 'İrlanda', lat: 53.3498, lon: -6.2603, timeZone: 'Europe/Dublin' },
  { id: 'FR-PAR', name: 'Paris', country: 'Fransa', lat: 48.8566, lon: 2.3522, timeZone: 'Europe/Paris' },
  { id: 'FR-LYO', name: 'Lyon', country: 'Fransa', lat: 45.764, lon: 4.8357, timeZone: 'Europe/Paris' },
  { id: 'NL-AMS', name: 'Amsterdam', country: 'Hollanda', lat: 52.3676, lon: 4.9041, timeZone: 'Europe/Amsterdam' },
  { id: 'BE-BRU', name: 'Brüksel', country: 'Belçika', lat: 50.8503, lon: 4.3517, timeZone: 'Europe/Brussels' },
  { id: 'LU-LUX', name: 'Lüksemburg', country: 'Lüksemburg', lat: 49.6116, lon: 6.1319, timeZone: 'Europe/Luxembourg' },

  // Orta Avrupa
  { id: 'DE-BER', name: 'Berlin', country: 'Almanya', lat: 52.52, lon: 13.405, timeZone: 'Europe/Berlin' },
  { id: 'DE-HAM', name: 'Hamburg', country: 'Almanya', lat: 53.5511, lon: 9.9937, timeZone: 'Europe/Berlin' },
  { id: 'DE-CGN', name: 'Köln', country: 'Almanya', lat: 50.9375, lon: 6.9603, timeZone: 'Europe/Berlin' },
  { id: 'DE-MUC', name: 'Münih', country: 'Almanya', lat: 48.1351, lon: 11.582, timeZone: 'Europe/Berlin' },
  { id: 'AT-VIE', name: 'Viyana', country: 'Avusturya', lat: 48.2082, lon: 16.3738, timeZone: 'Europe/Vienna' },
  { id: 'CH-BER', name: 'Bern', country: 'İsviçre', lat: 46.948, lon: 7.4474, timeZone: 'Europe/Zurich' },
  { id: 'CH-ZRH', name: 'Zürih', country: 'İsviçre', lat: 47.3769, lon: 8.5417, timeZone: 'Europe/Zurich' },
  { id: 'PL-WAW', name: 'Varşova', country: 'Polonya', lat: 52.2297, lon: 21.0122, timeZone: 'Europe/Warsaw' },
  { id: 'CZ-PRG', name: 'Prag', country: 'Çekya', lat: 50.0755, lon: 14.4378, timeZone: 'Europe/Prague' },
  { id: 'SK-BTS', name: 'Bratislava', country: 'Slovakya', lat: 48.1486, lon: 17.1077, timeZone: 'Europe/Bratislava' },
  { id: 'HU-BUD', name: 'Budapeşte', country: 'Macaristan', lat: 47.4979, lon: 19.0402, timeZone: 'Europe/Budapest' },

  // Güney Avrupa
  { id: 'ES-MAD', name: 'Madrid', country: 'İspanya', lat: 40.4168, lon: -3.7038, timeZone: 'Europe/Madrid' },
  { id: 'PT-LIS', name: 'Lizbon', country: 'Portekiz', lat: 38.7223, lon: -9.1393, timeZone: 'Europe/Lisbon' },
  { id: 'IT-ROM', name: 'Roma', country: 'İtalya', lat: 41.9028, lon: 12.4964, timeZone: 'Europe/Rome' },
  { id: 'IT-MIL', name: 'Milano', country: 'İtalya', lat: 45.4642, lon: 9.19, timeZone: 'Europe/Rome' },
  { id: 'GR-ATH', name: 'Atina', country: 'Yunanistan', lat: 37.9838, lon: 23.7275, timeZone: 'Europe/Athens' },
  { id: 'RO-BUH', name: 'Bükreş', country: 'Romanya', lat: 44.4268, lon: 26.1025, timeZone: 'Europe/Bucharest' },
  { id: 'BG-SOF', name: 'Sofya', country: 'Bulgaristan', lat: 42.6977, lon: 23.3219, timeZone: 'Europe/Sofia' },
  { id: 'BA-SJJ', name: 'Saraybosna', country: 'Bosna Hersek', lat: 43.8563, lon: 18.4131, timeZone: 'Europe/Sarajevo' },
  { id: 'RS-BEG', name: 'Belgrad', country: 'Sırbistan', lat: 44.7866, lon: 20.4489, timeZone: 'Europe/Belgrade' },
  { id: 'AL-TIA', name: 'Tiran', country: 'Arnavutluk', lat: 41.3275, lon: 19.8187, timeZone: 'Europe/Tirane' },

  // Türkiye
  { id: 'TR-IST', name: 'İstanbul', country: 'Türkiye', lat: 41.0082, lon: 28.9784, timeZone: 'Europe/Istanbul' },
  { id: 'TR-ANK', name: 'Ankara', country: 'Türkiye', lat: 39.9334, lon: 32.8597, timeZone: 'Europe/Istanbul' },
  { id: 'TR-IZM', name: 'İzmir', country: 'Türkiye', lat: 38.4237, lon: 27.1428, timeZone: 'Europe/Istanbul' },
];

let cachedAllCities: CityOption[] | null = null;
let loadAllCitiesPromise: Promise<CityOption[]> | null = null;

export async function loadAllCities(): Promise<CityOption[]> {
  if (cachedAllCities) return cachedAllCities;
  if (!loadAllCitiesPromise) {
    loadAllCitiesPromise = import('./norwayAllCities').then(({ EXTRA_NORWAY_CITIES }) => {
      cachedAllCities = [...CITIES, ...EXTRA_NORWAY_CITIES];
      return cachedAllCities;
    });
  }
  return loadAllCitiesPromise;
}

export function getCityById(id: string | undefined): CityOption {
  const pool = cachedAllCities ?? CITIES;
  return (
    pool.find((c) => c.id === id) ??
    CITIES.find((c) => c.id === DEFAULT_CITY_ID) ??
    CITIES[0]!
  );
}

export function isFeaturedCityId(id: string | undefined): boolean {
  if (!id) return true;
  return CITIES.some((c) => c.id === id);
}

export async function resolveCityById(id: string | undefined): Promise<CityOption> {
  if (!id || isFeaturedCityId(id)) return getCityById(id);
  const all = await loadAllCities();
  return all.find((c) => c.id === id) ?? getCityById(DEFAULT_CITY_ID);
}

const COUNTRY_NAMES: Record<string, Record<LangKey, string>> = {
  Norveç: { tr: 'Norveç', nb: 'Norge', ar: 'النرويج' },
  İsveç: { tr: 'İsveç', nb: 'Sverige', ar: 'السويد' },
  Danimarka: { tr: 'Danimarka', nb: 'Danmark', ar: 'الدنمارك' },
  Finlandiya: { tr: 'Finlandiya', nb: 'Finland', ar: 'فنلندا' },
  İzlanda: { tr: 'İzlanda', nb: 'Island', ar: 'آيسلندا' },
  İngiltere: { tr: 'İngiltere', nb: 'England', ar: 'إنجلترا' },
  İrlanda: { tr: 'İrlanda', nb: 'Irland', ar: 'أيرلندا' },
  Fransa: { tr: 'Fransa', nb: 'Frankrike', ar: 'فرنسا' },
  Hollanda: { tr: 'Hollanda', nb: 'Nederland', ar: 'هولندا' },
  Belçika: { tr: 'Belçika', nb: 'Belgia', ar: 'بلجيكا' },
  Lüksemburg: { tr: 'Lüksemburg', nb: 'Luxembourg', ar: 'لوكسمبورغ' },
  Almanya: { tr: 'Almanya', nb: 'Tyskland', ar: 'ألمانيا' },
  Avusturya: { tr: 'Avusturya', nb: 'Østerrike', ar: 'النمسا' },
  İsviçre: { tr: 'İsviçre', nb: 'Sveits', ar: 'سويسرا' },
  Polonya: { tr: 'Polonya', nb: 'Polen', ar: 'بولندا' },
  Çekya: { tr: 'Çekya', nb: 'Tsjekkia', ar: 'التشيك' },
  Slovakya: { tr: 'Slovakya', nb: 'Slovakia', ar: 'سلوفاكيا' },
  Macaristan: { tr: 'Macaristan', nb: 'Ungarn', ar: 'المجر' },
  İspanya: { tr: 'İspanya', nb: 'Spania', ar: 'إسبانيا' },
  Portekiz: { tr: 'Portekiz', nb: 'Portugal', ar: 'البرتغال' },
  İtalya: { tr: 'İtalya', nb: 'Italia', ar: 'إيطاليا' },
  Yunanistan: { tr: 'Yunanistan', nb: 'Hellas', ar: 'اليونان' },
  Romanya: { tr: 'Romanya', nb: 'Romania', ar: 'رومانيا' },
  Bulgaristan: { tr: 'Bulgaristan', nb: 'Bulgaria', ar: 'بلغاريا' },
  'Bosna Hersek': { tr: 'Bosna Hersek', nb: 'Bosnia-Hercegovina', ar: 'البوسنة والهرسك' },
  Sırbistan: { tr: 'Sırbistan', nb: 'Serbia', ar: 'صربيا' },
  Arnavutluk: { tr: 'Arnavutluk', nb: 'Albania', ar: 'ألبانيا' },
  Türkiye: { tr: 'Türkiye', nb: 'Tyrkia', ar: 'تركيا' },
};

const CITY_NAMES: Record<string, Record<'nb' | 'ar', string>> = {
  NO0301: { nb: 'Oslo', ar: 'أوسلو' },
  NO4601: { nb: 'Bergen', ar: 'بيرغن' },
  NO5001: { nb: 'Trondheim', ar: 'تروندهايم' },
  NO1103: { nb: 'Stavanger', ar: 'ستافانغر' },
  NO3301: { nb: 'Drammen', ar: 'درامن' },
  NO3107: { nb: 'Fredrikstad', ar: 'فريدريكستاد' },
  NO4204: { nb: 'Kristiansand', ar: 'كريستيانساند' },
  NO5501: { nb: 'Tromsø', ar: 'ترومسو' },
  NO1108: { nb: 'Sandnes', ar: 'ساندنيس' },
  NO3105: { nb: 'Sarpsborg', ar: 'ساربسبورغ' },
  NO4003: { nb: 'Skien', ar: 'شين' },
  NO1508: { nb: 'Ålesund', ar: 'أوليسوند' },
  NO3907: { nb: 'Sandefjord', ar: 'ساندفيورد' },
  NO1106: { nb: 'Haugesund', ar: 'هوغيسوند' },
  NO3905: { nb: 'Tønsberg', ar: 'تونسبيرغ' },
  NO3103: { nb: 'Moss', ar: 'موس' },
  NO4001: { nb: 'Porsgrunn', ar: 'بورسغرون' },
  NO1804: { nb: 'Bodø', ar: 'بودو' },
  NO4203: { nb: 'Arendal', ar: 'أرندال' },
  NO3403: { nb: 'Hamar', ar: 'هامار' },
  NO3101: { nb: 'Halden', ar: 'هالدن' },
  NO3909: { nb: 'Larvik', ar: 'لارفيك' },
  NO3303: { nb: 'Kongsberg', ar: 'كونغسبيرغ' },
  NO1506: { nb: 'Molde', ar: 'مولده' },
  NO5503: { nb: 'Harstad', ar: 'هارستاد' },
  NO3407: { nb: 'Gjøvik', ar: 'يوفيك' },
  NO3405: { nb: 'Lillehammer', ar: 'ليلهامر' },
  NO5601: { nb: 'Alta', ar: 'ألتا' },
  NO1806: { nb: 'Narvik', ar: 'نارفيك' },
  NO3205: { nb: 'Lillestrøm', ar: 'ليلستروم' },
  'SE-STO': { nb: 'Stockholm', ar: 'ستوكهولم' },
  'SE-GOT': { nb: 'Göteborg', ar: 'غوتنبرغ' },
  'SE-MAL': { nb: 'Malmö', ar: 'مالمو' },
  'DK-CPH': { nb: 'København', ar: 'كوبنهاغن' },
  'FI-HEL': { nb: 'Helsinki', ar: 'هلسنكي' },
  'IS-REK': { nb: 'Reykjavik', ar: 'ريكيافيك' },
  'GB-LON': { nb: 'London', ar: 'لندن' },
  'IE-DUB': { nb: 'Dublin', ar: 'دبلن' },
  'FR-PAR': { nb: 'Paris', ar: 'باريس' },
  'FR-LYO': { nb: 'Lyon', ar: 'ليون' },
  'NL-AMS': { nb: 'Amsterdam', ar: 'أمستردام' },
  'BE-BRU': { nb: 'Brussel', ar: 'بروكسل' },
  'LU-LUX': { nb: 'Luxembourg', ar: 'لوكسمبورغ' },
  'DE-BER': { nb: 'Berlin', ar: 'برلين' },
  'DE-HAM': { nb: 'Hamburg', ar: 'هامبورغ' },
  'DE-CGN': { nb: 'Köln', ar: 'كولونيا' },
  'DE-MUC': { nb: 'München', ar: 'ميونخ' },
  'AT-VIE': { nb: 'Wien', ar: 'فيينا' },
  'CH-BER': { nb: 'Bern', ar: 'برن' },
  'CH-ZRH': { nb: 'Zürich', ar: 'زيورخ' },
  'PL-WAW': { nb: 'Warszawa', ar: 'وارسو' },
  'CZ-PRG': { nb: 'Praha', ar: 'براغ' },
  'SK-BTS': { nb: 'Bratislava', ar: 'براتيسلافا' },
  'HU-BUD': { nb: 'Budapest', ar: 'بودابست' },
  'ES-MAD': { nb: 'Madrid', ar: 'مدريد' },
  'PT-LIS': { nb: 'Lisboa', ar: 'لشبونة' },
  'IT-ROM': { nb: 'Roma', ar: 'روما' },
  'IT-MIL': { nb: 'Milano', ar: 'ميلانو' },
  'GR-ATH': { nb: 'Athen', ar: 'أثينا' },
  'RO-BUH': { nb: 'București', ar: 'بوخارست' },
  'BG-SOF': { nb: 'Sofia', ar: 'صوفيا' },
  'BA-SJJ': { nb: 'Sarajevo', ar: 'سراييفو' },
  'RS-BEG': { nb: 'Beograd', ar: 'بلغراد' },
  'AL-TIA': { nb: 'Tirana', ar: 'تيرانا' },
  'TR-IST': { nb: 'Istanbul', ar: 'إسطنبول' },
  'TR-ANK': { nb: 'Ankara', ar: 'أنقرة' },
  'TR-IZM': { nb: 'Izmir', ar: 'إزمير' },
};

export function getLocalizedCountryName(country: string, lang: LangKey): string {
  return COUNTRY_NAMES[country]?.[lang] ?? country;
}

export function getLocalizedCityName(
  city: Pick<CityOption, 'id' | 'name'>,
  lang: LangKey,
): string {
  if (lang === 'tr') return city.name;
  return CITY_NAMES[city.id]?.[lang] ?? city.name;
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function findNearestCity(
  lat: number,
  lon: number,
  pool: CityOption[] = cachedAllCities ?? CITIES,
): { city: CityOption; distanceKm: number } {
  let best = pool[0]!;
  let bestDist = Infinity;
  for (const city of pool) {
    const d = haversineKm(lat, lon, city.lat, city.lon);
    if (d < bestDist) {
      bestDist = d;
      best = city;
    }
  }
  return { city: best, distanceKm: Math.round(bestDist) };
}

export async function findNearestCityAsync(
  lat: number,
  lon: number,
): Promise<{ city: CityOption; distanceKm: number }> {
  const all = await loadAllCities();
  return findNearestCity(lat, lon, all);
}
