import React, { useState, useEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, Alert
} from 'react-native';
import { theme } from '../theme';
import { Surah, Recording } from '../types';
import { useAudio } from '../contexts/AudioContext';
import { useFavorites } from '../contexts/FavoritesContext';
import { LoadingSpinner } from '../components/common/LoadingSpinner';

// Données mockées pour test
const MOCK_RECORDINGS: Recording[] = [
  {
    id: '1', surahId: 1, title: 'Al-Fatiha - Récitation complète',
    reciter: 'Mishary Rashid Alafasy', type: 'tilawa',
    audioUrl: 'https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/001.mp3',
    duration: 45, downloads: 15000, createdAt: '2024-01-15',
  },
  {
    id: '2', surahId: 1, title: 'Al-Fatiha - Tafsir détaillé',
    reciter: 'Abdul Rahman Al-Sudais', type: 'tafsir',
    audioUrl: 'https://download.quranicaudio.com/quran/abdul_rahmaan_as_sudays/001.mp3',
    duration: 320, downloads: 8500, createdAt: '2024-02-20',
  },
  {
    id: '3', surahId: 1, title: 'Al-Fatiha - Tajweed',
    reciter: 'Saad Al-Ghamdi', type: 'tajweed',
    audioUrl: 'https://download.quranicaudio.com/quran/sa3d_al_ghaamidi/001.mp3',
    duration: 60, downloads: 12000, createdAt: '2024-03-10',
  },
];

interface Props {
  route: { params: { surah: Surah } };
  navigation: any;
}

export default function SourateDetailScreen({ route, navigation }: Props) {
  const { surah } = route.params;
  const { playTrack, currentTrack, isPlaying } = useAudio();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecordings();
  }, [surah.id]);

  const loadRecordings = async () => {
    setLoading(true);
    // Simuler un appel API
    await new Promise(resolve => setTimeout(resolve, 800));
    setRecordings(MOCK_RECORDINGS.filter(r => r.surahId === surah.id));
    setLoading(false);
  };

  const handlePlay = (recording: Recording) => {
    playTrack({
      id: recording.id,
      title: recording.title,
      artist: recording.reciter,
      url: recording.audioUrl,
      surahName: surah.nameFrench,
      surahNumber: surah.id,
      type: recording.type,
      duration: recording.duration,
    });
    navigation.navigate('Player');
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'tilawa': return '🎙️ Récitation';
      case 'tajweed': return '📖 Tajweed';
      case 'tafsir': return '💬 Tafsir';
      case 'translation': return '🌍 Traduction';
      default: return type;
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  if (loading) return <LoadingSpinner message="Chargement des enregistrements..." />;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Sourate */}
      <View style={styles.surahHeader}>
        <Text style={styles.surahArabic}>{surah.nameArabic}</Text>
        <Text style={styles.surahFrench}>{surah.nameFrench}</Text>
        <Text style={styles.surahInfo}>
          {surah.versesCount} versets • {surah.revelationType}
        </Text>
      </View>

      {/* Liste des enregistrements */}
      <FlatList
        data={recordings}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.recordingCard,
              currentTrack?.id === item.id && styles.activeCard
            ]}
            onPress={() => handlePlay(item)}
          >
            <View style={styles.recordingInfo}>
              <Text style={styles.recordingTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.recorderName}>{item.reciter}</Text>
              <View style={styles.recordingMeta}>
                <Text style={styles.typeBadge}>{getTypeLabel(item.type)}</Text>
                <Text style={styles.duration}>{formatDuration(item.duration)}</Text>
              </View>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => handlePlay(item)} style={styles.playButton}>
                <Text style={styles.playIcon}>
                  {currentTrack?.id === item.id && isPlaying ? '⏸️' : '▶️'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => toggleFavorite(item.id)}>
                <Text style={styles.favoriteIcon}>
                  {isFavorite(item.id) ? '❤️' : '🤍'}
                </Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucun enregistrement disponible</Text>
          </View>
        }
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  surahHeader: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    alignItems: 'center',
  },
  surahArabic: {
    fontSize: 32,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  surahFrench: {
    fontSize: 22,
    color: '#D1FAE5',
    fontWeight: '600',
  },
  surahInfo: {
    fontSize: 14,
    color: '#A7F3D0',
    marginTop: 8,
  },
  list: {
    padding: theme.spacing.md,
    flexGrow: 1,
  },
  recordingCard: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  activeCard: {
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  recordingInfo: {
    flex: 1,
  },
  recordingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  recorderName: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  recordingMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 12,
  },
  typeBadge: {
    fontSize: 12,
    color: theme.colors.primary,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  duration: {
    fontSize: 12,
    color: theme.colors.textLight,
  },
  actions: {
    alignItems: 'center',
    gap: 8,
  },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 20,
  },
  favoriteIcon: {
    fontSize: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
});
