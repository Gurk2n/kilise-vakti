import { Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ChurchRow } from '../components/ChurchRow';
import { CountdownCard } from '../components/CountdownCard';
import { GospelCard } from '../components/GospelCard';
import { useLanguage } from '../i18n/LanguageContext';
import { churchesForHome } from '../lib/geo';
import { isSupabaseConfigured } from '../lib/supabase';
import { colors, spacing } from '../theme';
import type { Church, Coordinates } from '../types';

export function HomeScreen({
  churches,
  loading,
  error,
  location,
  permissionGranted,
  onSelectChurch,
  onRetry,
}: {
  churches: Church[];
  loading: boolean;
  error: string | null;
  location: Coordinates | null;
  permissionGranted: boolean | null;
  onSelectChurch: (church: Church) => void;
  onRetry: () => void;
}) {
  const { locale, t } = useLanguage();
  const presented = churchesForHome(churches, location);
  const date = new Date().toLocaleDateString(locale === 'tr' ? 'tr-TR' : 'en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.kicker}>{t('appName')}</Text>
      <Text style={styles.date}>{date}</Text>
      <CountdownCard />
      <GospelCard />
      <View style={styles.sectionHeader}>
        <Text style={styles.section}>
          {presented.mode === 'nearby' ? t('nearbyTitle') : t('allChurchesTitle')}
        </Text>
        <Pressable onPress={onRetry}>
          <Text style={styles.retry}>{t('retry')}</Text>
        </Pressable>
      </View>
      {permissionGranted === false ? <Text style={styles.note}>{t('locationDenied')}</Text> : null}
      {error ? (
        <Text style={styles.error}>
          {error === 'SUPABASE_URL_MISSING' || !isSupabaseConfigured()
            ? t('connectionMissing')
            : error}
        </Text>
      ) : null}
      {loading ? <Text style={styles.note}>{t('loading')}</Text> : null}
      {!loading && presented.items.length === 0 && !error ? (
        <Text style={styles.note}>{t('noChurches')}</Text>
      ) : null}
      <View style={styles.list}>
        {presented.items.map((church) => (
          <ChurchRow key={String(church.id)} church={church} onPress={onSelectChurch} />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: Platform.OS === 'android' ? 36 : 60,
    paddingHorizontal: spacing.screen,
    paddingBottom: 24,
    gap: 16,
  },
  kicker: {
    color: colors.gold,
    fontSize: 13,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  date: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '600',
    textTransform: 'capitalize',
    marginTop: -8,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  section: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '600',
  },
  retry: {
    color: colors.gold,
    fontSize: 14,
  },
  note: {
    color: colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
  },
  error: {
    color: colors.danger,
    fontSize: 14,
    lineHeight: 20,
  },
  list: {
    gap: 10,
  },
});
