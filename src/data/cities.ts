import { CityId } from '../types';

export interface CityInfo {
  id: CityId;
  name: string;
  country: string;
  flag: string;
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

export const CITIES: CityInfo[] = [
  {
    id: 'rabat',
    name: 'Rabat',
    country: 'Morocco',
    flag: '🇲🇦',
    latitude: 34.0209,
    longitude: -6.8416,
    latitudeDelta: 0.045,
    longitudeDelta: 0.045,
  },
  {
    id: 'new_york',
    name: 'New York',
    country: 'USA',
    flag: '🇺🇸',
    latitude: 40.7128,
    longitude: -74.006,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  },
  {
    id: 'san_francisco',
    name: 'San Francisco',
    country: 'USA',
    flag: '🇺🇸',
    latitude: 37.7749,
    longitude: -122.4194,
    latitudeDelta: 0.06,
    longitudeDelta: 0.06,
  },
  {
    id: 'bangkok',
    name: 'Bangkok',
    country: 'Thailand',
    flag: '🇹🇭',
    latitude: 13.7563,
    longitude: 100.5018,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  },
  {
    id: 'london',
    name: 'London',
    country: 'UK',
    flag: '🇬🇧',
    latitude: 51.5074,
    longitude: -0.1278,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    flag: '🇫🇷',
    latitude: 48.8566,
    longitude: 2.3522,
    latitudeDelta: 0.06,
    longitudeDelta: 0.06,
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    flag: '🇯🇵',
    latitude: 35.6762,
    longitude: 139.6503,
    latitudeDelta: 0.1,
    longitudeDelta: 0.1,
  },
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'UAE',
    flag: '🇦🇪',
    latitude: 25.2048,
    longitude: 55.2708,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  },
  {
    id: 'singapore',
    name: 'Singapore',
    country: 'Singapore',
    flag: '🇸🇬',
    latitude: 1.3521,
    longitude: 103.8198,
    latitudeDelta: 0.06,
    longitudeDelta: 0.06,
  },
  {
    id: 'barcelona',
    name: 'Barcelona',
    country: 'Spain',
    flag: '🇪🇸',
    latitude: 41.3851,
    longitude: 2.1734,
    latitudeDelta: 0.06,
    longitudeDelta: 0.06,
  },
  {
    id: 'rome',
    name: 'Rome',
    country: 'Italy',
    flag: '🇮🇹',
    latitude: 41.9028,
    longitude: 12.4964,
    latitudeDelta: 0.06,
    longitudeDelta: 0.06,
  },
  {
    id: 'istanbul',
    name: 'Istanbul',
    country: 'Türkiye',
    flag: '🇹🇷',
    latitude: 41.0082,
    longitude: 28.9784,
    latitudeDelta: 0.08,
    longitudeDelta: 0.08,
  },
];

export const CITY_MAP: Record<CityId, CityInfo> = Object.fromEntries(
  CITIES.map((c) => [c.id, c])
) as Record<CityId, CityInfo>;

export function getCityLabel(cityId: CityId): string {
  const city = CITY_MAP[cityId];
  return city ? `${city.flag} ${city.name}` : cityId;
}

export function getCityRegion(cityId: CityId) {
  const city = CITY_MAP[cityId];
  return {
    latitude: city.latitude,
    longitude: city.longitude,
    latitudeDelta: city.latitudeDelta,
    longitudeDelta: city.longitudeDelta,
  };
}

// Backward-compatible export
export const RABAT_REGION = getCityRegion('rabat');
