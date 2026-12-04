import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../i18n/LanguageContext';
import { formatClock, getNextOffice, OFFICES, padTime, splitRemaining } from '../lib/liturgy';
import { colors } from '../theme';

export function CountdownCard() {
  const { t } = useLanguage();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const next = getNextOffice(now);
  const remaining = splitRemaining(next.remainingMs);
  const office = OFFICES.find((item) => item.id === next.id) ?? OFFICES[0];

  return (
    <View style={styles.card}>
      <Text style={styles.kicker}>{t('nextOffice')}</Text>
      <Text style={styles.name}>{t(next.id)}</Text>
      <Text style={styles.hour}>{formatClock(office.hour, office.minute)}</Text>
      <View style={styles.clockRow}>
        <TimeUnit value={padTime(remaining.hours)} label={t('hours')} />
        <Text style={styles.colon}>:</Text>
        <TimeUnit value={padTime(remaining.minutes)} label={t('minutes')} />
        <Text style={styles.colon}>:</Text>
        <TimeUnit value={padTime(remaining.seconds)} label={t('seconds')} />
      </View>
      <View style={styles.strip}>
        {OFFICES.map((item) => {
          const active = item.id === next.id;
          return (
            <View key={item.id} style={[styles.chip, active && styles.chipActive]}>
              <Text style={[styles.chipTime, active && styles.chipTimeActive]}>
                {formatClock(item.hour, item.minute)}
              </Text>
              <Text style={[styles.chipLabel, active && styles.chipLabelActive]} numberOfLines={1}>
                {t(item.id)}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

function TimeUnit({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.unit}>
      <Text style={styles.unitValue}>{value}</Text>
      <Text style={styles.unitLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 28,
    borderWidth: 1,
    borderColor: colors.goldMuted,
    padding: 22,
    gap: 6,
  },
  kicker: {
    color: colors.gold,
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  name: {
    color: colors.text,
    fontSize: 28,
    fontWeight: '600',
  },
  hour: {
    color: colors.textMuted,
    fontSize: 16,
  },
  clockRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 14,
  },
  unit: {
    minWidth: 72,
    alignItems: 'center',
  },
  unitValue: {
    color: colors.gold,
    fontSize: 40,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  unitLabel: {
    color: colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  colon: {
    color: colors.gold,
    fontSize: 36,
    lineHeight: 46,
    marginHorizontal: 2,
  },
  strip: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 18,
  },
  chip: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 2,
    backgroundColor: colors.background,
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: colors.goldMuted,
  },
  chipTime: {
    color: colors.textMuted,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
  },
  chipTimeActive: {
    color: colors.gold,
  },
  chipLabel: {
    color: colors.textMuted,
    fontSize: 9,
    marginTop: 2,
  },
  chipLabelActive: {
    color: colors.text,
  },
});
