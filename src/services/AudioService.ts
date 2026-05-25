import { Audio, AVPlaybackStatus } from 'expo-av';
import { AudioTrack } from '../types';

class AudioService {
  private sound: Audio.Sound | null = null;
  private currentTrack: AudioTrack | null = null;
  private listeners: Set<(status: any) => void> = new Set();

  async initialize() {
    await Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
  }

  async play(track: AudioTrack) {
    try {
      if (this.sound) {
        await this.sound.unloadAsync();
      }
      const { sound } = await Audio.Sound.createAsync(
        { uri: track.url },
        { shouldPlay: true },
        this.onPlaybackStatusUpdate
      );
      this.sound = sound;
      this.currentTrack = track;
    } catch (error) {
      console.error('Erreur lecture audio:', error);
      throw error;
    }
  }

  async pause() {
    if (this.sound) await this.sound.pauseAsync();
  }

  async resume() {
    if (this.sound) await this.sound.playAsync();
  }

  async stop() {
    if (this.sound) {
      await this.sound.stopAsync();
      await this.sound.unloadAsync();
      this.sound = null;
      this.currentTrack = null;
    }
  }

  async seekTo(timeMs: number) {
    if (this.sound) await this.sound.setPositionAsync(timeMs);
  }

  private onPlaybackStatusUpdate = (status: AVPlaybackStatus) => {
    this.listeners.forEach(listener => listener(status));
  };

  addListener(listener: (status: any) => void) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getCurrentTrack() {
    return this.currentTrack;
  }
}

export const audioService = new AudioService();
