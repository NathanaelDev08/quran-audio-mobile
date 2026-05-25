export interface Surah {
  id: number;
  nameArabic: string;
  nameFrench: string;
  namePhonetic: string;
  versesCount: number;
  revelationType: 'Mecquoise' | 'Médinoise';
}

export interface Recording {
  id: string;
  surahId: number;
  title: string;
  reciter: string;
  type: 'tilawa' | 'tajweed' | 'tafsir' | 'translation';
  audioUrl: string;
  duration: number;
  downloads: number;
  createdAt: string;
}

export interface AudioTrack {
  id: string;
  title: string;
  artist: string;
  url: string;
  surahName: string;
  surahNumber: number;
  type: string;
  duration: number;
  isDownloaded?: boolean;
  localUri?: string;
}
