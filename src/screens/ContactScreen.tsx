import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView,
  ScrollView, Alert, KeyboardAvoidingView, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';

export default function ContactScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (!name || !email || !subject || !message) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs');
      return;
    }

    setSending(true);
    
    // Simulation d'envoi
    setTimeout(() => {
      setSending(false);
      Alert.alert(
        '✅ Message envoyé !',
        'Merci de nous avoir contacté. Nous vous répondrons dans les 24-48 heures.',
        [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 1500);
  };

  const quickMessages = [
    'Problème technique',
    'Suggestion de prêche',
    'Question sur l\'abonnement',
    'Signaler un bug',
    'Demande de partenariat',
    'Autre',
  ];

  return (
    <SafeAreaView style={styles.base}>
      <LinearGradient colors={ds.colors.gradient} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>📧 Nous Contacter</Text>
        <Text style={styles.subtitle}>Nous sommes là pour vous aider</Text>
      </LinearGradient>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          {/* Info */}
          <View style={styles.infoCard}>
            <InfoRow icon="📧" text="contact@quranaudio.com" />
            <InfoRow icon="📞" text="+225 07 08 43 21 72" />
            <InfoRow icon="📍" text="Abidjan, Côte d'Ivoire" />
            <InfoRow icon="🕐" text="Lun-Ven : 9h-18h GMT" />
          </View>

          {/* Sujets rapides */}
          <Text style={styles.sectionTitle}>Sujet du message</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.quickSubjects}>
            {quickMessages.map((q, i) => (
              <TouchableOpacity
                key={i}
                style={[styles.chip, subject === q && styles.chipActive]}
                onPress={() => setSubject(q)}
              >
                <Text style={[styles.chipText, subject === q && styles.chipTextActive]}>{q}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Formulaire */}
          <View style={styles.form}>
            <InputField icon="👤" placeholder="Nathanael KOUASSI" value={name} onChange={setName} />
            <InputField icon="📧" placeholder="nathanaelkouassi55@gmail.com" value={email} onChange={setEmail} keyboard="email-address" />
            <InputField icon="📝" placeholder="Sujet" value={subject} onChange={setSubject} />
            <View style={styles.messageContainer}>
              <Text style={styles.messageIcon}>💬</Text>
              <TextInput
                style={styles.messageInput}
                placeholder="Votre message..."
                value={message}
                onChangeText={setMessage}
                multiline
                numberOfLines={5}
                textAlignVertical="top"
                placeholderTextColor="#94A3B8"
              />
            </View>
          </View>

          {/* Bouton Envoyer */}
          <TouchableOpacity
            style={[styles.sendBtn, sending && styles.sendingBtn]}
            onPress={handleSend}
            disabled={sending}
          >
            <LinearGradient colors={ds.colors.gradient} style={styles.sendGradient}>
              <Text style={styles.sendText}>
                {sending ? '⏳ Envoi en cours...' : '📤 Envoyer le message'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.guarantee}>
            Nous répondons généralement sous 24-48 heures
          </Text>

          <View style={{ height: 40 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function InfoRow({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
}

function InputField({ icon, placeholder, value, onChange, keyboard }: any) {
  return (
    <View style={styles.inputWrap}>
      <Text style={styles.inputIcon}>{icon}</Text>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChange}
        keyboardType={keyboard}
        autoCapitalize="none"
        placeholderTextColor="#94A3B8"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: ds.colors.background },
  header: { padding: ds.spacing.xl, paddingTop: 50, paddingBottom: 30, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { color: 'white', fontSize: 16, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '800', color: 'white' },
  subtitle: { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4 },
  
  content: { padding: ds.spacing.lg },
  
  infoCard: { backgroundColor: ds.colors.surface, borderRadius: ds.radius.lg, padding: ds.spacing.md, marginBottom: ds.spacing.lg, ...ds.shadows.soft },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 8, gap: 12 },
  infoIcon: { fontSize: 20, width: 30 },
  infoText: { fontSize: 14, color: ds.colors.textSecondary },
  
  sectionTitle: { fontSize: 16, fontWeight: '700', color: ds.colors.text, marginBottom: 12 },
  quickSubjects: { marginBottom: ds.spacing.lg },
  chip: {
    backgroundColor: ds.colors.surface, paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: ds.radius.full, marginRight: 8, borderWidth: 1, borderColor: '#E2E8F0',
  },
  chipActive: { backgroundColor: ds.colors.primary, borderColor: ds.colors.primary },
  chipText: { fontSize: 13, color: ds.colors.textSecondary, fontWeight: '500' },
  chipTextActive: { color: 'white' },
  
  form: { gap: 12, marginBottom: ds.spacing.lg },
  inputWrap: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, paddingHorizontal: ds.spacing.md,
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  inputIcon: { fontSize: 18, marginRight: ds.spacing.sm },
  input: { flex: 1, paddingVertical: 14, fontSize: 15, color: ds.colors.text },
  messageContainer: {
    flexDirection: 'row', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, paddingHorizontal: ds.spacing.md, paddingTop: 14,
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  messageIcon: { fontSize: 18, marginRight: ds.spacing.sm, marginTop: 2 },
  messageInput: { flex: 1, fontSize: 15, color: ds.colors.text, minHeight: 100 },
  
  sendBtn: { borderRadius: ds.radius.full, overflow: 'hidden', ...ds.shadows.glass, marginBottom: 12 },
  sendingBtn: { opacity: 0.7 },
  sendGradient: { paddingVertical: 18, alignItems: 'center' },
  sendText: { color: 'white', fontSize: 18, fontWeight: '700' },
  guarantee: { textAlign: 'center', color: ds.colors.textLight, fontSize: 12 },
});
