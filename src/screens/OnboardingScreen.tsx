import React, { useState, useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Dimensions, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';

const { width } = Dimensions.get('window');

const slides = [
  { id: '1', emoji: '🕌', title: 'Écoutez le Coran', desc: 'Des récitations magnifiques par les meilleurs réciteurs.' },
  { id: '2', emoji: '📢', title: 'Prêches inspirants', desc: 'Des rappels quotidiens pour enrichir votre foi.' },
  { id: '3', emoji: '📱', title: 'Où que vous soyez', desc: 'Écoutez hors ligne et créez vos favoris.' },
];

export default function OnboardingScreen({ onDone }: { onDone: () => void }) {
  const [idx, setIdx] = useState(0);
  const ref = useRef<FlatList>(null);

  const next = () => {
    if (idx < slides.length - 1) {
      ref.current?.scrollToIndex({ index: idx + 1 });
      setIdx(idx + 1);
    } else onDone();
  };

  return (
    <View style={styles.base}>
      <FlatList
        ref={ref} data={slides} horizontal pagingEnabled showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={e => setIdx(Math.round(e.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <LinearGradient colors={[ds.colors.primary, ds.colors.primaryDark]} style={styles.gradient}>
              <View style={styles.illustration}><Text style={styles.emoji}>{item.emoji}</Text></View>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.desc}>{item.desc}</Text>
            </LinearGradient>
          </View>
        )}
      />
      <View style={styles.dots}>
        {slides.map((_, i) => <View key={i} style={[styles.dot, i === idx && styles.dotActive]} />)}
      </View>
      <TouchableOpacity style={styles.btn} onPress={next}>
        <LinearGradient colors={ds.colors.gradient} style={styles.btnGradient}>
          <Text style={styles.btnText}>{idx === slides.length - 1 ? 'Commencer' : 'Suivant'}</Text>
        </LinearGradient>
      </TouchableOpacity>
      <TouchableOpacity onPress={onDone}><Text style={styles.skip}>Passer</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: ds.colors.background, justifyContent: 'center' },
  slide: { flex: 1 },
  gradient: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: ds.spacing.xl },
  illustration: {
    width: 180, height: 180, borderRadius: 90, backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center', marginBottom: ds.spacing.xxl,
  },
  emoji: { fontSize: 80 },
  title: { fontSize: 30, fontWeight: '800', color: 'white', textAlign: 'center', marginBottom: ds.spacing.md },
  desc: { fontSize: 16, color: 'rgba(255,255,255,0.85)', textAlign: 'center', lineHeight: 24, paddingHorizontal: ds.spacing.lg },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginVertical: ds.spacing.lg },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#CBD5E1' },
  dotActive: { backgroundColor: ds.colors.primary, width: 24 },
  btn: { marginHorizontal: ds.spacing.lg, borderRadius: ds.radius.full, overflow: 'hidden', ...ds.shadows.glass },
  btnGradient: { paddingVertical: 18, alignItems: 'center' },
  btnText: { color: 'white', fontSize: 18, fontWeight: '700' },
  skip: { textAlign: 'center', color: ds.colors.textLight, marginTop: ds.spacing.md, fontSize: 14 },
});
