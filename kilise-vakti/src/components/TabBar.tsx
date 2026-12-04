import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Church, Clock3, Settings } from 'lucide-react-native';

import { useLanguage } from '../i18n/LanguageContext';
import { colors } from '../theme';

export type AppTab = 'home' | 'churches' | 'settings';

const TABS: { id: AppTab; label: 'tabHome' | 'tabChurches' | 'tabSettings' }[] = [
  { id: 'home', label: 'tabHome' },
  { id: 'churches', label: 'tabChurches' },
  { id: 'settings', label: 'tabSettings' },
];

export function TabBar({ tab, onChange }: { tab: AppTab; onChange: (tab: AppTab) => void }) {
  const { t } = useLanguage();

  return (
    <View style={styles.bar}>
      {TABS.map((item) => {
        const active = item.id === tab;
        const color = active ? colors.gold : colors.textMuted;
        return (
          <Pressable key={item.id} onPress={() => onChange(item.id)} style={styles.tab}>
            {item.id === 'home' ? <Clock3 color={color} size={22} /> : null}
            {item.id === 'churches' ? <Church color={color} size={22} /> : null}
            {item.id === 'settings' ? <Settings color={color} size={22} /> : null}
            <Text style={[styles.label, active && styles.labelActive]}>{t(item.label)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: '#0B1220',
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 8,
    paddingBottom: 18,
    paddingHorizontal: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
  },
  label: {
    color: colors.textMuted,
    fontSize: 12,
  },
  labelActive: {
    color: colors.gold,
  },
});
