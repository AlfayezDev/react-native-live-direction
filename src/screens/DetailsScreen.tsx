import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card, Row } from '../components/Layout';
import { Text } from '../components/Text';
import { useI18n } from '../i18n/I18nProvider';
import { colors, radius, spacing } from '../theme';

const items = [
  { key: 'details.item.notebook', qty: 2, price: 45 },
  { key: 'details.item.lamp', qty: 1, price: 189 },
  { key: 'details.item.mug', qty: 3, price: 35 },
] as const;

export function DetailsScreen() {
  const insets = useSafeAreaInsets();
  const { t, isRTL, language, setLanguage } = useI18n();
  const total = items.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={{ padding: spacing.xl, paddingBottom: insets.bottom + spacing.xxl }}>
        <Row>
          <Text style={styles.title}>{t('details.order', { id: '1042' })}</Text>
          <View style={styles.status}>
            <Text style={styles.statusText}>{t('details.status')}</Text>
          </View>
        </Row>
        <Text style={styles.body}>{t('details.body')}</Text>

        <Text style={styles.sectionTitle}>{t('details.items')}</Text>
        <Card style={{ gap: spacing.md }}>
          {items.map((item, index) => (
            <View key={item.key}>
              {index > 0 && <View style={styles.divider} />}
              <Row style={{ paddingTop: index > 0 ? spacing.md : 0 }}>
                <View style={{ gap: 2 }}>
                  <Text style={styles.itemName}>{t(item.key)}</Text>
                  <Text style={styles.muted}>{t('details.quantity', { count: item.qty })}</Text>
                </View>
                <Text style={styles.price}>{`${item.qty * item.price} SAR`}</Text>
              </Row>
            </View>
          ))}
        </Card>

        <Card style={[styles.totalCard, { marginTop: spacing.md }]}>
          <Row>
            <Text style={styles.totalLabel}>{t('details.total')}</Text>
            <Text style={styles.totalValue}>{`${total} SAR`}</Text>
          </Row>
        </Card>

        <Pressable
          style={styles.toggleButton}
          onPress={() => setLanguage(language === 'ar' ? 'en' : 'ar')}>
          <Text style={styles.toggleText}>{t('details.switchLanguage')}</Text>
        </Pressable>

        <View style={styles.backRow}>
          <Ionicons name={isRTL ? 'arrow-forward' : 'arrow-back'} size={16} color={colors.accent} />
          <Text style={styles.backText}>{t('common.back')}</Text>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  title: { fontSize: 24, fontWeight: '700', color: colors.ink },
  status: {
    backgroundColor: colors.accentSoft,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  statusText: { fontSize: 12, color: colors.accent },
  body: { fontSize: 14, lineHeight: 22, color: colors.muted, marginTop: spacing.sm },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  divider: { height: 1, backgroundColor: colors.line },
  itemName: { fontSize: 15, fontWeight: '500', color: colors.ink },
  muted: { fontSize: 12, color: colors.muted },
  price: { fontSize: 14, fontWeight: '600', color: colors.ink, writingDirection: 'ltr' },
  totalCard: { backgroundColor: colors.surfaceAlt, borderColor: colors.surfaceAlt },
  totalLabel: { fontSize: 15, fontWeight: '600', color: colors.ink },
  totalValue: { fontSize: 18, fontWeight: '700', color: colors.ink, writingDirection: 'ltr' },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    marginTop: spacing.xl,
  },
  backText: { fontSize: 14, color: colors.accent },
  toggleButton: {
    marginTop: spacing.lg,
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: radius.button,
    paddingVertical: 14,
    alignItems: 'center',
  },
  toggleText: { fontSize: 14, fontWeight: '600', color: colors.accent },
});
