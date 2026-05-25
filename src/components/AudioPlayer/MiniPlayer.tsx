import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAudio } from '../../contexts/AudioContext';
import { theme } from '../../theme';

export default function MiniPlayer() {
  const navigation = useNavigation();
  const { currentTrack, isPlaying, currentTime, duration, pauseTrack, resumeTrack, stopTrack } = useAudio();

  if (!currentTrack) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate('Player')}
      activeOpacity={0.9}
    >
      <View style={[styles.progressBar, { width: `${progress}%` }]} />
      <View style={styles.content}>
        <View style={styles.info}>
          <Text style={styles.emoji}>📖</Text>
          <View style={styles.textInfo}>
            <Text style={styles.title} numberOfLines={1}>{currentTrack.title}</Text>
            <Text style={styles.artist} numberOfLines={1}>{currentTrack.artist}</Text>
          </View>
        </View>
        <View style={styles.controls}>
          <TouchableOpacity onPress={isPlaying ? pauseTrack : resumeTrack}>
            <Text style={styles.playButton}>{isPlaying ? '⏸️' : '▶️'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={stopTrack}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 60,
    left: 8,
    right: 8,
    backgroundColor: 'white',
    borderRadius: 12,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    overflow: 'hidden',
  },
  progressBar: {
    height: 3,
    backgroundColor: theme.colors.primary,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  emoji: {
    fontSize: 24,
    marginRight: 12,
  },
  textInfo: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.text,
  },
  artist: {
    fontSize: 12,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  playButton: {
    fontSize: 24,
  },
  closeButton: {
    fontSize: 18,
    color: theme.colors.textLight,
  },
});
