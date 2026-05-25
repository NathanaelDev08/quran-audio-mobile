import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, FlatList, Alert, TextInput, Modal
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../../design/system';
import { AdminStats, AdminUser, AdminPreche, AdminTransaction } from '../../types/admin';

// Données mockées pour le dashboard admin
const MOCK_STATS: AdminStats = {
  totalUsers: 1250,
  totalPreches: 48,
  totalEcoutes: 125000,
  totalRevenus: 450000,
  usersActifs: 340,
  prechesMois: 12,
  revenusMois: 125000,
  abonnements: { free: 980, monthly: 180, yearly: 90 },
};

const MOCK_USERS: AdminUser[] = [
  { _id: '1', fullName: 'Ahmed Test', email: 'ahmed@test.com', isPremium: false, plan: 'free', createdAt: '2024-06-01', ecoutes: 45 },
  { _id: '2', fullName: 'Fatima Diallo', email: 'fatima@email.com', isPremium: true, plan: 'yearly', createdAt: '2024-05-15', ecoutes: 230 },
  { _id: '3', fullName: 'Moussa Koné', email: 'moussa@email.com', isPremium: true, plan: 'monthly', createdAt: '2024-06-10', ecoutes: 89 },
];

const MOCK_PRECHES: AdminPreche[] = [
  { _id: '1', title: 'Le pardon et la miséricorde', predicateur: 'Omar Suleiman', categorie: 'akhlaq', nombreEcoutes: 25600, estPublie: true, createdAt: '2024-06-15' },
  { _id: '2', title: 'L\'importance de la prière', predicateur: 'Yasir Qadhi', categorie: 'fiqh', nombreEcoutes: 31200, estPublie: true, createdAt: '2024-06-10' },
  { _id: '3', title: 'Tawhid expliqué', predicateur: 'Bilal Philips', categorie: 'tawhid', nombreEcoutes: 0, estPublie: false, createdAt: '2024-06-20' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'stats' | 'preches' | 'users' | 'transactions'>('stats');
  const [showAddPreche, setShowAddPreche] = useState(false);

  return (
    <SafeAreaView style={styles.base}>
      <LinearGradient colors={['#1a1a2e', '#16213e']} style={styles.header}>
        <Text style={styles.headerEmoji}>👑</Text>
        <Text style={styles.headerTitle}>Admin Dashboard</Text>
        <Text style={styles.headerSub}>Quran Audio Management</Text>
      </LinearGradient>

      {/* Tabs */}
      <View style={styles.tabs}>
        {[
          { key: 'stats', label: '📊 Stats', icon: '📊' },
          { key: 'preches', label: '🎙️ Prêches', icon: '🎙️' },
          { key: 'users', label: '👥 Users', icon: '👥' },
          { key: 'transactions', label: '💰 Paiements', icon: '💰' },
        ].map(tab => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.tabActive]}
            onPress={() => setActiveTab(tab.key as any)}
          >
            <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>
              {tab.icon} {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'stats' && <StatsView stats={MOCK_STATS} />}
        {activeTab === 'preches' && <PrechesView preches={MOCK_PRECHES} onAdd={() => setShowAddPreche(true)} />}
        {activeTab === 'users' && <UsersView users={MOCK_USERS} />}
        {activeTab === 'transactions' && <TransactionsView />}
      </ScrollView>

      {/* Modal Ajouter Prêche */}
      <Modal visible={showAddPreche} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <Text style={styles.modalTitle}>🎙️ Ajouter un Prêche</Text>
            <TextInput style={styles.input} placeholder="Titre du prêche" placeholderTextColor="#666" />
            <TextInput style={styles.input} placeholder="Prédicateur" placeholderTextColor="#666" />
            <TextInput style={styles.input} placeholder="Description" placeholderTextColor="#666" multiline />
            <TextInput style={styles.input} placeholder="Catégorie" placeholderTextColor="#666" />
            <TouchableOpacity style={styles.uploadBtn}>
              <Text style={styles.uploadText}>📁 Choisir un fichier audio</Text>
            </TouchableOpacity>
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAddPreche(false)}>
                <Text style={styles.cancelText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn}>
                <LinearGradient colors={ds.colors.gradient} style={styles.saveGrad}>
                  <Text style={styles.saveText}>✅ Publier</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

// Sous-composants
function StatsView({ stats }: { stats: AdminStats }) {
  return (
    <View>
      <View style={styles.statsGrid}>
        <StatCard icon="👥" label="Utilisateurs" value={stats.totalUsers} color="#3B82F6" />
        <StatCard icon="🎙️" label="Prêches" value={stats.totalPreches} color="#10B981" />
        <StatCard icon="▶️" label="Écoutes" value={`${(stats.totalEcoutes/1000).toFixed(1)}k`} color="#F59E0B" />
        <StatCard icon="💰" label="Revenus" value={`${(stats.totalRevenus/1000).toFixed(0)}k FCFA`} color="#EF4444" />
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📈 Abonnements</Text>
        <View style={styles.barRow}>
          <Bar label="Gratuit" value={stats.abonnements.free} max={stats.totalUsers} color="#6B7280" />
          <Bar label="Mensuel" value={stats.abonnements.monthly} max={stats.totalUsers} color="#3B82F6" />
          <Bar label="Annuel" value={stats.abonnements.yearly} max={stats.totalUsers} color="#10B981" />
        </View>
      </View>
    </View>
  );
}

function StatCard({ icon, label, value, color }: any) {
  return (
    <View style={[styles.statCard, { borderLeftColor: color }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function Bar({ label, value, max, color }: any) {
  return (
    <View style={styles.barContainer}>
      <Text style={styles.barLabel}>{label}</Text>
      <View style={styles.barBg}>
        <View style={[styles.barFill, { width: `${(value/max)*100}%`, backgroundColor: color }]} />
      </View>
      <Text style={styles.barValue}>{value}</Text>
    </View>
  );
}

function PrechesView({ preches, onAdd }: { preches: AdminPreche[]; onAdd: () => void }) {
  return (
    <View>
      <TouchableOpacity style={styles.addBtn} onPress={onAdd}>
        <LinearGradient colors={ds.colors.gradient} style={styles.addGrad}>
          <Text style={styles.addText}>+ Ajouter un prêche</Text>
        </LinearGradient>
      </TouchableOpacity>
      {preches.map(p => (
        <View key={p._id} style={styles.card}>
          <View style={styles.cardRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{p.title}</Text>
              <Text style={styles.cardSub}>{p.predicateur} • {p.categorie}</Text>
            </View>
            <View style={[styles.badge, p.estPublie ? styles.badgePub : styles.badgeDraft]}>
              <Text style={styles.badgeText}>{p.estPublie ? '✅ Publié' : '📝 Brouillon'}</Text>
            </View>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.cardStat}>👂 {p.nombreEcoutes}</Text>
            <Text style={styles.cardStat}>📅 {p.createdAt}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function UsersView({ users }: { users: AdminUser[] }) {
  return (
    <View>
      {users.map(u => (
        <View key={u._id} style={styles.card}>
          <View style={styles.cardRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{u.fullName}</Text>
              <Text style={styles.cardSub}>{u.email}</Text>
            </View>
            <View style={[styles.badge, u.isPremium ? styles.badgePremium : styles.badgeFree]}>
              <Text style={styles.badgeText}>{u.isPremium ? '💎 Premium' : '🆓 Gratuit'}</Text>
            </View>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.cardStat}>👂 {u.ecoutes} écoutes</Text>
            <Text style={styles.cardStat}>📅 {u.createdAt}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function TransactionsView() {
  return (
    <View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>💰 Dernières transactions</Text>
        <Text style={styles.cardSub}>Aucune transaction pour le moment</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: '#0f0f23' },
  header: { padding: ds.spacing.xl, paddingTop: 50, paddingBottom: 30, alignItems: 'center' },
  headerEmoji: { fontSize: 48 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: 'white' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 4 },
  
  tabs: { flexDirection: 'row', paddingHorizontal: 8, gap: 4, marginBottom: 16 },
  tab: { flex: 1, padding: 10, borderRadius: 8, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)' },
  tabActive: { backgroundColor: ds.colors.primary },
  tabText: { fontSize: 12, color: '#999', fontWeight: '600' },
  tabTextActive: { color: 'white' },
  
  content: { padding: 16, paddingBottom: 40 },
  
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  statCard: {
    width: '47%', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12,
    padding: 16, borderLeftWidth: 3,
  },
  statIcon: { fontSize: 28, marginBottom: 8 },
  statValue: { fontSize: 24, fontWeight: '800', color: 'white' },
  statLabel: { fontSize: 12, color: '#999', marginTop: 4 },
  
  card: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 16,
    marginBottom: 8, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: 'white' },
  cardSub: { fontSize: 13, color: '#999', marginTop: 4 },
  cardRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  cardFooter: { flexDirection: 'row', gap: 16, paddingTop: 8, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)' },
  cardStat: { fontSize: 12, color: '#666' },
  
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgePub: { backgroundColor: 'rgba(16,185,129,0.2)' },
  badgeDraft: { backgroundColor: 'rgba(245,158,11,0.2)' },
  badgePremium: { backgroundColor: 'rgba(245,158,11,0.2)' },
  badgeFree: { backgroundColor: 'rgba(107,114,128,0.2)' },
  badgeText: { fontSize: 11, fontWeight: '600', color: 'white' },
  
  barRow: { gap: 12, marginTop: 12 },
  barContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  barLabel: { fontSize: 12, color: '#999', width: 60 },
  barBg: { flex: 1, height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4 },
  barFill: { height: '100%', borderRadius: 4 },
  barValue: { fontSize: 12, color: 'white', fontWeight: '600', width: 40, textAlign: 'right' },
  
  addBtn: { borderRadius: 12, overflow: 'hidden', marginBottom: 16 },
  addGrad: { padding: 16, alignItems: 'center' },
  addText: { color: 'white', fontSize: 16, fontWeight: '700' },
  
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modal: { backgroundColor: '#1a1a2e', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
  modalTitle: { fontSize: 20, fontWeight: '700', color: 'white', marginBottom: 20, textAlign: 'center' },
  input: {
    backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 14,
    fontSize: 15, color: 'white', marginBottom: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)',
  },
  uploadBtn: {
    backgroundColor: 'rgba(16,185,129,0.2)', borderRadius: 12, padding: 16,
    alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: 'rgba(16,185,129,0.3)',
  },
  uploadText: { color: '#10B981', fontSize: 14, fontWeight: '600' },
  modalBtns: { flexDirection: 'row', gap: 12 },
  cancelBtn: { flex: 1, padding: 14, borderRadius: 12, alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.05)' },
  cancelText: { color: '#999', fontSize: 14, fontWeight: '600' },
  saveBtn: { flex: 1, borderRadius: 12, overflow: 'hidden' },
  saveGrad: { padding: 14, alignItems: 'center' },
  saveText: { color: 'white', fontSize: 14, fontWeight: '700' },
});
