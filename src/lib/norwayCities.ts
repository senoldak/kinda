export interface CityOption {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  timeZone: string;
}

export const DEFAULT_CITY_ID = 'NO0301';

export const CITIES: CityOption[] = [
  // Norveç
  { id: 'NO0301', name: 'Oslo', country: 'Norveç', lat: 59.9139, lon: 10.7522, timeZone: 'Europe/Oslo' },
  { id: 'NO4601', name: 'Bergen', country: 'Norveç', lat: 60.3913, lon: 5.3221, timeZone: 'Europe/Oslo' },
  { id: 'NO5001', name: 'Trondheim', country: 'Norveç', lat: 63.4305, lon: 10.3951, timeZone: 'Europe/Oslo' },
  { id: 'NO1103', name: 'Stavanger', country: 'Norveç', lat: 58.97, lon: 5.7331, timeZone: 'Europe/Oslo' },
  { id: 'NO3301', name: 'Drammen', country: 'Norveç', lat: 59.744, lon: 10.2045, timeZone: 'Europe/Oslo' },
  { id: 'NO4204', name: 'Kristiansand', country: 'Norveç', lat: 58.1467, lon: 7.9956, timeZone: 'Europe/Oslo' },
  { id: 'NO5501', name: 'Tromsø', country: 'Norveç', lat: 69.6492, lon: 18.9553, timeZone: 'Europe/Oslo' },
  { id: 'NO1804', name: 'Bodø', country: 'Norveç', lat: 67.2804, lon: 14.4049, timeZone: 'Europe/Oslo' },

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

export function getCityById(id: string | undefined): CityOption {
  return CITIES.find((c) => c.id === id) ?? CITIES[0]!;
}
