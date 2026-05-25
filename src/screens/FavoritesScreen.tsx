import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { theme } from '../theme';
import { useFavorites } from '../contexts/FavoritesContext';
import { SOURATES } from '../constants/quran';

export default function FavoritesScreen() {
  const { favorites } = useFavorites();

  const favoriteSurahs = SOURATES.filter(s => favorites.includes(s.id.toString()));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⭐ Mes Favoris</Text>
        <Text style={styles.subtitle}>{favorites.length} élément(s)</Text>
      </View>
      
      <FlatList
        data={favoriteSurahs}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.arabic}>{item.nameArabic}</Text>
            <Text style={styles.french}>{item.nameFrench}</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyEmoji}>💔</Text>
            <Text style={styles.emptyText}>Aucun favori</Text>
            <Text style={styles.emptySubtext}>Ajoutez des sourates à vos favoris</Text>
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
  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 14,
    color: '#D1FAE5',
    marginTop: 4,
  },
  list: {
    padding: theme.spacing.md,
    flexGrow: 1,
  },
  item: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    elevation: 2,
  },
  arabic: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  french: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: 4,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  emptySubtext: {
    fontSize: 14,
    color: theme.colors.textLight,
    marginTop: 8,
  },
});
