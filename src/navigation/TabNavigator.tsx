import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';
import { DesignSystem as ds } from '../design/system';
import { TabParamList } from './types';
import PrechesListScreen from '../screens/preches/PrechesListScreen';
import PremiumScreen from '../screens/premium/PremiumScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import DownloadsScreen from '../screens/DownloadsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AdminDashboard from '../screens/admin/AdminDashboard';
import MiniPlayer from '../components/AudioPlayer/MiniPlayer';
import { useAudio } from '../contexts/AudioContext';
import { usePremium } from '../contexts/PremiumContext';

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  const { currentTrack } = useAudio();
  const { isPremium } = usePremium();

  return (
    <View style={{ flex: 1 }}>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: isPremium ? '#D4AF37' : ds.colors.primary,
          tabBarInactiveTintColor: ds.colors.textLight,
          headerShown: false,
          tabBarStyle: {
            backgroundColor: ds.colors.surface,
            borderTopWidth: 0,
            elevation: 8,
            paddingBottom: currentTrack ? 75 : 8,
            height: currentTrack ? 120 : 60,
          },
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        }}
      >
        <Tab.Screen name="Accueil" component={PrechesListScreen} options={{ tabBarIcon: () => <Text>🏠</Text>, tabBarLabel: 'Accueil' }} />
        <Tab.Screen name="Sourates" component={PremiumScreen} options={{ tabBarIcon: () => <Text>💎</Text>, tabBarLabel: 'Premium' }} />
        <Tab.Screen name="Favoris" component={FavoritesScreen} options={{ tabBarIcon: () => <Text>⭐</Text>, tabBarLabel: 'Favoris' }} />
        <Tab.Screen name="Offline" component={DownloadsScreen} options={{ tabBarIcon: () => <Text>📥</Text>, tabBarLabel: 'Offline' }} />
        <Tab.Screen name="Parametres" component={AdminDashboard} options={{ tabBarIcon: () => <Text>👑</Text>, tabBarLabel: 'Admin' }} />
      </Tab.Navigator>
      <MiniPlayer />
    </View>
  );
}
