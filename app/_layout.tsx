import { ThemeProvider, useTheme } from '@/hooks/ThemeContext';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { ThemeToggle } from '@/components/ThemeToggle';
import { StyleSheet, View } from 'react-native';
import { useEffect } from 'react';
import * as SystemUI from 'expo-system-ui';
 
export const unstable_settings = {
  anchor: '(tabs)',
};

function AppContent() {
  const { theme } = useTheme();

    useEffect(() => {
    // Sync system navigation bar background with your app theme
    SystemUI.setBackgroundColorAsync(theme.bg);
  }, [theme]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={{ paddingHorizontal: 16, paddingTop: 10 }}>
        <ThemeToggle />
      </View>

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>


      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
