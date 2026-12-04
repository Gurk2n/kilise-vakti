import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../i18n/LanguageContext';
import { colors } from '../theme';
import type { Church, Coordinates } from '../types';

export function ChurchMap({
  churches: _churches,
  origin: _origin,
  originTitle: _originTitle,
  onSelect: _onSelect,
}: {
  churches: Church[];
  origin: Coordinates | null;
  originTitle: string;
  onSelect: (church: Church) => void;
}) {
  const { t } = useLanguage();
  return (
    <View style={styles.fallback}>
      <Text style={styles.text}>{t('mapWebOnly')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  fallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  text: {
    color: colors.textMuted,
    textAlign: 'center',
    fontSize: 15,
  },
});
