import { getLocales } from 'expo-localization';
import { I18nManager, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { getDirection } from 'react-native-live-direction';
import { Card, Row } from '../components/Layout';
import { Text } from '../components/Text';
import { useI18n } from '../i18n/I18nProvider';
import type { Language } from '../i18n';
import { colors, radius, spacing } from '../theme';

const device = getLocales()[0];

export function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { t, language, setLanguage } = useI18n();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{
        padding: spacing.xl,
        paddingTop: insets.top + spacing.md,
        paddingBottom: insets.bottom + spacing.xxl,
      }}>
      <Text style={styles.eyebrow}>{t('settings.eyebrow')}</Text>
      <Text style={styles.title}>{t('settings.title')}</Text>
      <Text style={styles.subtitle}>{t('settings.subtitle')}</Text>

      <Text style={styles.sectionTitle}>{t('settings.language')}</Text>
      <View style={{ gap: spacing.sm }}>
        <LanguageOption
          value="en"
          label={t('settings.english')}
          native="English"
          selected={language === 'en'}
          onSelect={setLanguage}
        />
        <LanguageOption
          value="ar"
          label={t('settings.arabic')}
          native="العربية"
          selected={language === 'ar'}
          onSelect={setLanguage}
        />
      </View>
      <Text style={styles.hint}>{t('settings.restartHint')}</Text>

      <Text style={styles.sectionTitle}>{t('settings.diagnostics')}</Text>
      <Card style={{ gap: spacing.md }}>
        <Row>
          <Text style={styles.muted}>{t('settings.direction')}</Text>
          <Text style={styles.value}>{I18nManager.isRTL ? 'RTL' : 'LTR'}</Text>
        </Row>
        <View style={styles.divider} />
        <Row>
          <Text style={styles.muted}>{t('settings.nativeDirection')}</Text>
          <Text style={styles.value}>{getDirection().toUpperCase()}</Text>
        </Row>
        <View style={styles.divider} />
        <Row>
          <Text style={styles.muted}>{t('settings.appLanguage')}</Text>
          <Text style={styles.value}>{language}</Text>
        </Row>
        <View style={styles.divider} />
        <Row>
          <Text style={styles.muted}>{t('settings.deviceLocale')}</Text>
          <Text style={styles.value}>{device.languageTag}</Text>
        </Row>
        <View style={styles.divider} />
        <Row>
          <Text style={styles.muted}>{t('settings.deviceDirection')}</Text>
          <Text style={styles.value}>{device.textDirection?.toUpperCase()}</Text>
        </Row>
      </Card>

      <Text style={styles.sectionTitle}>{t('settings.about')}</Text>
      <Card>
        <Text style={styles.body}>{t('settings.aboutBody')}</Text>
      </Card>
    </ScrollView>
  );
}

function LanguageOption({
  value,
  label,
  native,
  selected,
  onSelect,
}: {
  value: Language;
  label: string;
  native: string;
  selected: boolean;
  onSelect: (language: Language) => void;
}) {
  return (
    <Pressable
      onPress={() => !selected && onSelect(value)}
      style={[styles.option, selected && styles.optionSelected]}>
      <View style={{ gap: 2 }}>
        <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>{label}</Text>
        <Text style={[styles.muted, selected && styles.optionLabelSelected]}>{native}</Text>
      </View>
      <View style={[styles.radio, selected && styles.radioSelected]}>
        {selected && <View style={styles.radioDot} />}
      </View>
    </Pressable>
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
  subtitle: { fontSize: 15, color: colors.muted, marginTop: spacing.xs },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.ink,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  hint: { fontSize: 12, color: colors.faint, marginTop: spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: radius.button,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  optionSelected: { borderColor: colors.accent, backgroundColor: colors.accentSoft },
  optionLabel: { fontSize: 15, fontWeight: '600', color: colors.ink },
  optionLabelSelected: { color: colors.accent },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: colors.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: colors.accent },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.accent },
  muted: { fontSize: 13, color: colors.muted },
  value: { fontSize: 14, fontWeight: '600', color: colors.ink },
  divider: { height: 1, backgroundColor: colors.line },
  body: { fontSize: 14, lineHeight: 22, color: colors.muted },
});
