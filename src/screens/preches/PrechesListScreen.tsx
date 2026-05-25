import React, { useState, useMemo, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, RefreshControl, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../../design/system';
import { Preche } from '../../types/preche';
import { PRECHES, CATEGORIES_PRECHE } from '../../constants/preches';
import { PrecheCard } from '../../components/Preches/PrecheCard';
import { useAudio } from '../../contexts/AudioContext';

export default function PrechesListScreen() {
  const navigation = useNavigation<any>();
  const { playTrack, currentTrack } = useAudio();
  const [cat, setCat] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => cat ? PRECHES.filter(p => p.categorie === cat) : PRECHES, [cat]);

  const play = useCallback((p: Preche) => {
    playTrack({ id: p.id, title: p.titre, artist: p.predicateur, url: p.audioUrl, surahName: p.categorie, surahNumber: 0, type: 'preche', duration: p.duree });
    navigation.navigate('Player');
  }, [playTrack, navigation]);

  return (
    <SafeAreaView style={styles.base}>
      <LinearGradient colors={ds.colors.gradient} style={styles.header}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.greet}>السلام عليكم</Text>
            <Text style={styles.title}>Prêches Audio</Text>
          </View>
          <View style={styles.avatar}><Text style={{fontSize:24}}>👤</Text></View>
        </View>
        <View style={styles.stats}>
          <Stat label="Prêches" value={PRECHES.length} />
          <Stat label="Catégories" value={CATEGORIES_PRECHE.length} />
          <Stat label="Écoutes" value="12.5k" />
        </View>
      </LinearGradient>

      <FlatList
        data={filtered}
        keyExtractor={i => i.id}
        renderItem={({ item }) => <PrecheCard preche={item} onPress={play} estEnCours={currentTrack?.id === item.id} />}
        ListHeaderComponent={
          <>
            <Text style={styles.section}>Catégories</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{paddingHorizontal:12,marginBottom:8}}>
              <Chip label="Tous" active={!cat} onPress={() => setCat(null)} />
              {CATEGORIES_PRECHE.map(c => (
                <Chip key={c.id} label={c.nom} emoji={c.icon} active={cat===c.id} onPress={() => setCat(cat===c.id?null:c.id)} />
              ))}
            </ScrollView>
            <Text style={styles.section}>📚 Prêches ({filtered.length})</Text>
          </>
        }
        contentContainerStyle={{paddingBottom:100}}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={async () => {setRefreshing(true);await new Promise(r=>setTimeout(r,1500));setRefreshing(false);}} colors={[ds.colors.primary]} />}
      />
    </SafeAreaView>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statVal}>{value}</Text>
      <Text style={styles.statLbl}>{label}</Text>
    </View>
  );
}

function Chip({ label, emoji, active, onPress }: { label: string; emoji?: string; active: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity style={[styles.chip, active && styles.chipActive]} onPress={onPress}>
      {emoji && <Text style={{fontSize:14}}>{emoji}</Text>}
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: ds.colors.background },
  header: { padding: ds.spacing.lg, paddingTop: 50, paddingBottom: 30, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, marginBottom: ds.spacing.md },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: ds.spacing.lg },
  greet: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 },
  title: { fontSize: 28, fontWeight: '800', color: 'white' },
  avatar: { width: 48, height: 48, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' },
  stats: { flexDirection: 'row', gap: 8 },
  statCard: { flex: 1, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: ds.radius.md, padding: ds.spacing.md, alignItems: 'center' },
  statVal: { fontSize: 22, fontWeight: '800', color: 'white' },
  statLbl: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  section: { fontSize: 18, fontWeight: '700', color: ds.colors.text, paddingHorizontal: ds.spacing.md, paddingVertical: ds.spacing.sm, marginTop: ds.spacing.sm },
  chip: { flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface, paddingHorizontal: 16, paddingVertical: 10, borderRadius: ds.radius.full, marginHorizontal: 4, borderWidth: 1, borderColor: '#E2E8F0', gap: 4, ...ds.shadows.soft },
  chipActive: { backgroundColor: ds.colors.primary, borderColor: ds.colors.primary },
  chipText: { fontSize: 13, fontWeight: '500', color: ds.colors.textSecondary },
  chipTextActive: { color: 'white' },
});
