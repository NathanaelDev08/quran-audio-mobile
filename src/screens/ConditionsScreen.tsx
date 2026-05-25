import React from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DesignSystem as ds } from '../design/system';

export default function ConditionsScreen({ navigation }: any) {
  return (
    <SafeAreaView style={styles.base}>
      <LinearGradient colors={ds.colors.gradient} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>← Retour</Text>
        </TouchableOpacity>
        <Text style={styles.title}>📄 Conditions d'Utilisation</Text>
        <Text style={styles.subtitle}>Dernière mise à jour : Juin 2024</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Section title="1. Acceptation des Conditions">
          En utilisant l'application Quran Audio, vous acceptez les présentes conditions d'utilisation. 
          Si vous n'acceptez pas ces conditions, veuillez ne pas utiliser l'application.
        </Section>

        <Section title="2. Description du Service">
          Quran Audio est une application de prêches et récitations du Saint Coran. 
          Elle permet aux utilisateurs d'écouter des contenus audio islamiques, 
          de créer des favoris et de télécharger du contenu pour une écoute hors-ligne.
        </Section>

        <Section title="3. Compte Utilisateur">
          Pour accéder à certaines fonctionnalités, vous devez créer un compte. 
          Vous êtes responsable de la confidentialité de vos identifiants. 
          Vous devez fournir des informations exactes et les maintenir à jour.
        </Section>

        <Section title="4. Abonnement Premium">
          L'abonnement Premium donne accès à des fonctionnalités supplémentaires :
          {'\n'}- Écoute illimitée{'\n'}- Qualité audio HD{'\n'}- Téléchargement hors-ligne{'\n'}- Suppression des publicités
          {'\n\n'}Les paiements sont traités par nos partenaires agréés (Orange Money, MTN Money, Wave, etc.).
          L'abonnement se renouvelle automatiquement jusqu'à annulation.
        </Section>

        <Section title="5. Propriété Intellectuelle">
          Tout le contenu audio et visuel disponible sur Quran Audio est protégé par les lois 
          sur la propriété intellectuelle. Vous ne pouvez pas redistribuer, modifier ou utiliser 
          le contenu à des fins commerciales sans autorisation.
        </Section>

        <Section title="6. Utilisation Acceptable">
          Vous vous engagez à :{'\n'}
          - Ne pas utiliser l'application à des fins illégales{'\n'}
          - Ne pas tenter de pirater ou endommager l'application{'\n'}
          - Ne pas partager votre compte avec des tiers{'\n'}
          - Respecter les droits des autres utilisateurs
        </Section>

        <Section title="7. Limitation de Responsabilité">
          Quran Audio est fourni "tel quel". Nous ne garantissons pas que le service 
          sera ininterrompu ou exempt d'erreurs. Nous ne sommes pas responsables des 
          dommages indirects liés à l'utilisation de l'application.
        </Section>

        <Section title="8. Résiliation">
          Nous nous réservons le droit de suspendre ou de résilier votre compte en cas 
          de violation des présentes conditions. Vous pouvez également supprimer votre 
          compte à tout moment depuis les paramètres.
        </Section>

        <Section title="9. Modification des Conditions">
          Nous pouvons modifier ces conditions à tout moment. Les modifications seront 
          publiées dans l'application. L'utilisation continue de l'application après 
          modification constitue votre acceptation.
        </Section>

        <Section title="10. Contact">
          Pour toute question concernant ces conditions :{'\n'}
          📧 Email : contact@quranaudio.com{'\n'}
          📞 Téléphone : +225 XX XX XX XX{'\n'}
          📍 Adresse : Abidjan, Côte d'Ivoire
        </Section>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Text style={styles.sectionText}>{children}</Text>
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
  section: { marginBottom: ds.spacing.lg, backgroundColor: ds.colors.surface, borderRadius: ds.radius.md, padding: ds.spacing.md, ...ds.shadows.soft },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: ds.colors.primary, marginBottom: 8 },
  sectionText: { fontSize: 14, color: ds.colors.textSecondary, lineHeight: 22 },
});
