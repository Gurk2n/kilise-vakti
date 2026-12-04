import { StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

import { mapRegion } from '../lib/geo';
import { colors } from '../theme';
import type { Church, Coordinates } from '../types';

export function ChurchMap({
  churches,
  origin,
  originTitle,
  onSelect,
}: {
  churches: Church[];
  origin: Coordinates | null;
  originTitle: string;
  onSelect: (church: Church) => void;
}) {
  const region = mapRegion(churches, origin);
  const mapKey = origin
    ? `origin-${origin.latitude.toFixed(2)}-${origin.longitude.toFixed(2)}`
    : `churches-${churches.length}`;

  return (
    <MapView key={mapKey} style={styles.map} initialRegion={region} userInterfaceStyle="dark">
      {origin ? <Marker coordinate={origin} pinColor={colors.userPin} title={originTitle} /> : null}
      {churches.map((church) =>
        church.latitude != null && church.longitude != null ? (
          <Marker
            key={String(church.id)}
            coordinate={{ latitude: church.latitude, longitude: church.longitude }}
            pinColor={colors.gold}
            title={church.name}
            description={church.address}
            onPress={() => onSelect(church)}
          />
        ) : null,
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
