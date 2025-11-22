import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Colors } from '@/constants/Colors';
import type { IconName } from '@/components/Icon';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bienvenido</Text>
          <Text style={styles.userName}>Juan Pérez</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Icon name="bell" size={24} color={Colors.text.primary} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tarjeta de seguro */}
        <Card style={styles.insuranceCard}>
          <View style={styles.cardHeader}>
            <View style={styles.cardTitleRow}>
              <Icon name="shield-check" size={20} color={Colors.white} />
              <Text style={styles.cardTitle}>Mi Seguro</Text>
            </View>
            <Badge text="Activo" variant="success" />
          </View>
          <View style={styles.insuranceInfo}>
            <View style={styles.insuranceItem}>
              <Text style={styles.insuranceLabel}>Plan</Text>
              <Text style={styles.insuranceValue}>Plan Salud Plus</Text>
            </View>
            <View style={styles.insuranceItem}>
              <Text style={styles.insuranceLabel}>Póliza</Text>
              <Text style={styles.insuranceValue}>PS-2024-001234</Text>
            </View>
            <View style={styles.insuranceItem}>
              <Text style={styles.insuranceLabel}>Vigencia</Text>
              <Text style={styles.insuranceValue}>Hasta 31/12/2024</Text>
            </View>
          </View>
        </Card>

        {/* Próxima cita */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Próxima Cita</Text>
          <Card>
            <View style={styles.appointmentHeader}>
              <View style={styles.dateBox}>
                <Text style={styles.dateDay}>15</Text>
                <Text style={styles.dateMonth}>ENE</Text>
              </View>
              <View style={styles.appointmentInfo}>
                <Text style={styles.appointmentTitle}>Dr. María González</Text>
                <Text style={styles.appointmentSpecialty}>Cardiología</Text>
                <View style={styles.appointmentTimeRow}>
                  <Icon name="calendar" size={16} color={Colors.text.secondary} />
                  <Text style={styles.appointmentTime}>10:00 AM</Text>
                </View>
              </View>
              <Badge text="Confirmada" variant="info" />
            </View>
            <View style={styles.appointmentActions}>
              <Button
                title="Ver Detalles"
                onPress={() => {}}
                variant="outline"
                size="small"
                style={styles.actionButton}
              />
              <Button
                title="Reprogramar"
                onPress={() => {}}
                variant="primary"
                size="small"
                style={styles.actionButton}
              />
            </View>
          </Card>
        </View>

        {/* Accesos rápidos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Accesos Rápidos</Text>
          <View style={styles.quickActions}>
            <QuickActionCard
              iconName="calendar"
              title="Agendar Cita"
              color={Colors.primary}
            />
            <QuickActionCard
              iconName="document"
              title="Historial"
              color={Colors.secondary}
            />
            <QuickActionCard
              iconName="pill"
              title="Recetas"
              color={Colors.accent}
            />
            <QuickActionCard
              iconName="phone"
              title="Telemedicina"
              color={Colors.tertiary}
            />
          </View>
        </View>

        {/* Recordatorios */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recordatorios</Text>
          <Card>
            <View style={styles.reminderItem}>
              <View style={[styles.reminderIconContainer, { backgroundColor: Colors.accent }]}>
                <Icon name="pill" size={24} color={Colors.white} />
              </View>
              <View style={styles.reminderContent}>
                <Text style={styles.reminderTitle}>Tomar medicamento</Text>
                <Text style={styles.reminderTime}>Hoy, 2:00 PM - Ibuprofeno 400mg</Text>
              </View>
            </View>
          </Card>
          <Card>
            <View style={styles.reminderItem}>
              <View style={[styles.reminderIconContainer, { backgroundColor: Colors.tertiary }]}>
                <Icon name="stethoscope" size={24} color={Colors.white} />
              </View>
              <View style={styles.reminderContent}>
                <Text style={styles.reminderTitle}>Chequeo médico anual</Text>
                <Text style={styles.reminderTime}>En 15 días</Text>
              </View>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface QuickActionCardProps {
  iconName: IconName;
  title: string;
  color: string;
}

const QuickActionCard: React.FC<QuickActionCardProps> = ({ iconName, title, color }) => (
  <TouchableOpacity style={styles.quickActionCard}>
    <View style={[styles.quickActionIcon, { backgroundColor: color }]}>
      <Icon name={iconName} size={28} color={Colors.white} />
    </View>
    <Text style={styles.quickActionTitle}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.white,
  },

  greeting: {
    fontSize: 14,
    color: Colors.text.secondary,
  },

  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text.primary,
    marginTop: 2,
  },

  notificationButton: {
    position: 'relative',
    padding: 8,
  },

  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.error,
    borderWidth: 2,
    borderColor: Colors.white,
  },

  content: {
    flex: 1,
    padding: 20,
  },

  insuranceCard: {
    backgroundColor: Colors.primary,
    marginBottom: 24,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
  },

  insuranceInfo: {
    gap: 12,
  },

  insuranceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  insuranceLabel: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
  },

  insuranceValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },

  section: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 12,
  },

  appointmentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginBottom: 16,
  },

  dateBox: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    minWidth: 60,
  },

  dateDay: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },

  dateMonth: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },

  appointmentInfo: {
    flex: 1,
  },

  appointmentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },

  appointmentSpecialty: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 4,
  },

  appointmentTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  appointmentTime: {
    fontSize: 14,
    color: Colors.text.secondary,
  },

  appointmentActions: {
    flexDirection: 'row',
    gap: 12,
  },

  actionButton: {
    flex: 1,
  },

  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },

  quickActionCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    textAlign: 'center',
  },

  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  reminderIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  reminderContent: {
    flex: 1,
  },

  reminderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },

  reminderTime: {
    fontSize: 14,
    color: Colors.text.secondary,
  },
});