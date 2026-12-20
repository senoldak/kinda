export interface NorwayCity {
  id: string;
  name: string;
  lat: number;
  lon: number;
}

export const DEFAULT_CITY_ID = 'NO0301';

export const NORWAY_CITIES: NorwayCity[] = [
  { id: 'NO0301', name: 'Oslo', lat: 59.9139, lon: 10.7522 },
  { id: 'NO4601', name: 'Bergen', lat: 60.3913, lon: 5.3221 },
  { id: 'NO5001', name: 'Trondheim', lat: 63.4305, lon: 10.3951 },
  { id: 'NO1103', name: 'Stavanger', lat: 58.97, lon: 5.7331 },
  { id: 'NO3301', name: 'Drammen', lat: 59.744, lon: 10.2045 },
  { id: 'NO3107', name: 'Fredrikstad', lat: 59.2181, lon: 10.9298 },
  { id: 'NO4204', name: 'Kristiansand', lat: 58.1467, lon: 7.9956 },
  { id: 'NO5501', name: 'Tromsø', lat: 69.6492, lon: 18.9553 },
  { id: 'NO1108', name: 'Sandnes', lat: 58.8524, lon: 5.7352 },
  { id: 'NO3105', name: 'Sarpsborg', lat: 59.2839, lon: 11.1096 },
  { id: 'NO4003', name: 'Skien', lat: 59.2096, lon: 9.609 },
  { id: 'NO1508', name: 'Ålesund', lat: 62.4722, lon: 6.1495 },
  { id: 'NO3907', name: 'Sandefjord', lat: 59.1312, lon: 10.2167 },
  { id: 'NO1106', name: 'Haugesund', lat: 59.4138, lon: 5.268 },
  { id: 'NO3905', name: 'Tønsberg', lat: 59.2675, lon: 10.4076 },
  { id: 'NO3103', name: 'Moss', lat: 59.434, lon: 10.6577 },
  { id: 'NO4001', name: 'Porsgrunn', lat: 59.1405, lon: 9.6561 },
  { id: 'NO1804', name: 'Bodø', lat: 67.2804, lon: 14.4049 },
  { id: 'NO4203', name: 'Arendal', lat: 58.4618, lon: 8.7725 },
  { id: 'NO3403', name: 'Hamar', lat: 60.7945, lon: 11.068 },
  { id: 'NO3101', name: 'Halden', lat: 59.1248, lon: 11.3875 },
  { id: 'NO3909', name: 'Larvik', lat: 59.0533, lon: 10.0352 },
  { id: 'NO3303', name: 'Kongsberg', lat: 59.6689, lon: 9.6502 },
  { id: 'NO1506', name: 'Molde', lat: 62.7375, lon: 7.1591 },
  { id: 'NO5503', name: 'Harstad', lat: 68.7983, lon: 16.5417 },
  { id: 'NO3407', name: 'Gjøvik', lat: 60.7957, lon: 10.6915 },
  { id: 'NO3405', name: 'Lillehammer', lat: 61.1153, lon: 10.4662 },
  { id: 'NO5601', name: 'Alta', lat: 69.9689, lon: 23.2716 },
  { id: 'NO1806', name: 'Narvik', lat: 68.4385, lon: 17.4273 },
  { id: 'NO3205', name: 'Lillestrøm', lat: 59.9559, lon: 11.0504 },
];

export function getCityById(id: string | undefined): NorwayCity {
  return NORWAY_CITIES.find((c) => c.id === id) ?? NORWAY_CITIES[0]!;
}
