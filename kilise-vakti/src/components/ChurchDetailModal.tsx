import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useLanguage } from '../i18n/LanguageContext';
import type { TranslationKey } from '../i18n/translations';
import { addMassSchedule, fetchMassSchedules } from '../lib/churches';
import { colors } from '../theme';
import type { Church, MassSchedule } from '../types';

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;
const DAYS = [0, 1, 2, 3, 4, 5, 6] as const;

export function ChurchDetailModal({
  church,
  onClose,
}: {
  church: Church | null;
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const [schedules, setSchedules] = useState<MassSchedule[]>([]);
  const [loading, setLoading] = useState(false);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [noticeTone, setNoticeTone] = useState<'success' | 'danger'>('success');

  useEffect(() => {
    if (!church) return;
    let active = true;
    const churchId = church.id;

    async function load() {
      setLoading(true);
      setNotice(null);
      setTime('');
      setDay(0);
      try {
        const rows = await fetchMassSchedules(churchId);
        if (active) setSchedules(rows);
      } catch (caught) {
        if (active) {
          setSchedules([]);
          setNoticeTone('danger');
          setNotice(caught instanceof Error ? caught.message : t('errorGeneric'));
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, [church, t]);

  async function save() {
    if (!church) return;
    if (!TIME_PATTERN.test(time.trim())) {
      setNoticeTone('danger');
      setNotice(t('invalidTime'));
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      await addMassSchedule({ churchId: church.id, dayOfWeek: day, time: time.trim() });
      setSchedules(await fetchMassSchedules(church.id));
      setTime('');
      setNoticeTone('success');
      setNotice(t('saved'));
    } catch (caught) {
      setNoticeTone('danger');
      setNotice(caught instanceof Error ? caught.message : t('errorGeneric'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Modal visible={church != null} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.sheetWrap}>
          <View style={styles.sheet}>
            <View style={styles.handle} />
            <View style={styles.header}>
              <View style={styles.headerCopy}>
                <Text style={styles.name}>{church?.name}</Text>
                <Text style={styles.denomination}>{church?.denomination || t('unknownDenomination')}</Text>
              </View>
              <Pressable onPress={onClose} hitSlop={12}>
                <Text style={styles.close}>×</Text>
              </Pressable>
            </View>

            <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
              <Text style={styles.label}>{t('address')}</Text>
              <Text style={styles.body}>{church?.address || t('unknownAddress')}</Text>

              <Text style={styles.label}>{t('scheduleTitle')}</Text>
              {loading ? <ActivityIndicator color={colors.gold} /> : null}
              {!loading && schedules.length === 0 ? <Text style={styles.body}>{t('noSchedules')}</Text> : null}
              {schedules.map((schedule) => (
                <View key={schedule.id} style={styles.scheduleRow}>
                  <Text style={styles.scheduleDay}>{dayLabel(schedule, t)}</Text>
                  <Text style={styles.scheduleTime}>{schedule.time || '—'}</Text>
                </View>
              ))}

              <Text style={[styles.label, styles.formTitle]}>{t('addSchedule')}</Text>
              <Text style={styles.label}>{t('day')}</Text>
              <View style={styles.days}>
                {DAYS.map((value) => {
                  const selected = value === day;
                  return (
                    <Pressable
                      key={value}
                      onPress={() => setDay(value)}
                      style={[styles.dayChip, selected && styles.dayChipSelected]}
                    >
                      <Text style={[styles.dayText, selected && styles.dayTextSelected]}>
                        {t(`day${value}`)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
              <Text style={styles.label}>{t('time')}</Text>
              <TextInput
                value={time}
                onChangeText={setTime}
                placeholder="10:30"
                placeholderTextColor={colors.textMuted}
                keyboardType="numbers-and-punctuation"
                autoCapitalize="none"
                style={styles.input}
              />
              {notice ? (
                <Text style={[styles.notice, noticeTone === 'danger' ? styles.danger : styles.success]}>
                  {notice}
                </Text>
              ) : null}
              <Pressable onPress={() => void save()} disabled={saving} style={styles.save}>
                <Text style={styles.saveText}>{saving ? t('saving') : t('save')}</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

function dayLabel(schedule: MassSchedule, t: (key: TranslationKey) => string) {
  if (schedule.dayOfWeek == null) return schedule.dayRaw || '—';
  return t(`day${schedule.dayOfWeek}` as TranslationKey);
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(2, 6, 23, 0.72)',
  },
  sheetWrap: {
    maxHeight: '92%',
  },
  sheet: {
    backgroundColor: colors.background,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderTopWidth: 1,
    borderColor: colors.gold,
    paddingTop: 10,
    maxHeight: '100%',
  },
  handle: {
    alignSelf: 'center',
    width: 48,
    height: 4,
    borderRadius: 99,
    backgroundColor: colors.line,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    gap: 12,
  },
  headerCopy: {
    flex: 1,
    gap: 4,
  },
  name: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '600',
  },
  denomination: {
    color: colors.gold,
    fontSize: 14,
  },
  close: {
    color: colors.text,
    fontSize: 32,
    lineHeight: 34,
  },
  content: {
    padding: 20,
    gap: 8,
    paddingBottom: 36,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    marginTop: 10,
  },
  body: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 24,
  },
  scheduleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  scheduleDay: {
    color: colors.text,
    fontSize: 15,
  },
  scheduleTime: {
    color: colors.gold,
    fontSize: 15,
    fontVariant: ['tabular-nums'],
  },
  formTitle: {
    marginTop: 18,
  },
  days: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  dayChip: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dayChipSelected: {
    backgroundColor: colors.gold,
    borderColor: colors.gold,
  },
  dayText: {
    color: colors.text,
    fontSize: 13,
  },
  dayTextSelected: {
    color: colors.background,
    fontWeight: '700',
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    color: colors.text,
    fontSize: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: colors.surface,
  },
  notice: {
    fontSize: 14,
    lineHeight: 20,
  },
  danger: {
    color: colors.danger,
  },
  success: {
    color: colors.success,
  },
  save: {
    marginTop: 8,
    backgroundColor: colors.gold,
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 14,
  },
  saveText: {
    color: colors.background,
    fontSize: 16,
    fontWeight: '700',
  },
});
