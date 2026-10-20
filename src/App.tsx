import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_500Medium,
  IBMPlexSansArabic_600SemiBold,
  IBMPlexSansArabic_700Bold,
} from '@expo-google-fonts/ibm-plex-sans-arabic';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { I18nProvider } from './i18n/I18nProvider';
import { RootNavigator } from './navigation/RootNavigator';
import { fonts } from './theme';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loaded] = useFonts({
    [fonts.regular]: IBMPlexSansArabic_400Regular,
    [fonts.medium]: IBMPlexSansArabic_500Medium,
    [fonts.semibold]: IBMPlexSansArabic_600SemiBold,
    [fonts.bold]: IBMPlexSansArabic_700Bold,
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <SafeAreaProvider>
      <I18nProvider>
        <StatusBar style="dark" />
        <RootNavigator />
      </I18nProvider>
    </SafeAreaProvider>
  );
}
