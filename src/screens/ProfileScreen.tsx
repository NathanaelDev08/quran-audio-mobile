import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.base}>
      <ScrollView>
        <LinearGradient colors={ds.colors.gradient} style={styles.header}>
          <View style={styles.avatar}><Text style={{fontSize:48}}>👤</Text></View>
          <Text style={styles.name}>Ahmed Utilisateur</Text>
          <Text style={styles.email}>ahmed@quranaudio.com</Text>
          <View style={styles.statsRow}>
            <View style={styles.stat}><Text style={styles.statVal}>12</Text><Text style={styles.statLbl}>Favoris</Text></View>
            <View style={styles.stat}><Text style={styles.statVal}>5</Text><Text style={styles.statLbl}>Téléchargés</Text></View>
            <View style={styles.stat}><Text style={styles.statVal}}>45h</Text><Text style={styles.statLbl}>Écoutés</Text></View>
          </View>
        </LinearGradient>

        <View style={styles.menu}>
          <MenuItem icon="👤" label="Modifier le profil" />
          <MenuItem icon="📥" label="Mes téléchargements" />
          <MenuItem icon="⭐" label="Mes favoris" />
          <MenuItem icon="🔔" label="Notifications" />
          <MenuItem icon="🌙" label="Mode sombre" />
          <MenuItem icon="🌍" label="Langue : Français" />
          <MenuItem icon="ℹ️" label="À propos" />
          <MenuItem icon="📞" label="Contact" />
          <TouchableOpacity style={styles.logoutBtn}>
            <Text style={styles.logoutText}>🚪 Se déconnecter</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function MenuItem({ icon, label }: { icon: string; label: string }) {
  return (
    <TouchableOpacity style={styles.menuItem}>
      <Text style={styles.menuIcon}>{icon}</Text>
      <Text style={styles.menuLabel}>{label}</Text>
      <Text style={styles.menuArrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: ds.colors.background },
  header: { padding: ds.spacing.xl, alignItems: 'center', paddingTop: 60, paddingBottom: 30, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.3)', justifyContent: 'center', alignItems: 'center', marginBottom: ds.spacing.md },
  name: { fontSize: 22, fontWeight: '700', color: 'white' },
  email: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  statsRow: { flexDirection: 'row', gap: 24, marginTop: ds.spacing.lg },
  stat: { alignItems: 'center' },
  statVal: { fontSize: 20, fontWeight: '700', color: 'white' },
  statLbl: { fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  menu: { padding: ds.spacing.lg, marginTop: ds.spacing.md },
  menuItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, padding: ds.spacing.md, marginBottom: ds.spacing.sm,
    ...ds.shadows.soft,
  },
  menuIcon: { fontSize: 20, marginRight: ds.spacing.md },
  menuLabel: { flex: 1, fontSize: 16, color: ds.colors.text, fontWeight: '500' },
  menuArrow: { fontSize: 24, color: ds.colors.textLight },
  logoutBtn: { backgroundColor: '#FEE2E2', borderRadius: ds.radius.md, padding: ds.spacing.md, alignItems: 'center', marginTop: ds.spacing.lg },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '600' },
});
