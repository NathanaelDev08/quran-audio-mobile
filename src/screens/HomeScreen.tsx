import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { SOURATES } from '../constants/quran';
import { SurahCard } from '../components/Cards/SurahCard';
import { SearchBar } from '../components/common/SearchBar';
import { Surah } from '../types';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const filteredSurahs = useMemo(() => {
    if (!searchQuery.trim()) return SOURATES;
    const query = searchQuery.toLowerCase();
    return SOURATES.filter(
      surah =>
        surah.nameFrench.toLowerCase().includes(query) ||
        surah.namePhonetic.toLowerCase().includes(query) ||
        surah.nameArabic.includes(query) ||
        surah.id.toString() === query
    );
  }, [searchQuery]);

  const handleSurahPress = useCallback((surah: Surah) => {
    navigation.navigate('SourateDetail', { surah });
  }, [navigation]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredSurahs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <SurahCard surah={item} onPress={handleSurahPress} />
        )}
        ListHeaderComponent={
          <>
            <View style={styles.header}>
              <Text style={styles.greeting}>السلام عليكم</Text>
              <Text style={styles.title}>Quran Audio</Text>
              <Text style={styles.subtitle}>Écoutez le Saint Coran</Text>
            </View>
            <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder="Rechercher une sourate..." />
          </>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Aucune sourate trouvée</Text>
          </View>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.colors.primary]} />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  header: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.lg,
    paddingTop: 50,
    paddingBottom: 30,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    marginBottom: theme.spacing.md,
  },
  greeting: { fontSize: 14, color: '#A7F3D0', marginBottom: 4 },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  subtitle: { fontSize: 14, color: '#D1FAE5', marginTop: 4 },
  list: { paddingBottom: theme.spacing.xl, flexGrow: 1 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: theme.spacing.xl },
  emptyText: { fontSize: 18, fontWeight: '600', color: theme.colors.textSecondary },
});
