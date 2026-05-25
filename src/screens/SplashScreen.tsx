import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';

export default function SplashScreen() {
  const scale = useRef(new Animated.Value(0.3)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={ds.colors.gradient} style={styles.base}>
      <Animated.View style={[styles.content, { transform: [{ scale }], opacity }]}>
        <View style={styles.iconCircle}>
          <Text style={styles.icon}>📖</Text>
        </View>
        <Text style={styles.title}>Quran Audio</Text>
        <Text style={styles.subtitle}>Écoutez la parole d'Allah</Text>
      </Animated.View>
      <Text style={styles.loading}>Chargement...</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center' },
  iconCircle: {
    width: 120, height: 120, borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center',
    marginBottom: 24, borderWidth: 3, borderColor: 'rgba(255,255,255,0.4)',
  },
  icon: { fontSize: 56 },
  title: { fontSize: 36, fontWeight: '800', color: 'white', letterSpacing: -1 },
  subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.8)', marginTop: 8 },
  loading: { position: 'absolute', bottom: 60, color: 'rgba(255,255,255,0.5)', fontSize: 14 },
});
