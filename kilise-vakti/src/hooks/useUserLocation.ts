import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

import type { Coordinates } from '../types';

export function useUserLocation() {
  const [location, setLocation] = useState<Coordinates | null>(null);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!active) return;
      if (permission.status !== 'granted') {
        setPermissionGranted(false);
        setLocation(null);
        return;
      }
      setPermissionGranted(true);
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      if (!active) return;
      setLocation({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
    }

    load().catch(() => {
      if (!active) return;
      setPermissionGranted(false);
      setLocation(null);
    });

    return () => {
      active = false;
    };
  }, []);

  return { location, permissionGranted };
}
