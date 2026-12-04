import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MapPin } from 'lucide-react-native';

import { useLanguage } from '../i18n/LanguageContext';
import { formatDistance } from '../lib/geo';
import { colors } from '../theme';
import type { Church } from '../types';

export function ChurchRow({ church, onPress }: { church: Church; onPress: (church: Church) => void }) {
  const { t } = useLanguage();

  return (
    <Pressable onPress={() => onPress(church)} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
      <View style={styles.icon}>
        <MapPin color={colors.gold} size={18} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.name}>{church.name}</Text>
        <Text style={styles.meta} numberOfLines={1}>
          {church.denomination || t('unknownDenomination')}
        </Text>
      </View>
      {church.distanceKm != null ? (
        <Text style={styles.distance}>
          {formatDistance(church.distanceKm)} {t('km')}
        </Text>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 14,
  },
  pressed: {
    opacity: 0.75,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.goldMuted,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  name: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '600',
  },
  meta: {
    color: colors.textMuted,
    fontSize: 13,
  },
  distance: {
    color: colors.gold,
    fontSize: 13,
    fontVariant: ['tabular-nums'],
  },
});
