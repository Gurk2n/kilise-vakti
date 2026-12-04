import type { Church, Coordinates } from '../types';

export const NEARBY_RADIUS_KM = 30;

export function distanceKm(from: Coordinates, to: Coordinates) {
  const earthRadiusKm = 6371;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const latitudeDelta = toRadians(to.latitude - from.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);
  const a =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(longitudeDelta / 2) ** 2;
  return 2 * earthRadiusKm * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function withDistances(churches: Church[], origin: Coordinates | null): Church[] {
  return churches
    .map((church) => {
      if (origin == null || church.latitude == null || church.longitude == null) {
        return { ...church, distanceKm: null };
      }
      return {
        ...church,
        distanceKm: distanceKm(origin, {
          latitude: church.latitude,
          longitude: church.longitude,
        }),
      };
    })
    .sort((left, right) => {
      if (left.distanceKm == null && right.distanceKm == null) {
        return left.name.localeCompare(right.name);
      }
      if (left.distanceKm == null) return 1;
      if (right.distanceKm == null) return -1;
      return left.distanceKm - right.distanceKm;
    });
}

export function churchesForHome(churches: Church[], origin: Coordinates | null) {
  const ranked = withDistances(churches, origin);
  if (origin == null) {
    return { items: ranked, mode: 'all' as const };
  }
  const nearby = ranked.filter(
    (church) => church.distanceKm != null && church.distanceKm <= NEARBY_RADIUS_KM,
  );
  if (nearby.length === 0) {
    return { items: ranked, mode: 'all' as const };
  }
  return { items: nearby, mode: 'nearby' as const };
}

export function formatDistance(km: number) {
  if (km < 10) return km.toFixed(1);
  return Math.round(km).toString();
}

export function mapRegion(churches: Church[], origin: Coordinates | null) {
  if (origin) {
    return {
      ...origin,
      latitudeDelta: 0.18,
      longitudeDelta: 0.18,
    };
  }

  const first = churches.find((church) => church.latitude != null && church.longitude != null);
  if (first?.latitude != null && first.longitude != null) {
    return {
      latitude: first.latitude,
      longitude: first.longitude,
      latitudeDelta: 0.4,
      longitudeDelta: 0.4,
    };
  }

  return {
    latitude: 41.0082,
    longitude: 28.9784,
    latitudeDelta: 0.4,
    longitudeDelta: 0.4,
  };
}
