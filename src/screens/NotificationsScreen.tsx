import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';
import { NOTIFICATIONS, Notification } from '../constants/preches';

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.base}>
      <LinearGradient colors={ds.colors.gradient} style={styles.header}>
        <Text style={styles.greet}>السلام عليكم</Text>
        <Text style={styles.title}>🔔 Notifications</Text>
        <Text style={styles.sub}>{NOTIFICATIONS.filter(n=>!n.lu).length} non lue(s)</Text>
      </LinearGradient>
      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={i=>i.id}
        renderItem={({item})=><NotifCard notif={item} />}
        contentContainerStyle={{padding:ds.spacing.md}}
      />
    </SafeAreaView>
  );
}

function NotifCard({ notif }: { notif: Notification }) {
  const icon = notif.type==='nouveau'?'🆕':notif.type==='rappel'?'🔔':'⭐';
  return (
    <View style={[styles.card, !notif.lu && styles.unread]}>
      <Text style={styles.cardIcon}>{icon}</Text>
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{notif.titre}</Text>
        <Text style={styles.cardMsg}>{notif.message}</Text>
        <Text style={styles.cardDate}>{notif.date}</Text>
      </View>
      {!notif.lu && <View style={styles.dot} />}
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
    flexDirection: 'row', alignItems: 'flex-start', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, padding: ds.spacing.md, marginBottom: ds.spacing.sm, ...ds.shadows.soft,
  },
  unread: { borderLeftWidth: 4, borderLeftColor: ds.colors.primary },
  cardIcon: { fontSize: 28, marginRight: ds.spacing.md },
  cardContent: { flex: 1 },
  cardTitle: { fontSize: 15, fontWeight: '600', color: ds.colors.text },
  cardMsg: { fontSize: 13, color: ds.colors.textSecondary, marginTop: 4 },
  cardDate: { fontSize: 11, color: ds.colors.textLight, marginTop: 8 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: ds.colors.primary, marginTop: 6 },
});
