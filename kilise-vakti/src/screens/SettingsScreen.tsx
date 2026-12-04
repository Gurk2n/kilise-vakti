import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../i18n/LanguageContext';
import type { Locale } from '../i18n/translations';
import { isSupabaseConfigured } from '../lib/supabase';
import { colors, spacing } from '../theme';

const LOCALES: { id: Locale; label: 'turkish' | 'english' }[] = [
  { id: 'tr', label: 'turkish' },
  { id: 'en', label: 'english' },
];

export function SettingsScreen() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{t('tabSettings')}</Text>

      <Text style={styles.label}>{t('settingsLanguage')}</Text>
      <View style={styles.row}>
        {LOCALES.map((item) => {
          const active = locale === item.id;
          return (
            <Pressable
              key={item.id}
              onPress={() => setLocale(item.id)}
              style={[styles.choice, active && styles.choiceActive]}
            >
              <Text style={[styles.choiceText, active && styles.choiceTextActive]}>{t(item.label)}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>{t('connection')}</Text>
      <View style={styles.card}>
        <Text style={styles.body}>
          {isSupabaseConfigured() ? t('connectionOk') : t('connectionMissing')}
        </Text>
      </View>

      <Text style={styles.label}>{t('about')}</Text>
      <View style={styles.card}>
        <Text style={styles.body}>{t('aboutBody')}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: Platform.OS === 'android' ? 36 : 60,
    paddingHorizontal: spacing.screen,
    gap: 8,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '600',
    marginBottom: 12,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginTop: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  choice: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: colors.surface,
  },
  choiceActive: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  choiceText: {
    color: colors.text,
    fontSize: 16,
  },
  choiceTextActive: {
    color: colors.background,
    fontWeight: '700',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
  },
  body: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 22,
  },
});
