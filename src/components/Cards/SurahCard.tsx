import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Surah } from '../../types';
import { theme } from '../../theme';

interface SurahCardProps {
  surah: Surah;
  onPress: (surah: Surah) => void;
}

export function SurahCard({ surah, onPress }: SurahCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(surah)}>
      <View style={styles.numberContainer}>
        <Text style={styles.number}>{surah.id}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.arabicName}>{surah.nameArabic}</Text>
        <Text style={styles.frenchName}>{surah.nameFrench}</Text>
        <Text style={styles.phonetic}>{surah.namePhonetic}</Text>
      </View>
      <View style={styles.meta}>
        <Text style={styles.verses}>{surah.versesCount} versets</Text>
        <Text style={styles.type}>{surah.revelationType}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.xs,
    elevation: 2,
  },
  numberContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  number: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  info: {
    flex: 1,
  },
  arabicName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  frenchName: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 2,
  },
  phonetic: {
    fontSize: 12,
    color: theme.colors.textLight,
    marginTop: 2,
    fontStyle: 'italic',
  },
  meta: {
    alignItems: 'flex-end',
  },
  verses: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  type: {
    fontSize: 11,
    color: theme.colors.primary,
    marginTop: 4,
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
});
