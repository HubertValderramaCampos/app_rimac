import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { Badge } from '@/components/Badge';
import { Colors } from '@/constants/Colors';

interface Goal {
  id: string;
  title: string;
  target: number;
  current: number;
  deadline: string;
  icon: 'home' | 'medical' | 'calendar' | 'heart';
  color: string;
}

export default function GoalsScreen() {
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: '1',
      title: 'Fondo de Emergencia',
      target: 20000,
      current: 15000,
      deadline: '31 Dic 2024',
      icon: 'shield-check',
      color: Colors.savings,
    },
    {
      id: '2',
      title: 'Vacaciones Familiares',
      target: 8000,
      current: 3500,
      deadline: '15 Jun 2024',
      icon: 'calendar',
      color: Colors.tertiary,
    },
    {
      id: '3',
      title: 'Nueva Laptop',
      target: 5000,
      current: 4200,
      deadline: '30 Abr 2024',
      icon: 'medical',
      color: Colors.secondary,
    },
  ]);

  const totalGoalAmount = goals.reduce((sum, goal) => sum + goal.target, 0);
  const totalSaved = goals.reduce((sum, goal) => sum + goal.current, 0);
  const overallProgress = (totalSaved / totalGoalAmount) * 100;

  const formatCurrency = (amount: number) => {
    return `S/. ${amount.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary, Colors.secondary]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Mis Metas</Text>
        <Text style={styles.headerSubtitle}>Planifica y alcanza tus objetivos</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Resumen general */}
        <Card style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Progreso General</Text>

          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <LinearGradient
                colors={[Colors.savings, Colors.savingsDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressFill, { width: `${overallProgress}%` }]}
              />
            </View>
            <Text style={styles.progressText}>{overallProgress.toFixed(0)}%</Text>
          </View>

          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Ahorrado</Text>
              <Text style={styles.summaryValue}>{formatCurrency(totalSaved)}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Meta Total</Text>
              <Text style={styles.summaryValue}>{formatCurrency(totalGoalAmount)}</Text>
            </View>
          </View>
        </Card>

        {/* Lista de metas */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Metas Activas</Text>
            <Badge text={`${goals.length}`} variant="info" />
          </View>

          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} />
          ))}
        </View>

        {/* Botón para agregar nueva meta */}
        <Button
          title="Agregar Nueva Meta"
          onPress={() => {}}
          variant="primary"
          size="large"
          icon={<Icon name="check-circle" size={20} color={Colors.white} />}
          style={styles.addButton}
        />

        {/* Consejos */}
        <Card style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Icon name="info-circle" size={24} color={Colors.tertiary} />
            <Text style={styles.tipTitle}>Consejo</Text>
          </View>
          <Text style={styles.tipText}>
            Divide tus metas grandes en objetivos mensuales más alcanzables. Esto te ayudará a mantener la motivación y seguir el progreso más fácilmente.
          </Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

// Componente de tarjeta de meta
interface GoalCardProps {
  goal: Goal;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal }) => {
  const progress = (goal.current / goal.target) * 100;
  const remaining = goal.target - goal.current;

  const formatCurrency = (amount: number) => {
    return `S/. ${amount.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
  };

  const getStatusBadge = () => {
    if (progress >= 100) return <Badge text="Completada" variant="success" />;
    if (progress >= 75) return <Badge text="Casi lista" variant="info" />;
    if (progress >= 50) return <Badge text="En progreso" variant="info" />;
    return <Badge text="Iniciando" variant="default" />;
  };

  return (
    <TouchableOpacity>
      <Card style={styles.goalCard}>
        <View style={styles.goalHeader}>
          <View style={[styles.goalIcon, { backgroundColor: goal.color }]}>
            <Icon name={goal.icon} size={24} color={Colors.white} />
          </View>

          <View style={styles.goalTitleContainer}>
            <Text style={styles.goalTitle}>{goal.title}</Text>
            <View style={styles.deadlineContainer}>
              <Icon name="calendar" size={14} color={Colors.text.tertiary} />
              <Text style={styles.deadline}>{goal.deadline}</Text>
            </View>
          </View>

          {getStatusBadge()}
        </View>

        <View style={styles.goalProgress}>
          <View style={styles.goalProgressBar}>
            <LinearGradient
              colors={[goal.color, goal.color + 'CC']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.goalProgressFill, { width: `${Math.min(progress, 100)}%` }]}
            />
          </View>
          <Text style={[styles.goalProgressText, { color: goal.color }]}>
            {progress.toFixed(0)}%
          </Text>
        </View>

        <View style={styles.goalFooter}>
          <View style={styles.goalAmount}>
            <Text style={styles.goalAmountLabel}>Ahorrado</Text>
            <Text style={styles.goalAmountValue}>{formatCurrency(goal.current)}</Text>
          </View>

          <View style={styles.goalAmountDivider} />

          <View style={styles.goalAmount}>
            <Text style={styles.goalAmountLabel}>Falta</Text>
            <Text style={[styles.goalAmountValue, { color: Colors.text.secondary }]}>
              {formatCurrency(remaining)}
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    padding: 24,
    paddingTop: 16,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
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

  summaryCard: {
    marginBottom: 24,
  },

  summaryTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 16,
  },

  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },

  progressBar: {
    flex: 1,
    height: 12,
    backgroundColor: Colors.gray200,
    borderRadius: 6,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    borderRadius: 6,
  },

  progressText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.savings,
    minWidth: 50,
  },

  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },

  summaryDivider: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.border.light,
  },

  summaryLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 8,
  },

  summaryValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
  },

  section: {
    marginBottom: 24,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text.primary,
  },

  goalCard: {
    marginBottom: 16,
  },

  goalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },

  goalIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  goalTitleContainer: {
    flex: 1,
  },

  goalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },

  deadlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  deadline: {
    fontSize: 12,
    color: Colors.text.tertiary,
  },

  goalProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },

  goalProgressBar: {
    flex: 1,
    height: 10,
    backgroundColor: Colors.gray200,
    borderRadius: 5,
    overflow: 'hidden',
  },

  goalProgressFill: {
    height: '100%',
    borderRadius: 5,
  },

  goalProgressText: {
    fontSize: 14,
    fontWeight: '700',
    minWidth: 45,
  },

  goalFooter: {
    flexDirection: 'row',
    backgroundColor: Colors.surface.secondary,
    borderRadius: 8,
    padding: 12,
  },

  goalAmount: {
    flex: 1,
    alignItems: 'center',
  },

  goalAmountDivider: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.border.light,
    marginHorizontal: 8,
  },

  goalAmountLabel: {
    fontSize: 12,
    color: Colors.text.tertiary,
    marginBottom: 4,
  },

  goalAmountValue: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.primary,
  },

  addButton: {
    marginBottom: 24,
  },

  tipCard: {
    backgroundColor: Colors.surface.tertiary,
    marginBottom: 24,
  },

  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },

  tipTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.primary,
  },

  tipText: {
    fontSize: 14,
    color: Colors.text.secondary,
    lineHeight: 20,
  },
});