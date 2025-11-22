import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Colors } from '@/constants/Colors';
import type { IconName } from '@/components/Icon';

export default function ServicesScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Servicios Médicos</Text>
        <Text style={styles.headerSubtitle}>Accede a todos nuestros servicios de salud</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Atención Médica</Text>
          <ServiceCard
            iconName="medical"
            title="Consulta Médica"
            description="Agenda una cita con nuestros especialistas"
            color={Colors.primary}
          />
          <ServiceCard
            iconName="phone"
            title="Telemedicina"
            description="Consultas virtuales con médicos certificados"
            color={Colors.secondary}
          />
          <ServiceCard
            iconName="stethoscope"
            title="Urgencias 24/7"
            description="Atención de emergencia las 24 horas"
            color={Colors.accent}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Laboratorio y Diagnóstico</Text>
          <ServiceCard
            iconName="flask"
            title="Análisis Clínicos"
            description="Exámenes de laboratorio completos"
            color={Colors.tertiary}
          />
          <ServiceCard
            iconName="x-ray"
            title="Imagenología"
            description="Rayos X, ecografías y tomografías"
            color={Colors.primary}
          />
          <ServiceCard
            iconName="activity"
            title="Electrocardiograma"
            description="Estudios cardiovasculares"
            color={Colors.secondary}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Farmacia y Tratamiento</Text>
          <ServiceCard
            iconName="pharmacy"
            title="Farmacia"
            description="Compra tus medicamentos con descuento"
            color={Colors.accent}
          />
          <ServiceCard
            iconName="document"
            title="Recetas Digitales"
            description="Accede a tus recetas en línea"
            color={Colors.tertiary}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Programas de Salud</Text>
          <ServiceCard
            iconName="heart"
            title="Chequeo Preventivo"
            description="Evaluaciones médicas anuales"
            color={Colors.primary}
          />
          <ServiceCard
            iconName="activity"
            title="Bienestar"
            description="Programas de nutrición y ejercicio"
            color={Colors.secondary}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface ServiceCardProps {
  iconName: IconName;
  title: string;
  description: string;
  color: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ iconName, title, description, color }) => (
  <TouchableOpacity>
    <Card style={styles.serviceCard}>
      <View style={[styles.iconContainer, { backgroundColor: color }]}>
        <Icon name={iconName} size={24} color={Colors.white} />
      </View>
      <View style={styles.serviceContent}>
        <Text style={styles.serviceTitle}>{title}</Text>
        <Text style={styles.serviceDescription}>{description}</Text>
      </View>
      <Icon name="arrow-right" size={20} color={Colors.gray300} />
    </Card>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    backgroundColor: Colors.primary,
    padding: 24,
    paddingTop: 16,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 8,
  },

  headerSubtitle: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
  },

  content: {
    flex: 1,
    padding: 20,
  },

  section: {
    marginBottom: 32,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 16,
  },

  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 16,
  },

  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },

  serviceContent: {
    flex: 1,
  },

  serviceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },

  serviceDescription: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
});