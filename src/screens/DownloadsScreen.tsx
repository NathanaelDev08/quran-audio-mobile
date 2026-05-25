import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';
import { TELECHARGEMENTS, Telechargement } from '../constants/preches';

export default function DownloadsScreen() {
  return (
    <SafeAreaView style={styles.base}>
      <LinearGradient colors={ds.colors.gradient} style={styles.header}>
        <Text style={styles.greet}>السلام عليكم</Text>
        <Text style={styles.title}>📥 Téléchargements</Text>
        <Text style={styles.sub}>{TELECHARGEMENTS.length} fichier(s)</Text>
      </LinearGradient>
      <FlatList
        data={TELECHARGEMENTS}
        keyExtractor={i=>i.id}
        renderItem={({item})=><DownloadCard dl={item} />}
        contentContainerStyle={{padding:ds.spacing.md}}
        ListEmptyComponent={<View style={{alignItems:'center',padding:40}}><Text style={{fontSize:48}}>📭</Text><Text style={{fontSize:16,color:ds.colors.textSecondary,marginTop:12}}>Aucun téléchargement</Text></View>}
      />
    </SafeAreaView>
  );
}

function DownloadCard({ dl }: { dl: Telechargement }) {
  return (
    <View style={styles.card}>
      <Text style={styles.icon}>📁</Text>
      <View style={styles.info}>
        <Text style={styles.titre} numberOfLines={1}>{dl.titre}</Text>
        <Text style={styles.artist}>{dl.predicateur}</Text>
        <View style={styles.progBg}><View style={[styles.progFill,{width:`${dl.progression}%`}]} /></View>
        <View style={styles.meta}>
          <Text style={styles.metaText}>{dl.taille}</Text>
          <Text style={styles.metaText}>{dl.progression}%</Text>
          <Text style={styles.metaText}>{dl.date}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: ds.colors.background },
  header: { padding: ds.spacing.xl, paddingTop: 50, paddingBottom: 30, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, marginBottom: ds.spacing.md },
  greet: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 },
  title: { fontSize: 28, fontWeight: '800', color: 'white' },
  sub: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  card: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, padding: ds.spacing.md, marginBottom: ds.spacing.sm, ...ds.shadows.soft,
  },
  icon: { fontSize: 32, marginRight: ds.spacing.md },
  info: { flex: 1 },
  titre: { fontSize: 15, fontWeight: '600', color: ds.colors.text },
  artist: { fontSize: 13, color: ds.colors.textSecondary, marginTop: 2 },
  progBg: { height: 4, backgroundColor: '#E2E8F0', borderRadius: 2, marginTop: 8 },
  progFill: { height: '100%', backgroundColor: ds.colors.primary, borderRadius: 2 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 6 },
  metaText: { fontSize: 11, color: ds.colors.textLight },
});
