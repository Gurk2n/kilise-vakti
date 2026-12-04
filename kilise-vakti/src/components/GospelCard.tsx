import { StyleSheet, Text, View } from 'react-native';
import { BookOpen } from 'lucide-react-native';

import { useLanguage } from '../i18n/LanguageContext';
import { gospelForDay } from '../lib/gospel';
import { colors } from '../theme';

export function GospelCard() {
  const { locale, t } = useLanguage();
  const verse = gospelForDay(new Date(), locale);

  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <BookOpen color={colors.gold} size={18} />
        <Text style={styles.title}>{t('gospelTitle')}</Text>
      </View>
      <Text style={styles.text}>{verse.text}</Text>
      <Text style={styles.reference}>{verse.reference}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: 24,
    padding: 20,
    gap: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  title: {
    color: colors.gold,
    fontSize: 14,
    letterSpacing: 0.4,
  },
  text: {
    color: colors.text,
    fontSize: 18,
    lineHeight: 28,
  },
  reference: {
    color: colors.textMuted,
    fontSize: 13,
  },
});
