import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Preche } from '../../types/preche';
import { theme } from '../../theme';

interface PrecheCardProps {
  preche: Preche;
  onPress: (preche: Preche) => void;
  estEnCours?: boolean;
}

export function PrecheCard({ preche, onPress, estEnCours }: PrecheCardProps) {
  const formatDuree = (secondes: number) => {
    const h = Math.floor(secondes / 3600);
    const m = Math.floor((secondes % 3600) / 60);
    if (h > 0) return `${h}h${m > 0 ? m + 'min' : ''}`;
    return `${m} min`;
  };

  const formatDate = (date: string) => {
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const formatEcoutes = (nb: number) => {
    if (nb >= 1000) return `${(nb / 1000).toFixed(1)}k`;
    return nb.toString();
  };

  return (
    <TouchableOpacity
      style={[styles.card, estEnCours && styles.activeCard]}
      onPress={() => onPress(preche)}
      activeOpacity={0.7}
    >
      {preche.estNouveau && (
        <View style={styles.nouveauBadge}>
          <Text style={styles.nouveauText}>NOUVEAU</Text>
        </View>
      )}
      
      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.categorieIcon}>
            <Text style={styles.icon}>
              {preche.categorie === 'tawhid' ? '🕌' :
               preche.categorie === 'fiqh' ? '📚' :
               preche.categorie === 'hadith' ? '📜' :
               preche.categorie === 'sira' ? '🕋' :
               preche.categorie === 'akhlaq' ? '💚' :
               preche.categorie === 'rappels' ? '🔔' : '📖'}
            </Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.titre} numberOfLines={2}>{preche.titre}</Text>
            <Text style={styles.predicateur}>🎙️ {preche.predicateur}</Text>
          </View>
        </View>
        
        {preche.description && (
          <Text style={styles.description} numberOfLines={2}>
            {preche.description}
          </Text>
        )}
        
        <View style={styles.footer}>
          <View style={styles.meta}>
            <Text style={styles.metaText}>📅 {formatDate(preche.date)}</Text>
            <Text style={styles.metaText}>⏱️ {formatDuree(preche.duree)}</Text>
            <Text style={styles.metaText}>👂 {formatEcoutes(preche.nombreEcoutes)}</Text>
          </View>
          <View style={styles.playButton}>
            <Text style={styles.playIcon}>{estEnCours ? '⏸️' : '▶️'}</Text>
          </View>
        </View>
        
        {preche.tags.length > 0 && (
          <View style={styles.tags}>
            {preche.tags.map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    marginHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.xs,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: 'hidden',
  },
  activeCard: {
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  nouveauBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#EF4444',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderBottomLeftRadius: 12,
    zIndex: 1,
  },
  nouveauText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  content: {
    padding: theme.spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  categorieIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0FDF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  icon: {
    fontSize: 24,
  },
  headerInfo: {
    flex: 1,
  },
  titre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    lineHeight: 22,
  },
  predicateur: {
    fontSize: 13,
    color: theme.colors.primary,
    marginTop: 4,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    lineHeight: 18,
    marginBottom: theme.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  meta: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
    flexWrap: 'wrap',
  },
  metaText: {
    fontSize: 11,
    color: theme.colors.textLight,
  },
  playButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playIcon: {
    fontSize: 18,
    color: 'white',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  tag: {
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11,
    color: theme.colors.primary,
  },
});
