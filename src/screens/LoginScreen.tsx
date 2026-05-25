import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';

export default function LoginScreen({ onLogin, onRegister }: { onLogin: () => void; onRegister: () => void }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');

  const submit = () => {
    if (!email.trim() || !pw.trim()) { Alert.alert('Erreur', 'Remplissez tous les champs'); return; }
    onLogin();
  };

  return (
    <ScrollView contentContainerStyle={styles.base} keyboardShouldPersistTaps="handled">
      <LinearGradient colors={ds.colors.gradient} style={styles.header}>
        <Text style={styles.emoji}>📖</Text>
        <Text style={styles.hTitle}>Quran Audio</Text>
        <Text style={styles.hSub}>Connectez-vous</Text>
      </LinearGradient>
      <View style={styles.form}>
        <Input icon="📧" placeholder="votre@email.com" value={email} onChange={setEmail} keyboard="email-address" />
        <Input icon="🔒" placeholder="Mot de passe" value={pw} onChange={setPw} secure />
        <TouchableOpacity style={styles.loginBtn} onPress={submit}>
          <LinearGradient colors={ds.colors.gradient} style={styles.btnGrad}><Text style={styles.btnText}>Se connecter</Text></LinearGradient>
        </TouchableOpacity>
        <View style={styles.row}>
          <Text style={styles.gray}>Pas de compte ? </Text>
          <TouchableOpacity onPress={onRegister}><Text style={styles.link}>S'inscrire</Text></TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

function Input({ icon, placeholder, value, onChange, secure, keyboard }: any) {
  return (
    <View style={styles.inpWrap}>
      <Text style={styles.inpIcon}>{icon}</Text>
      <TextInput style={styles.inp} placeholder={placeholder} value={value} onChangeText={onChange}
        secureTextEntry={secure} keyboardType={keyboard} autoCapitalize="none" placeholderTextColor="#94A3B8" />
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flexGrow: 1, backgroundColor: ds.colors.background },
  header: { padding: ds.spacing.xxl, alignItems: 'center', borderBottomLeftRadius: 40, borderBottomRightRadius: 40, paddingTop: 80, paddingBottom: 50 },
  emoji: { fontSize: 64, marginBottom: ds.spacing.md },
  hTitle: { fontSize: 32, fontWeight: '800', color: 'white' },
  hSub: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  form: { padding: ds.spacing.lg, marginTop: -20 },
  inpWrap: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, paddingHorizontal: ds.spacing.md, marginBottom: ds.spacing.md,
    borderWidth: 1, borderColor: '#E2E8F0', ...ds.shadows.soft,
  },
  inpIcon: { fontSize: 18, marginRight: ds.spacing.sm },
  inp: { flex: 1, paddingVertical: 16, fontSize: 16, color: ds.colors.text },
  loginBtn: { borderRadius: ds.radius.full, overflow: 'hidden', ...ds.shadows.glass, marginTop: ds.spacing.md },
  btnGrad: { paddingVertical: 18, alignItems: 'center' },
  btnText: { color: 'white', fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'center', marginTop: ds.spacing.lg },
  gray: { color: ds.colors.textSecondary, fontSize: 14 },
  link: { color: ds.colors.primary, fontWeight: '700', fontSize: 14 },
});
