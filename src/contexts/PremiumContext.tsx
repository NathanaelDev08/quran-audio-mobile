import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

export type PlanType = 'free' | 'monthly' | 'yearly';

interface PremiumContextType {
  isPremium: boolean;
  plan: PlanType;
  dailyListens: number;
  favoritesCount: number;
  subscribe: (plan: PlanType) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  incrementListen: () => boolean;
  canAddFavorite: () => boolean;
  remainingListens: number;
}

const MAX_FREE_LISTENS = 3;
const MAX_FREE_FAVORITES = 5;

const PremiumContext = createContext<PremiumContextType | undefined>(undefined);

export function PremiumProvider({ children }: { children: React.ReactNode }) {
  const [isPremium, setIsPremium] = useState(false);
  const [plan, setPlan] = useState<PlanType>('free');
  const [dailyListens, setDailyListens] = useState(0);
  const [favoritesCount, setFavoritesCount] = useState(0);

  useEffect(() => {
    loadPremiumStatus();
    resetDailyListens();
  }, []);

  const loadPremiumStatus = async () => {
    try {
      const status = await AsyncStorage.getItem('premium_status');
      const savedPlan = await AsyncStorage.getItem('premium_plan');
      const listens = await AsyncStorage.getItem('daily_listens');
      
      if (status === 'active') {
        setIsPremium(true);
        setPlan((savedPlan as PlanType) || 'monthly');
      }
      if (listens) setDailyListens(parseInt(listens));
    } catch (e) {}
  };

  const resetDailyListens = async () => {
    const lastReset = await AsyncStorage.getItem('last_reset_date');
    const today = new Date().toDateString();
    
    if (lastReset !== today) {
      setDailyListens(0);
      await AsyncStorage.setItem('daily_listens', '0');
      await AsyncStorage.setItem('last_reset_date', today);
    }
  };

  const subscribe = async (selectedPlan: PlanType) => {
    // Simulation d'abonnement
    Alert.alert(
      'Confirmer l\'abonnement',
      `S'abonner au plan ${selectedPlan === 'monthly' ? 'Mensuel (4.99€/mois)' : 'Annuel (49.99€/an)'} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: async () => {
            setIsPremium(true);
            setPlan(selectedPlan);
            await AsyncStorage.setItem('premium_status', 'active');
            await AsyncStorage.setItem('premium_plan', selectedPlan);
            Alert.alert('✅ Bienvenue Premium !', 'Toutes les fonctionnalités sont débloquées.');
          },
        },
      ]
    );
  };

  const cancelSubscription = async () => {
    Alert.alert(
      'Annuler l\'abonnement',
      'Vous perdrez toutes les fonctionnalités Premium.',
      [
        { text: 'Garder', style: 'cancel' },
        {
          text: 'Annuler',
          style: 'destructive',
          onPress: async () => {
            setIsPremium(false);
            setPlan('free');
            await AsyncStorage.setItem('premium_status', 'inactive');
            await AsyncStorage.setItem('premium_plan', 'free');
          },
        },
      ]
    );
  };

  const incrementListen = (): boolean => {
    if (isPremium) return true;
    
    if (dailyListens >= MAX_FREE_LISTENS) {
      Alert.alert(
        '⏱️ Limite atteinte',
        `Vous avez écouté ${MAX_FREE_LISTENS} prêches aujourd'hui.\n\nPassez Premium pour un accès illimité !`,
        [
          { text: 'Plus tard', style: 'cancel' },
          { text: 'Voir les offres', onPress: () => {} },
        ]
      );
      return false;
    }
    
    const newCount = dailyListens + 1;
    setDailyListens(newCount);
    AsyncStorage.setItem('daily_listens', newCount.toString());
    return true;
  };

  const canAddFavorite = (): boolean => {
    if (isPremium) return true;
    
    if (favoritesCount >= MAX_FREE_FAVORITES) {
      Alert.alert(
        '⭐ Favoris limités',
        `Maximum ${MAX_FREE_FAVORITES} favoris en version gratuite.\n\nPremium = Favoris illimités !`,
        [
          { text: 'OK', style: 'cancel' },
          { text: 'Devenir Premium', onPress: () => {} },
        ]
      );
      return false;
    }
    return true;
  };

  return (
    <PremiumContext.Provider value={{
      isPremium,
      plan,
      dailyListens,
      favoritesCount,
      subscribe,
      cancelSubscription,
      incrementListen,
      canAddFavorite,
      remainingListens: isPremium ? Infinity : MAX_FREE_LISTENS - dailyListens,
    }}>
      {children}
    </PremiumContext.Provider>
  );
}

export function usePremium() {
  const context = useContext(PremiumContext);
  if (!context) throw new Error('usePremium doit être dans un PremiumProvider');
  return context;
}
