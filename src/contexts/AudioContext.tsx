import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { Audio, AVPlaybackStatus } from 'expo-av';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  url: string;
  surahName: string;
  surahNumber: number;
  type: string;
  duration: number;
}

interface AudioContextType {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  isLoading: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  error: string | null;
  playTrack: (track: AudioTrack) => Promise<void>;
  pauseTrack: () => Promise<void>;
  resumeTrack: () => Promise<void>;
  seekTo: (timeMs: number) => Promise<void>;
  stopTrack: () => Promise<void>;
  skipForward: (seconds?: number) => Promise<void>;
  skipBackward: (seconds?: number) => Promise<void>;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<AudioTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    setupAudio();
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync();
      }
    };
  }, []);

  const setupAudio = async () => {
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: false,
        staysActiveInBackground: true,
        playsInSilentModeIOS: true,
        shouldDuckAndroid: true,
        playThroughEarpieceAndroid: false,
      });
      console.log('✅ Audio configuré avec succès');
    } catch (err) {
      console.error('❌ Erreur configuration audio:', err);
    }
  };

  const onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    if (!status.isLoaded) {
      if (status.error) {
        console.error('❌ Erreur playback:', status.error);
        setError(`Erreur: ${status.error}`);
      }
      return;
    }
    setIsPlaying(status.isPlaying);
    setIsBuffering(status.isBuffering);
    setCurrentTime(status.positionMillis);
    setDuration(status.durationMillis || 0);
    setError(null);
    if (status.didJustFinish) {
      setIsPlaying(false);
    }
  };

  const playTrack = useCallback(async (track: AudioTrack) => {
    try {
      setIsLoading(true);
      setError(null);
      console.log('▶️ Tentative de lecture:', track.url);

      if (soundRef.current) {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: track.url },
        { 
          shouldPlay: true,
          progressUpdateIntervalMillis: 500,
          volume: 1.0,
        },
        onPlaybackStatusUpdate
      );

      soundRef.current = newSound;
      setCurrentTrack(track);
      setIsLoading(false);
      console.log('✅ Lecture démarrée:', track.title);
      
      await AsyncStorage.setItem('lastTrack', JSON.stringify(track));
    } catch (err: any) {
      console.error('❌ Erreur lecture:', err.message);
      setError(`Impossible de lire: ${err.message}`);
      setIsLoading(false);
    }
  }, []);

  const pauseTrack = useCallback(async () => {
    if (soundRef.current) {
      await soundRef.current.pauseAsync();
      setIsPlaying(false);
    }
  }, []);

  const resumeTrack = useCallback(async () => {
    if (soundRef.current) {
      await soundRef.current.playAsync();
      setIsPlaying(true);
    }
  }, []);

  const seekTo = useCallback(async (timeMs: number) => {
    if (soundRef.current) {
      await soundRef.current.setPositionAsync(timeMs);
      setCurrentTime(timeMs);
    }
  }, []);

  const stopTrack = useCallback(async () => {
    if (soundRef.current) {
      await soundRef.current.stopAsync();
      await soundRef.current.unloadAsync();
      soundRef.current = null;
    }
    setCurrentTrack(null);
    setIsPlaying(false);
    setCurrentTime(0);
    setError(null);
    await AsyncStorage.multiRemove(['lastTrack', 'lastTime']);
  }, []);

  const skipForward = useCallback(async (seconds: number = 10) => {
    if (soundRef.current) {
      const newTime = Math.min(currentTime + seconds * 1000, duration);
      await seekTo(newTime);
    }
  }, [currentTime, duration, seekTo]);

  const skipBackward = useCallback(async (seconds: number = 10) => {
    if (soundRef.current) {
      const newTime = Math.max(currentTime - seconds * 1000, 0);
      await seekTo(newTime);
    }
  }, [currentTime, seekTo]);

  return (
    <AudioContext.Provider value={{
      currentTrack, isPlaying, isLoading, isBuffering, currentTime, duration, error,
      playTrack, pauseTrack, resumeTrack, seekTo, stopTrack, skipForward, skipBackward,
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio doit être utilisé dans un AudioProvider');
  return context;
}
