import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Colors } from '@/constants/Colors';
import type { IconName } from '@/components/Icon';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>RIMAC</Text>
            <Text style={styles.logoSubtext}>SEGUROS</Text>
          </View>
        </View>

        <View style={styles.heroSection}>
          <Text style={styles.title}>Tu salud, nuestra prioridad</Text>
          <Text style={styles.subtitle}>
            Gestiona tus citas médicas, accede a tu historial clínico y consulta con especialistas desde cualquier lugar.
          </Text>
        </View>

        <View style={styles.features}>
          <FeatureItem
            iconName="calendar"
            title="Citas Médicas"
            description="Programa y gestiona tus citas con especialistas"
          />
          <FeatureItem
            iconName="document"
            title="Historial Clínico"
            description="Accede a tu historial médico completo"
          />
          <FeatureItem
            iconName="pill"
            title="Recetas Digitales"
            description="Consulta tus recetas y tratamientos"
          />
          <FeatureItem
            iconName="phone"
            title="Telemedicina"
            description="Consultas médicas virtuales seguras"
          />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Iniciar Sesión"
            onPress={() => router.push('/login')}
            variant="primary"
            size="large"
            style={styles.button}
          />
          <Button
            title="Registrarse"
            onPress={() => router.push('/(tabs)')}
            variant="outline"
            size="large"
            style={styles.button}
          />
        </View>

        <Text style={styles.footer}>
          © 2024 Rimac Seguros. Todos los derechos reservados.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

interface FeatureItemProps {
  iconName: IconName;
  title: string;
  description: string;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ iconName, title, description }) => (
  <View style={styles.featureItem}>
    <View style={styles.featureIconContainer}>
      <Icon name={iconName} size={28} color={Colors.primary} />
    </View>
    <View style={styles.featureText}>
      <Text style={styles.featureTitle}>{title}</Text>
      <Text style={styles.featureDescription}>{description}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },

  content: {
    padding: 24,
  },

  header: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 40,
  },

  logoContainer: {
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 32,
    paddingHorizontal: 48,
    borderRadius: 16,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  logoText: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.white,
    letterSpacing: 4,
  },

  logoSubtext: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
    letterSpacing: 6,
    marginTop: 4,
  },

  heroSection: {
    marginBottom: 40,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 16,
    textAlign: 'center',
    letterSpacing: -0.5,
  },

  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },

  features: {
    marginBottom: 40,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    backgroundColor: Colors.surface.secondary,
    padding: 16,
    borderRadius: 12,
  },

  featureIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  featureText: {
    flex: 1,
  },

  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },

  featureDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
  },

  buttonContainer: {
    gap: 16,
    marginBottom: 24,
  },

  button: {
    width: '100%',
  },

  footer: {
    fontSize: 12,
    color: Colors.text.tertiary,
    textAlign: 'center',
    marginTop: 16,
  },
});