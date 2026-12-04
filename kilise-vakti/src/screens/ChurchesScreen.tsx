import { useState } from 'react';
import { FlatList, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { ChurchMap } from '../components/ChurchMap';
import { ChurchRow } from '../components/ChurchRow';
import { useLanguage } from '../i18n/LanguageContext';
import { withDistances } from '../lib/geo';
import { isSupabaseConfigured } from '../lib/supabase';
import { colors, spacing } from '../theme';
import type { Church, Coordinates } from '../types';

export function ChurchesScreen({
  churches,
  loading,
  error,
  location,
  onSelectChurch,
  onRetry,
}: {
  churches: Church[];
  loading: boolean;
  error: string | null;
  location: Coordinates | null;
  onSelectChurch: (church: Church) => void;
  onRetry: () => void;
}) {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'list' | 'map'>('list');
  const ranked = withDistances(churches, location);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{t('tabChurches')}</Text>
      <View style={styles.switcher}>
        {(['list', 'map'] as const).map((item) => {
          const active = mode === item;
          return (
            <Pressable
              key={item}
              onPress={() => setMode(item)}
              style={[styles.switch, active && styles.switchActive]}
            >
              <Text style={[styles.switchText, active && styles.switchTextActive]}>
                {t(item)}
              </Text>
            </Pressable>
          );
        })}
        <Pressable onPress={onRetry} style={styles.refresh}>
          <Text style={styles.refreshText}>{t('retry')}</Text>
        </Pressable>
      </View>

      {error ? (
        <Text style={styles.error}>
          {error === 'SUPABASE_URL_MISSING' || !isSupabaseConfigured()
            ? t('connectionMissing')
            : error}
        </Text>
      ) : null}
      {loading ? <Text style={styles.note}>{t('loading')}</Text> : null}

      {mode === 'map' ? (
        <View style={styles.mapWrap}>
          <ChurchMap
            churches={ranked}
            origin={location}
            originTitle={t('yourLocation')}
            onSelect={onSelectChurch}
          />
        </View>
      ) : (
        <FlatList
          data={ranked}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          ListEmptyComponent={
            !loading && !error ? <Text style={styles.note}>{t('noChurches')}</Text> : undefined
          }
          renderItem={({ item }) => <ChurchRow church={item} onPress={onSelectChurch} />}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? 36 : 60,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '600',
    paddingHorizontal: spacing.screen,
  },
  switcher: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: spacing.screen,
    paddingVertical: 14,
  },
  switch: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    backgroundColor: colors.surface,
  },
  switchActive: {
    backgroundColor: colors.gold,
  },
  switchText: {
    color: colors.text,
    fontSize: 14,
  },
  switchTextActive: {
    color: colors.background,
    fontWeight: '700',
  },
  refresh: {
    marginLeft: 'auto',
  },
  refreshText: {
    color: colors.gold,
  },
  mapWrap: {
    flex: 1,
    marginHorizontal: spacing.screen,
    marginBottom: 12,
    borderRadius: 24,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.line,
  },
  list: {
    paddingHorizontal: spacing.screen,
    paddingBottom: 16,
    gap: 10,
  },
  note: {
    color: colors.textMuted,
    paddingHorizontal: spacing.screen,
    paddingBottom: 8,
  },
  error: {
    color: colors.danger,
    paddingHorizontal: spacing.screen,
    paddingBottom: 8,
    lineHeight: 20,
  },
});
