import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';

export default function RegisterScreen({ onRegister, onLogin }: { onRegister: () => void; onLogin: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [cpw, setCpw] = useState('');
  const [terms, setTerms] = useState(false);

  const submit = () => {
    if (!name || !email || !pw || !cpw) { Alert.alert('Erreur', 'Tous les champs requis'); return; }
    if (pw !== cpw) { Alert.alert('Erreur', 'Mots de passe différents'); return; }
    if (!terms) { Alert.alert('Erreur', 'Acceptez les conditions'); return; }
    onRegister();
  };

  return (
    <ScrollView contentContainerStyle={styles.base}>
      <LinearGradient colors={ds.colors.gradient} style={styles.header}>
        <Text style={styles.emoji}>🕌</Text>
        <Text style={styles.hTitle}>Créer un compte</Text>
        <Text style={styles.hSub}>Rejoignez la communauté</Text>
      </LinearGradient>
      <View style={styles.form}>
        <Input icon="👤" placeholder="Nom complet" value={name} onChange={setName} />
        <Input icon="📧" placeholder="Email" value={email} onChange={setEmail} keyboard="email-address" />
        <Input icon="🔒" placeholder="Mot de passe" value={pw} onChange={setPw} secure />
        <Input icon="🔐" placeholder="Confirmer" value={cpw} onChange={setCpw} secure />
        <View style={styles.termsRow}>
          <Switch value={terms} onValueChange={setTerms} trackColor={{ false: '#E2E8F0', true: '#86EFAC' }} thumbColor={terms ? ds.colors.primary : '#F4F3F4'} />
          <Text style={styles.termsText}>J'accepte les <Text style={styles.link}>Conditions</Text> et la <Text style={styles.link}>Politique</Text></Text>
        </View>
        <TouchableOpacity style={[styles.btn, !terms && styles.btnDisabled]} onPress={submit} disabled={!terms}>
          <LinearGradient colors={terms ? ds.colors.gradient : ['#CBD5E1','#94A3B8']} style={styles.btnGrad}><Text style={styles.btnText}>Créer mon compte</Text></LinearGradient>
        </TouchableOpacity>
        <View style={styles.row}>
          <Text style={styles.gray}>Déjà un compte ? </Text>
          <TouchableOpacity onPress={onLogin}><Text style={styles.link}>Se connecter</Text></TouchableOpacity>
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
  header: { padding: ds.spacing.xxl, alignItems: 'center', borderBottomLeftRadius: 40, borderBottomRightRadius: 40, paddingTop: 60, paddingBottom: 40 },
  emoji: { fontSize: 64, marginBottom: ds.spacing.md },
  hTitle: { fontSize: 28, fontWeight: '800', color: 'white' },
  hSub: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  form: { padding: ds.spacing.lg, marginTop: -20 },
  inpWrap: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, paddingHorizontal: ds.spacing.md, marginBottom: ds.spacing.md,
    borderWidth: 1, borderColor: '#E2E8F0', ...ds.shadows.soft,
  },
  inpIcon: { fontSize: 18, marginRight: ds.spacing.sm },
  inp: { flex: 1, paddingVertical: 16, fontSize: 16, color: ds.colors.text },
  termsRow: { flexDirection: 'row', alignItems: 'flex-start', gap: ds.spacing.sm, marginBottom: ds.spacing.lg },
  termsText: { flex: 1, fontSize: 13, color: ds.colors.textSecondary, lineHeight: 18 },
  link: { color: ds.colors.primary, fontWeight: '600' },
  btn: { borderRadius: ds.radius.full, overflow: 'hidden', ...ds.shadows.glass, marginBottom: ds.spacing.lg },
  btnDisabled: { opacity: 0.6 },
  btnGrad: { paddingVertical: 18, alignItems: 'center' },
  btnText: { color: 'white', fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'center' },
  gray: { color: ds.colors.textSecondary, fontSize: 14 },
});
