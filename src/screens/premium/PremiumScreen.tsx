import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView,
  TextInput, Alert, Modal
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../../design/system';
import { usePremium } from '../../contexts/PremiumContext';
import { PAYMENT_METHODS, PLANS, COUNTRIES } from '../../constants/payments';

export default function PremiumScreen() {
  const { isPremium, plan, subscribe, cancelSubscription } = usePremium();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [showPayment, setShowPayment] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [country, setCountry] = useState(COUNTRIES[0]);

  const handleSubscribe = () => {
    if (!selectedMethod) {
      Alert.alert('Paiement', 'Veuillez choisir une méthode de paiement');
      return;
    }
    
    const planData = PLANS.find(p => p.id === selectedPlan);
    
    Alert.alert(
      'Confirmer le paiement',
      `${planData?.name}\nMontant : ${planData?.monthlyXOF.toLocaleString()} FCFA/mois\nMéthode : ${PAYMENT_METHODS.find(m => m.id === selectedMethod)?.name}`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Payer maintenant',
          onPress: () => {
            // Simulation de paiement
            setTimeout(() => {
              subscribe(selectedPlan);
              setShowPayment(false);
              Alert.alert('✅ Paiement réussi !', 'Bienvenue sur Quran Audio Premium !');
            }, 2000);
          },
        },
      ]
    );
  };

  if (isPremium) {
    return (
      <SafeAreaView style={styles.base}>
        <ScrollView>
          <LinearGradient colors={['#D4AF37','#C5A028']} style={styles.header}>
            <Text style={styles.emoji}>👑</Text>
            <Text style={styles.title}>Premium Actif</Text>
            <Text style={styles.subtitle}>Plan {plan === 'monthly' ? 'Mensuel' : 'Annuel'}</Text>
          </LinearGradient>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>✅ Vos Avantages</Text>
            <Benefit text="Écoute illimitée" />
            <Benefit text="Qualité audio HD" />
            <Benefit text="Téléchargement offline" />
            <Benefit text="Sans publicité" />
            <Benefit text="Mode sombre exclusif" />
          </View>
          <TouchableOpacity style={styles.cancelBtn} onPress={cancelSubscription}>
            <Text style={styles.cancelText}>Annuler l'abonnement</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  if (showPayment) {
    return (
      <SafeAreaView style={styles.base}>
        <ScrollView>
          <LinearGradient colors={['#D4AF37','#B8960F']} style={styles.header}>
            <TouchableOpacity onPress={() => setShowPayment(false)} style={styles.backBtn}>
              <Text style={styles.backText}>← Retour</Text>
            </TouchableOpacity>
            <Text style={styles.emoji}>💳</Text>
            <Text style={styles.title}>Paiement</Text>
            <Text style={styles.subtitle}>
              {PLANS.find(p => p.id === selectedPlan)?.monthlyXOF.toLocaleString()} FCFA/mois
            </Text>
          </LinearGradient>

          {/* Sélection Pays */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🌍 Votre pays</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {COUNTRIES.slice(0, 5).map(c => (
                <TouchableOpacity
                  key={c.code}
                  style={[styles.countryChip, country.code === c.code && styles.countryChipActive]}
                  onPress={() => setCountry(c)}
                >
                  <Text style={styles.countryFlag}>{c.flag}</Text>
                  <Text style={styles.countryName}>{c.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Méthodes de Paiement */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💳 Méthode de paiement</Text>
            {PAYMENT_METHODS.filter(m => m.countries.includes(country.code)).map(method => (
              <TouchableOpacity
                key={method.id}
                style={[styles.methodCard, selectedMethod === method.id && styles.methodSelected]}
                onPress={() => setSelectedMethod(method.id)}
              >
                <Text style={styles.methodIcon}>{method.icon}</Text>
                <View style={styles.methodInfo}>
                  <Text style={styles.methodName}>{method.name}</Text>
                  <Text style={styles.methodProviders}>
                    {method.providers.join(' • ')}
                  </Text>
                </View>
                {selectedMethod === method.id && <Text style={styles.checkmark}>✅</Text>}
              </TouchableOpacity>
            ))}
          </View>

          {/* Numéro de téléphone pour Mobile Money */}
          {selectedMethod && ['orange_money', 'mtn_money', 'moov_money'].includes(selectedMethod) && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📱 Numéro {PAYMENT_METHODS.find(m => m.id === selectedMethod)?.name}</Text>
              <View style={styles.phoneInput}>
                <Text style={styles.phoneCode}>{country.phoneCode}</Text>
                <TextInput
                  style={styles.input}
                  placeholder="XX XX XX XX"
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  keyboardType="phone-pad"
                  maxLength={10}
                  placeholderTextColor="#94A3B8"
                />
              </View>
            </View>
          )}

          {/* Bouton Payer */}
          <TouchableOpacity style={styles.payBtn} onPress={handleSubscribe}>
            <LinearGradient colors={['#D4AF37','#C5A028']} style={styles.payGradient}>
              <Text style={styles.payText}>
                💰 Payer {PLANS.find(p => p.id === selectedPlan)?.monthlyXOF.toLocaleString()} FCFA
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.base}>
      <ScrollView>
        <LinearGradient colors={['#D4AF37','#B8960F']} style={styles.header}>
          <Text style={styles.emoji}>💎</Text>
          <Text style={styles.title}>Quran Audio Premium</Text>
          <Text style={styles.subtitle}>Débloquez tout le contenu</Text>
        </LinearGradient>

        {/* Plans en FCFA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choisissez votre plan</Text>
          
          <TouchableOpacity
            style={[styles.planCard, selectedPlan === 'monthly' && styles.planSelected]}
            onPress={() => setSelectedPlan('monthly')}
          >
            <View>
              <Text style={styles.planName}>Mensuel</Text>
              <Text style={styles.planPrice}>3 000 <Text style={styles.planCurrency}>FCFA</Text></Text>
              <Text style={styles.planPeriod}>/mois</Text>
            </View>
            {selectedPlan === 'monthly' && <Text style={styles.checkmark}>✅</Text>}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.planCard, styles.planBest, selectedPlan === 'yearly' && styles.planSelected]}
            onPress={() => setSelectedPlan('yearly')}
          >
            <View style={styles.bestBadge}>
              <Text style={styles.bestBadgeText}>🔥 -17%</Text>
            </View>
            <View>
              <Text style={styles.planName}>Annuel</Text>
              <Text style={styles.planPrice}>25 000 <Text style={styles.planCurrency}>FCFA</Text></Text>
              <Text style={styles.planPeriod}>/an (2 083 FCFA/mois)</Text>
            </View>
            {selectedPlan === 'yearly' && <Text style={styles.checkmark}>✅</Text>}
          </TouchableOpacity>
        </View>

        {/* Bouton */}
        <TouchableOpacity style={styles.subscribeBtn} onPress={() => setShowPayment(true)}>
          <LinearGradient colors={['#D4AF37','#C5A028']} style={styles.subscribeGradient}>
            <Text style={styles.subscribeText}>
              💎 S'abonner ({selectedPlan === 'monthly' ? '3 000 FCFA/mois' : '25 000 FCFA/an'})
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Méthodes acceptées */}
        <View style={styles.section}>
          <Text style={styles.methodsTitle}>Paiements acceptés</Text>
          <View style={styles.methodsRow}>
            <PaymentChip icon="🟠" name="Orange Money" />
            <PaymentChip icon="🟡" name="MTN Money" />
            <PaymentChip icon="🌊" name="Wave" />
            <PaymentChip icon="💳" name="Carte" />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Benefit({ text }: { text: string }) {
  return (
    <View style={styles.benefitRow}>
      <Text style={styles.benefitIcon}>✅</Text>
      <Text style={styles.benefitText}>{text}</Text>
    </View>
  );
}

function PaymentChip({ icon, name }: { icon: string; name: string }) {
  return (
    <View style={styles.paymentChip}>
      <Text style={styles.paymentChipIcon}>{icon}</Text>
      <Text style={styles.paymentChipText}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: { flex: 1, backgroundColor: ds.colors.background },
  header: { padding: ds.spacing.xl, alignItems: 'center', paddingTop: 50, paddingBottom: 30, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  backBtn: { position: 'absolute', top: 50, left: 16 },
  backText: { color: 'white', fontSize: 16 },
  emoji: { fontSize: 64, marginBottom: ds.spacing.md },
  title: { fontSize: 28, fontWeight: '800', color: 'white' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  
  section: { padding: ds.spacing.lg },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: ds.colors.text, marginBottom: 16 },
  
  countryChip: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    paddingHorizontal: 16, paddingVertical: 10, borderRadius: ds.radius.full,
    marginRight: 8, borderWidth: 1, borderColor: '#E2E8F0', gap: 6,
  },
  countryChipActive: { borderColor: '#D4AF37', backgroundColor: '#FFFBEB' },
  countryFlag: { fontSize: 20 },
  countryName: { fontSize: 13, fontWeight: '500', color: ds.colors.text },
  
  methodCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.lg, padding: ds.spacing.md, marginBottom: 10,
    borderWidth: 2, borderColor: '#E2E8F0', ...ds.shadows.soft,
  },
  methodSelected: { borderColor: '#D4AF37', backgroundColor: '#FFFBEB' },
  methodIcon: { fontSize: 36, marginRight: ds.spacing.md },
  methodInfo: { flex: 1 },
  methodName: { fontSize: 16, fontWeight: '700', color: ds.colors.text },
  methodProviders: { fontSize: 12, color: ds.colors.textLight, marginTop: 4 },
  checkmark: { fontSize: 24 },
  
  phoneInput: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    borderRadius: ds.radius.md, paddingHorizontal: ds.spacing.md,
    borderWidth: 1, borderColor: '#E2E8F0',
  },
  phoneCode: { fontSize: 16, fontWeight: '600', color: ds.colors.text, marginRight: 8 },
  input: { flex: 1, paddingVertical: 16, fontSize: 18, color: ds.colors.text, letterSpacing: 2 },
  
  planCard: {
    backgroundColor: ds.colors.surface, borderRadius: ds.radius.lg, padding: ds.spacing.lg,
    marginBottom: 12, borderWidth: 2, borderColor: '#E2E8F0', flexDirection: 'row',
    justifyContent: 'space-between', alignItems: 'center', ...ds.shadows.soft,
  },
  planSelected: { borderColor: '#D4AF37', backgroundColor: '#FFFBEB' },
  planBest: { position: 'relative' },
  bestBadge: { position: 'absolute', top: -12, right: 12, backgroundColor: '#EF4444', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  bestBadgeText: { color: 'white', fontSize: 11, fontWeight: '700' },
  planName: { fontSize: 18, fontWeight: '700', color: ds.colors.text },
  planPrice: { fontSize: 28, fontWeight: '800', color: '#D4AF37', marginTop: 4 },
  planCurrency: { fontSize: 14, fontWeight: '400' },
  planPeriod: { fontSize: 13, color: ds.colors.textSecondary, marginTop: 2 },
  
  subscribeBtn: { marginHorizontal: ds.spacing.lg, borderRadius: ds.radius.full, overflow: 'hidden', ...ds.shadows.glass, marginBottom: 16 },
  subscribeGradient: { paddingVertical: 18, alignItems: 'center' },
  subscribeText: { color: 'white', fontSize: 18, fontWeight: '700' },
  
  payBtn: { marginHorizontal: ds.spacing.lg, borderRadius: ds.radius.full, overflow: 'hidden', ...ds.shadows.glass, marginBottom: 32, marginTop: 8 },
  payGradient: { paddingVertical: 18, alignItems: 'center' },
  payText: { color: 'white', fontSize: 18, fontWeight: '700' },
  
  methodsTitle: { fontSize: 14, fontWeight: '600', color: ds.colors.textSecondary, marginBottom: 12, textAlign: 'center' },
  methodsRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  paymentChip: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: ds.colors.surface,
    paddingHorizontal: 12, paddingVertical: 8, borderRadius: ds.radius.full,
    borderWidth: 1, borderColor: '#E2E8F0', gap: 4,
  },
  paymentChipIcon: { fontSize: 16 },
  paymentChipText: { fontSize: 12, fontWeight: '500', color: ds.colors.textSecondary },
  
  card: { backgroundColor: ds.colors.surface, borderRadius: ds.radius.lg, padding: ds.spacing.lg, margin: ds.spacing.md, ...ds.shadows.soft },
  cardTitle: { fontSize: 18, fontWeight: '700', color: ds.colors.text, marginBottom: 16 },
  benefitRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 8 },
  benefitIcon: { fontSize: 16 },
  benefitText: { fontSize: 15, color: ds.colors.text, fontWeight: '500' },
  
  cancelBtn: { margin: ds.spacing.lg, backgroundColor: '#FEE2E2', borderRadius: ds.radius.md, padding: ds.spacing.md, alignItems: 'center' },
  cancelText: { color: '#EF4444', fontSize: 16, fontWeight: '600' },
});
