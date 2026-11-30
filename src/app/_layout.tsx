import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';

import { colors } from '@/constants/theme';

export const unstable_settings = { anchor: '(tabs)' };

export default function RootLayout() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.paper },
          headerStyle: { backgroundColor: colors.paper },
          headerTintColor: colors.ink,
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ headerBackTitle: 'Home' }} />
      </Stack>
    </>
  );
}
