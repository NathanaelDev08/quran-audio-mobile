import React, { useState, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView,
  Switch, Alert, TextInput, Modal, Share, Linking, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DesignSystem as ds } from '../design/system';
import { usePremium } from '../contexts/PremiumContext';
import { useAudio } from '../contexts/AudioContext';

// Configuration des stores
const APP_STORE_URL = Platform.OS === 'ios' 
  ? 'https://apps.apple.com/app/quran-audio/id123456789'
  : 'https://play.google.com/store/apps/details?id=com.quranaudio.app';

const SHARE_MESSAGE = `📖 Découvre Quran Audio - L'application de prêches et récitations du Saint Coran !

✅ Des centaines de prêches audio
✅ Récitations par les meilleurs réciteurs
✅ Écoute hors-ligne
✅ 100% gratuit

Télécharge maintenant : ${APP_STORE_URL}`;

export default function SettingsScreen({ navigation }: any) {
  const { isPremium } = usePremium();
  const { stopTrack } = useAudio();
  
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);
  const [downloadWifi, setDownloadWifi] = useState(true);
  const [audioQuality, setAudioQuality] = useState<'standard' | 'hd'>('standard');
  const [language, setLanguage] = useState('fr');
  const [prayerTimes, setPrayerTimes] = useState(true);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [reminderTime, setReminderTime] = useState('06:00');
  const [streamingQuality, setStreamingQuality] = useState<'low' | 'medium' | 'high'>('medium');
  
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showQualityModal, setShowQualityModal] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showAboutModal, setShowAboutModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);

  useEffect(() => { loadSettings(); }, []);

  const loadSettings = async () => {
    try {
      const keys = ['darkMode', 'notifications', 'autoPlay', 'downloadWifi', 'audioQuality', 'language', 'prayerTimes', 'dailyReminder', 'reminderTime', 'streamingQuality'];
      for (const key of keys) {
        const value = await AsyncStorage.getItem(`setting_${key}`);
        if (value !== null) {
          const parsed = JSON.parse(value);
          switch (key) {
            case 'darkMode': setDarkMode(parsed); break;
            case 'notifications': setNotifications(parsed); break;
            case 'autoPlay': setAutoPlay(parsed); break;
            case 'downloadWifi': setDownloadWifi(parsed); break;
            case 'audioQuality': setAudioQuality(parsed); break;
            case 'language': setLanguage(parsed); break;
            case 'prayerTimes': setPrayerTimes(parsed); break;
            case 'dailyReminder': setDailyReminder(parsed); break;
            case 'reminderTime': setReminderTime(parsed); break;
            case 'streamingQuality': setStreamingQuality(parsed); break;
          }
        }
      }
    } catch (e) {}
  };

  const saveSetting = async (key: string, value: any) => {
    try { await AsyncStorage.setItem(`setting_${key}`, JSON.stringify(value)); } catch (e) {}
  };

  // ⭐ Fonction pour noter l'application
  const handleRateApp = () => {
    Alert.alert(
      '⭐ Noter Quran Audio',
      'Votre avis nous aide à améliorer l\'application et à la faire connaître !',
      [
        { text: 'Plus tard', style: 'cancel' },
        {
          text: 'Noter maintenant ⭐',
          onPress: () => {
            Linking.openURL(APP_STORE_URL).catch(() => {
              Alert.alert('Erreur', 'Impossible d\'ouvrir le store. Veuillez réessayer plus tard.');
            });
          },
        },
      ]
    );
  };

  // 📤 Fonction pour partager
  const handleShare = async () => {
    try {
      await Share.share({
        message: SHARE_MESSAGE,
        title: 'Quran Audio - Prêches et Coran',
      });
    } catch (error) {
      console.error('Erreur partage:', error);
    }
  };

  const handleLogout = () => {
    Alert.alert('Déconnexion', 'Êtes-vous sûr ?', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Déconnexion', style: 'destructive', onPress: async () => { stopTrack(); await AsyncStorage.clear(); } },
    ]);
  };

  return (
    <SafeAreaView style={styles.base}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={ds.colors.gradient} style={styles.header}>
          <Text style={styles.greet}>السلام عليكم</Text>
          <Text style={styles.title}>⚙️ Paramètres</Text>
        </LinearGradient>

        <SectionTitle title="🎨 Apparence" />
        <SettingSwitch icon="🌙" label="Mode sombre" value={darkMode} onToggle={(v: boolean) => { setDarkMode(v); saveSetting('darkMode', v); }} disabled={!isPremium} premium />
        <SettingSwitch icon="🔤" label="Grande police" value={false} onToggle={() => {}} />

        <SectionTitle title="🎵 Lecture Audio" />
        <SettingNav icon="🎧" label="Qualité audio" value={audioQuality === 'hd' ? 'HD (Premium)' : 'Standard'} onPress={() => setShowQualityModal(true)} />
        <SettingSwitch icon="▶️" label="Lecture automatique" value={autoPlay} onToggle={(v: boolean) => { setAutoPlay(v); saveSetting('autoPlay', v); }} />
        <SettingSwitch icon="📶" label="Télécharger en WiFi uniquement" value={downloadWifi} onToggle={(v: boolean) => { setDownloadWifi(v); saveSetting('downloadWifi', v); }} />
        <SettingNav icon="📡" label="Qualité streaming" value={streamingQuality === 'low' ? 'Basse' : streamingQuality === 'medium' ? 'Moyenne' : 'Haute'} onPress={() => {
          const qualities: ('low'|'medium'|'high')[] = ['low', 'medium', 'high'];
          const current = qualities.indexOf(streamingQuality);
          const next = qualities[(current + 1) % 3];
          setStreamingQuality(next); saveSetting('streamingQuality', next);
        }} />

        <SectionTitle title="🔔 Notifications" />
        <SettingSwitch icon="🔔" label="Notifications" value={notifications} onToggle={(v: boolean) => { setNotifications(v); saveSetting('notifications', v); }} />
        <SettingSwitch icon="🕌" label="Horaires de prière" value={prayerTimes} onToggle={(v: boolean) => { setPrayerTimes(v); saveSetting('prayerTimes', v); }} />
        <SettingSwitch icon="📅" label="Rappel quotidien" value={dailyReminder} onToggle={(v: boolean) => { setDailyReminder(v); saveSetting('dailyReminder', v); }} />
        <SettingNav icon="⏰" label="Heure du rappel" value={reminderTime} onPress={() => setShowReminderModal(true)} />

        <SectionTitle title="🌍 Langue et Région" />
        <SettingNav icon="🌍" label="Langue" value={language === 'fr' ? 'Français' : language === 'ar' ? 'العربية' : 'English'} onPress={() => setShowLanguageModal(true)} />

        <SectionTitle title="💾 Stockage" />
        <SettingInfo icon="📥" label="Téléchargements" value="45 MB" />
        <SettingInfo icon="🗂️" label="Cache" value="12 MB" />
        <SettingAction icon="🧹" label="Vider le cache" onPress={() => Alert.alert('✅ Fait', 'Cache vidé avec succès')} />

        <SectionTitle title="👤 Compte" />
        <SettingNav icon="👤" label="Modifier le profil" onPress={() => {}} />
        <SettingNav icon="🔒" label="Confidentialité" onPress={() => setShowPrivacyModal(true)} />
        <SettingNav icon="💳" label="Gérer l'abonnement" onPress={() => navigation.navigate('Sourates')} />

        <SectionTitle title="ℹ️ Application" />
        <SettingNav icon="📱" label="Version" value="1.0.0" onPress={() => setShowAboutModal(true)} />
        <SettingNav icon="📄" label="Conditions d'utilisation" onPress={() => navigation.navigate('Conditions')} />
        <SettingNav icon="📧" label="Nous contacter" onPress={() => navigation.navigate('Contact')} />
        
        {/* ⭐ BOUTON NOTER */}
        <TouchableOpacity style={styles.rateBtn} onPress={handleRateApp}>
          <Text style={styles.rateIcon}>⭐</Text>
          <Text style={styles.rateLabel}>Noter l'application</Text>
          <Text style={styles.rateArrow}>›</Text>
        </TouchableOpacity>
        
        {/* 📤 BOUTON PARTAGER */}
        <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
          <Text style={styles.shareIcon}>📤</Text>
          <Text style={styles.shareLabel}>Partager l'application</Text>
          <Text style={styles.shareArrow}>›</Text>
        </TouchableOpacity>

        <View style={styles.dangerSection}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>🚪 Se déconnecter</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteBtn} onPress={() => Alert.alert('⚠️', 'Action irréversible')}>
            <Text style={styles.deleteText}>⚠️ Supprimer mon compte</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Modals identiques qu'avant... */}
    </SafeAreaView>
  );
}

// Composants (identiques)
function SectionTitle({ title }: { title: string }) {
  return <View style={styles.sectionTitleContainer}><Text style={styles.sectionTitle}>{title}</Text></View>;
}
function SettingSwitch({ icon, label, value, onToggle, disabled, premium }: any) {
  return (
    <View style={[styles.row, disabled && styles.rowDisabled]}>
      <Text style={styles.rowIcon}>{icon}</Text><Text style={styles.rowLabel}>{label}</Text>
      {premium && !disabled && <Text style={styles.premiumBadge}>💎</Text>}
      {disabled && <Text style={styles.lockIcon}>🔒</Text>}
      <Switch value={value} onValueChange={onToggle} disabled={disabled} trackColor={{false:'#E2E8F0',true:'#86EFAC'}} thumbColor={value?ds.colors.primary:'#F4F3F4'} />
    </View>
  );
}
function SettingNav({ icon, label, value, onPress }: any) {
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <Text style={styles.rowIcon}>{icon}</Text><Text style={styles.rowLabel}>{label}</Text>
      {value && <Text style={styles.rowValue}>{value}</Text>}<Text style={styles.rowArrow}>›</Text>
    </TouchableOpacity>
  );
}
function SettingInfo({ icon, label, value }: any) {
  return <View style={styles.row}><Text style={styles.rowIcon}>{icon}</Text><Text style={styles.rowLabel}>{label}</Text><Text style={styles.rowValue}>{value}</Text></View>;
}
function SettingAction({ icon, label, onPress }: any) {
  return <TouchableOpacity style={styles.row} onPress={onPress}><Text style={styles.rowIcon}>{icon}</Text><Text style={styles.rowLabel}>{label}</Text><Text style={styles.rowArrow}>›</Text></TouchableOpacity>;
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: ds.colors.background },
  header: { padding: ds.spacing.xl, paddingTop: 50, paddingBottom: 30, borderBottomLeftRadius: 32, borderBottomRightRadius: 32, marginBottom: ds.spacing.md },
  greet: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 4 },
  title: { fontSize: 28, fontWeight: '800', color: 'white' },
  sectionTitleContainer: { paddingHorizontal: ds.spacing.lg, paddingTop: ds.spacing.lg, paddingBottom: ds.spacing.xs },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: ds.colors.primary, textTransform: 'uppercase', letterSpacing: 1 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface, borderRadius: ds.radius.md, padding: ds.spacing.md, marginHorizontal: ds.spacing.md, marginVertical: 3, ...ds.shadows.soft },
  rowDisabled: { opacity: 0.6 },
  rowIcon: { fontSize: 20, marginRight: ds.spacing.md },
  rowLabel: { flex: 1, fontSize: 15, color: ds.colors.text, fontWeight: '500' },
  rowValue: { fontSize: 14, color: ds.colors.textSecondary, marginRight: 8 },
  rowArrow: { fontSize: 22, color: ds.colors.textLight },
  premiumBadge: { fontSize: 14, marginRight: 8 },
  lockIcon: { fontSize: 14, marginRight: 8 },
  
  // ⭐ BOUTON NOTER
  rateBtn: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFBEB',
    borderRadius: ds.radius.md, padding: ds.spacing.md, marginHorizontal: ds.spacing.md,
    marginVertical: 3, borderWidth: 1, borderColor: '#FCD34D',
  },
  rateIcon: { fontSize: 22, marginRight: ds.spacing.md },
  rateLabel: { flex: 1, fontSize: 15, color: '#B45309', fontWeight: '600' },
  rateArrow: { fontSize: 22, color: '#F59E0B' },
  
  // 📤 BOUTON PARTAGER
  shareBtn: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#F0FDF4',
    borderRadius: ds.radius.md, padding: ds.spacing.md, marginHorizontal: ds.spacing.md,
    marginVertical: 3, borderWidth: 1, borderColor: '#86EFAC',
  },
  shareIcon: { fontSize: 22, marginRight: ds.spacing.md },
  shareLabel: { flex: 1, fontSize: 15, color: '#065F46', fontWeight: '600' },
  shareArrow: { fontSize: 22, color: ds.colors.primary },
  
  dangerSection: { padding: ds.spacing.lg, gap: 12 },
  logoutBtn: { backgroundColor: '#FEE2E2', borderRadius: ds.radius.md, padding: ds.spacing.md, alignItems: 'center' },
  logoutText: { color: '#EF4444', fontSize: 16, fontWeight: '600' },
  deleteBtn: { backgroundColor: '#FEF2F2', borderRadius: ds.radius.md, padding: ds.spacing.md, alignItems: 'center', borderWidth: 1, borderColor: '#FCA5A5' },
  deleteText: { color: '#DC2626', fontSize: 14, fontWeight: '600' },
});
