import '../global.css';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useUserStore } from '../src/store/user';

const queryClient = new QueryClient();

function NavigationGuard() {
  const { profile, _hasHydrated } = useUserStore();
  const router = useRouter();
  const segments = useSegments() as string[];

  useEffect(() => {
    if (!_hasHydrated) return;
    const inOnboarding = segments.includes('onboarding');
    if (!profile && !inOnboarding) {
      router.replace('/onboarding');
    } else if (profile && inOnboarding) {
      router.replace('/(tabs)');
    }
  }, [profile, _hasHydrated, segments.join(',')]);

  return null;
}

export default function RootLayout() {
  const { _hasHydrated } = useUserStore();

  if (!_hasHydrated) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0A0A0A', alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color="#FF4500" size="large" />
      </View>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <StatusBar style="light" />
      <NavigationGuard />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0A0A0A' } }} />
    </QueryClientProvider>
  );
}
