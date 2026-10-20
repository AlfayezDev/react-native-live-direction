import { useState } from 'react';
import { ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Card, Row } from '../components/Layout';
import { Text } from '../components/Text';
import { useI18n } from '../i18n/I18nProvider';
import { matchingProjects } from '../i18n/plural';
import { colors, spacing } from '../theme';

const projects = [
  { key: 'explore.project.one', count: 12 },
  { key: 'explore.project.two', count: 8 },
  { key: 'explore.project.three', count: 5 },
  { key: 'explore.project.four', count: 3 },
] as const;

export function ExploreScreen() {
  const insets = useSafeAreaInsets();
  const { t, language, isRTL } = useI18n();
  const [query, setQuery] = useState('');

  const locale = language === 'ar' ? 'ar-EG' : 'en-US';
  const results = projects.filter((project) =>
    t(project.key).toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        padding: spacing.xl,
        paddingTop: insets.top + spacing.md,
        paddingBottom: insets.bottom + spacing.xxl,
      }}>
      <Text style={styles.eyebrow}>{t('explore.eyebrow')}</Text>
      <Text style={styles.title}>{t('explore.title')}</Text>
      <Text style={styles.subtitle}>{t('explore.subtitle')}</Text>

      <View style={styles.search}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder={t('explore.searchPlaceholder')}
          placeholderTextColor={colors.faint}
          style={[styles.input, { textAlign: isRTL ? 'right' : 'left' }]}
        />
      </View>

      <Card style={{ marginTop: spacing.lg, gap: spacing.xs }}>
        <Text style={styles.muted}>{t('explore.revenue')}</Text>
        <Text style={styles.amount}>
          {new Intl.NumberFormat(locale, {
            style: 'currency',
            currency: 'SAR',
            maximumFractionDigits: 0,
          }).format(1245)}
        </Text>
        <Text style={styles.muted}>
          {new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(
            new Date('2026-10-18')
          )}
        </Text>
      </Card>

      <Text style={styles.sectionTitle}>{t('explore.numbers')}</Text>
      <Card style={{ gap: spacing.md }}>
        <Row>
          <Text style={styles.muted}>{t('explore.latinDigits')}</Text>
          <Text style={styles.mono}>
            {new Intl.NumberFormat(locale, { numberingSystem: 'latn' }).format(1234567.89)}
          </Text>
        </Row>
        <View style={styles.divider} />
        <Row>
          <Text style={styles.muted}>{t('explore.arabicDigits')}</Text>
          <Text style={styles.mono}>
            {new Intl.NumberFormat('ar-EG', { numberingSystem: 'arabic' }).format(1234567.89)}
          </Text>
        </Row>
        <View style={styles.divider} />
        <Row>
          <Text style={styles.muted}>{t('explore.date')}</Text>
          <Text style={styles.mono}>
            {new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(
              new Date('2026-10-18')
            )}
          </Text>
        </Row>
      </Card>

      <Text style={styles.sectionTitle}>
        {results.length ? matchingProjects(results.length, language) : t('explore.empty')}
      </Text>
      <View style={{ gap: spacing.sm }}>
        {results.map((project) => (
          <Card key={project.key} style={styles.project}>
            <Text style={styles.projectTitle}>{t(project.key)}</Text>
            <Text style={styles.muted}>{matchingProjects(project.count, language)}</Text>
          </Card>
        ))}
      </View>

      <Text style={styles.hint}>{isRTL ? 'RTL' : 'LTR'}</Text>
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
  subtitle: { fontSize: 15, color: colors.muted, marginTop: spacing.xs, marginBottom: spacing.lg },
  search: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.line,
    paddingHorizontal: spacing.lg,
  },
  input: {
    height: 48,
    fontSize: 15,
    color: colors.ink,
  },
  muted: { fontSize: 13, color: colors.muted },
  amount: { fontSize: 26, fontWeight: '700', color: colors.ink },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: colors.ink, marginTop: spacing.xl, marginBottom: spacing.sm },
  mono: { fontSize: 15, color: colors.ink, writingDirection: 'ltr' },
  divider: { height: 1, backgroundColor: colors.line },
  project: { gap: 2 },
  projectTitle: { fontSize: 15, fontWeight: '600', color: colors.ink },
  hint: { marginTop: spacing.xl, textAlign: 'center', color: colors.faint, fontSize: 12 },
});
