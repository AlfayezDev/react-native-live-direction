import Ionicons from '@expo/vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card, Row } from '../components/Layout';
import { Text } from '../components/Text';
import { useI18n } from '../i18n/I18nProvider';
import type { RootStackParamList } from '../navigation/types';
import { colors, radius, spacing } from '../theme';

const storage = { used: 42, total: 100 };

export function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { t, language, isRTL } = useI18n();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        padding: spacing.xl,
        paddingTop: insets.top + spacing.md,
        paddingBottom: insets.bottom + spacing.xxl,
      }}>
      <Text style={styles.eyebrow}>{t('home.eyebrow')}</Text>
      <Text style={styles.title}>{t('home.greeting')}</Text>
      <Text style={styles.subtitle}>{t('home.subtitle')}</Text>

      <Card style={styles.planCard}>
        <Row>
          <View style={{ flex: 1, gap: spacing.xs }}>
            <Text style={styles.planName}>{t('home.plan')}</Text>
            <Text style={styles.muted}>
              {t('home.renew', {
                date: new Intl.DateTimeFormat(language === 'ar' ? 'ar-EG' : 'en-US', {
                  day: 'numeric',
                  month: 'long',
                }).format(new Date('2026-11-01')),
              })}
            </Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{language === 'ar' ? 'العربية' : 'English'}</Text>
          </View>
        </Row>

        <View style={styles.divider} />

        <Text style={styles.muted}>{t('home.storage')}</Text>
        <View style={styles.storageRow}>
          <Text style={styles.storageValue}>{`${storage.used} GB`}</Text>
          <Text style={styles.muted}>{t('home.of')}</Text>
          <Text style={styles.storageValue}>{`${storage.total} GB`}</Text>
        </View>
        <View style={styles.track}>
          <View style={[styles.fill, { width: `${storage.used}%` }]} />
        </View>
      </Card>

      <View style={styles.stats}>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>24</Text>
          <Text style={styles.muted}>{t('home.sessions')}</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.statValue}>128</Text>
          <Text style={styles.muted}>{t('home.items')}</Text>
        </Card>
      </View>

      <Card style={styles.list}>
        {(['home.profile', 'home.notifications', 'home.appearance'] as const).map((key, index) => (
          <View key={key}>
            {index > 0 && <View style={styles.listDivider} />}
            <Row style={styles.listRow}>
              <Text style={styles.listLabel}>{t(key)}</Text>
              <Ionicons name={isRTL ? 'chevron-back' : 'chevron-forward'} size={18} color={colors.faint} />
            </Row>
          </View>
        ))}
      </Card>

      <Pressable style={styles.button} onPress={() => navigation.navigate('Details')}>
        <Text style={styles.buttonText}>{t('home.openDetails')}</Text>
        <Ionicons name={isRTL ? 'arrow-back' : 'arrow-forward'} size={18} color={colors.white} />
      </Pressable>

      <Text style={styles.note}>{t('home.restartNote')}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.amber,
    marginBottom: spacing.sm,
  },
  title: { fontSize: 30, fontWeight: '700', color: colors.ink },
  subtitle: { fontSize: 15, color: colors.muted, marginTop: spacing.xs, marginBottom: spacing.xl },
  planCard: { gap: spacing.sm, backgroundColor: colors.accentSoft, borderColor: colors.accentSoft },
  planName: { fontSize: 18, fontWeight: '600', color: colors.accent },
  badge: {
    backgroundColor: colors.accent,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  badgeText: { color: colors.white, fontSize: 11 },
  divider: { height: 1, backgroundColor: '#C7DED8', marginVertical: spacing.md },
  storageRow: { flexDirection: 'row', alignItems: 'baseline', gap: spacing.sm, marginTop: 2 },
  storageValue: { fontSize: 20, fontWeight: '600', color: colors.ink },
  track: {
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: '#C7DED8',
    overflow: 'hidden',
    marginTop: spacing.sm,
  },
  fill: { height: '100%', backgroundColor: colors.accent },
  stats: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
  statCard: { flex: 1, gap: 2 },
  statValue: { fontSize: 24, fontWeight: '700', color: colors.ink },
  list: { marginTop: spacing.md, padding: 0 },
  listRow: { paddingHorizontal: spacing.lg, paddingVertical: spacing.lg },
  listDivider: { height: 1, backgroundColor: colors.line, marginHorizontal: spacing.lg },
  listLabel: { fontSize: 15, color: colors.ink },
  muted: { fontSize: 13, color: colors.muted },
  button: {
    marginTop: spacing.lg,
    backgroundColor: colors.accent,
    borderRadius: radius.button,
    paddingVertical: 16,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  buttonText: { color: colors.white, fontSize: 15, fontWeight: '600' },
  note: { marginTop: spacing.lg, fontSize: 12, color: colors.faint, textAlign: 'center' },
});
