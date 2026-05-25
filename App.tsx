import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { AudioProvider } from './src/contexts/AudioContext';
import { FavoritesProvider } from './src/contexts/FavoritesContext';
import { PremiumProvider } from './src/contexts/PremiumContext';
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import { DesignSystem as ds } from './src/design/system';

type Screen = 'splash' | 'onboarding' | 'login' | 'register' | 'main';

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');

  useEffect(() => {
    const t = setTimeout(() => setScreen('onboarding'), 2500);
    return () => clearTimeout(t);
  }, []);

  const renderScreen = () => {
    switch (screen) {
      case 'splash': return <SplashScreen />;
      case 'onboarding': return <OnboardingScreen onDone={() => setScreen('login')} />;
      case 'login': return <LoginScreen onLogin={() => setScreen('main')} onRegister={() => setScreen('register')} />;
      case 'register': return <RegisterScreen onRegister={() => setScreen('main')} onLogin={() => setScreen('login')} />;
      case 'main':
        return (
          <SafeAreaProvider>
            <PremiumProvider>
              <AudioProvider>
                <FavoritesProvider>
                  <NavigationContainer>
                    <StatusBar style="light" backgroundColor={ds.colors.primary} />
                    <AppNavigator />
                  </NavigationContainer>
                </FavoritesProvider>
              </AudioProvider>
            </PremiumProvider>
          </SafeAreaProvider>
        );
    }
  };

  return <View style={styles.root}>{renderScreen()}</View>;
}

const styles = StyleSheet.create({ root: { flex: 1 } });
