import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { theme } from '../theme';
import { RootStackParamList } from './types';
import TabNavigator from './TabNavigator';
import PlayerScreen from '../screens/PlayerScreen';
import SourateDetailScreen from '../screens/SourateDetailScreen';
import ConditionsScreen from '../screens/ConditionsScreen';
import ContactScreen from '../screens/ContactScreen';

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="Player" component={PlayerScreen} />
      <Stack.Screen name="SourateDetail" component={SourateDetailScreen} />
      <Stack.Screen name="Conditions" component={ConditionsScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Contact" component={ContactScreen} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
