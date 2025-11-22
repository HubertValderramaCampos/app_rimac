import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants/Colors';
import { Ionicons } from '@expo/vector-icons';

interface Expense {
  id: string;
  category: string;
  amount: number;
  date: string;
  description: string;
  isRecurrent: boolean;
}

interface HealthAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export default function BudgetScreen() {
  // Presupuesto mensual personalizado
  const [monthlyBudget] = useState(1500);

  // Gastos de prueba categorizados
  const [expenses] = useState<Expense[]>([
    { id: '1', category: 'Medicamentos', amount: 350, date: '2025-11-15', description: 'Tratamiento mensual', isRecurrent: true },
    { id: '2', category: 'Consultas', amount: 200, date: '2025-11-10', description: 'Control reumatólogo', isRecurrent: true },
    { id: '3', category: 'Análisis', amount: 280, date: '2025-11-05', description: 'Exámenes de sangre', isRecurrent: false },
    { id: '4', category: 'Terapia', amount: 150, date: '2025-11-18', description: 'Fisioterapia', isRecurrent: true },
    { id: '5', category: 'Emergencia', amount: 450, date: '2025-11-12', description: 'Brote no planificado', isRecurrent: false },
  ]);

  const [showSimulator, setShowSimulator] = useState(false);

  // Cálculos automáticos
  const totalSpent = useMemo(() =>
    expenses.reduce((sum, exp) => sum + exp.amount, 0),
    [expenses]
  );

  const recurrentExpenses = useMemo(() =>
    expenses.filter(e => e.isRecurrent).reduce((sum, exp) => sum + exp.amount, 0),
    [expenses]
  );

  const budgetPercentage = Math.min((totalSpent / monthlyBudget) * 100, 100);
  const remaining = monthlyBudget - totalSpent;

  // Categorías con totales
  const expensesByCategory = useMemo(() => {
    const categories: { [key: string]: number } = {};
    expenses.forEach(exp => {
      categories[exp.category] = (categories[exp.category] || 0) + exp.amount;
    });
    return Object.entries(categories).map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [expenses]);

  // Proyección anual
  const annualProjection = recurrentExpenses * 12;
  const potentialFlareups = 2; // Promedio de brotes al año
  const flareupCost = 450;
  const annualWithFlareups = annualProjection + (potentialFlareups * flareupCost);

  // Sistema de alertas inteligente
  const alerts: HealthAlert[] = useMemo(() => {
    const alertList: HealthAlert[] = [];

    if (budgetPercentage > 90) {
      alertList.push({
        id: 'budget-critical',
        type: 'critical',
        message: `Presupuesto crítico: ${budgetPercentage.toFixed(0)}% utilizado`,
        icon: 'warning'
      });
    } else if (budgetPercentage > 75) {
      alertList.push({
        id: 'budget-warning',
        type: 'warning',
        message: 'Te estás acercando al límite de tu presupuesto',
        icon: 'alert-circle'
      });
    }

    const recentFlareup = expenses.find(e => e.category === 'Emergencia' &&
      new Date(e.date).getMonth() === new Date().getMonth());

    if (recentFlareup) {
      alertList.push({
        id: 'flareup-detected',
        type: 'warning',
        message: 'Brote detectado este mes - Considera ajustar presupuesto',
        icon: 'medkit'
      });
    }

    if (remaining > 0 && budgetPercentage < 60) {
      alertList.push({
        id: 'good-progress',
        type: 'info',
        message: `Vas bien - Te quedan S/ ${remaining.toFixed(2)} este mes`,
        icon: 'checkmark-circle'
      });
    }

    return alertList;
  }, [budgetPercentage, expenses, remaining]);

  // Recomendaciones personalizadas
  const recommendations = useMemo(() => {
    const recs: string[] = [];

    if (expensesByCategory[0]?.name === 'Medicamentos' && expensesByCategory[0].amount > 300) {
      recs.push('Consulta genéricos para reducir costos en medicamentos');
    }

    if (expenses.some(e => e.category === 'Emergencia')) {
      recs.push('Considera crear un fondo de emergencia para brotes');
    }

    if (budgetPercentage > 80) {
      recs.push('Revisa opciones de cobertura adicional con Rimac');
    } else {
      recs.push('Estás manejando bien tu presupuesto');
    }

    return recs;
  }, [expensesByCategory, expenses, budgetPercentage]);

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'critical': return Colors.error;
      case 'warning': return Colors.warning;
      case 'info': return Colors.info;
      default: return Colors.gray500;
    }
  };

  const formatCurrency = (amount: number) => `S/ ${amount.toFixed(2)}`;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Presupuesto de Salud</Text>
        <Text style={styles.subtitle}>Gestión inteligente de gastos médicos</Text>

        {/* Resumen Principal */}
        <View style={styles.summaryCard}>
          <View style={styles.budgetHeader}>
            <Ionicons name="wallet" size={32} color={Colors.primary} />
            <View style={styles.budgetInfo}>
              <Text style={styles.budgetLabel}>Presupuesto Mensual</Text>
              <Text style={styles.budgetAmount}>{formatCurrency(monthlyBudget)}</Text>
            </View>
          </View>

          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  {
                    width: `${budgetPercentage}%`,
                    backgroundColor: budgetPercentage > 90 ? Colors.error :
                                   budgetPercentage > 75 ? Colors.warning : Colors.success
                  }
                ]}
              />
            </View>
            <Text style={styles.progressText}>{budgetPercentage.toFixed(1)}%</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Gastado</Text>
              <Text style={[styles.statValue, { color: Colors.error }]}>
                {formatCurrency(totalSpent)}
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Disponible</Text>
              <Text style={[styles.statValue, { color: Colors.success }]}>
                {formatCurrency(remaining)}
              </Text>
            </View>
          </View>
        </View>

        {/* Alertas */}
        {alerts.length > 0 && (
          <View style={styles.alertsSection}>
            <Text style={styles.sectionTitle}>Alertas</Text>
            {alerts.map(alert => (
              <View key={alert.id} style={[styles.alertCard, { borderLeftColor: getAlertColor(alert.type) }]}>
                <Ionicons name={alert.icon} size={24} color={getAlertColor(alert.type)} />
                <Text style={styles.alertText}>{alert.message}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Gastos por Categoría */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Gastos por Categoría</Text>
          {expensesByCategory.map((cat, index) => (
            <View key={index} style={styles.categoryItem}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryName}>{cat.name}</Text>
                <Text style={styles.categoryAmount}>{formatCurrency(cat.amount)}</Text>
              </View>
              <View style={styles.categoryBar}>
                <View
                  style={[
                    styles.categoryBarFill,
                    { width: `${(cat.amount / totalSpent) * 100}%` }
                  ]}
                />
              </View>
            </View>
          ))}
        </View>

        {/* Simulador de Costos */}
        <TouchableOpacity
          style={styles.simulatorButton}
          onPress={() => setShowSimulator(true)}
        >
          <Ionicons name="calculator" size={24} color={Colors.white} />
          <Text style={styles.simulatorButtonText}>Simular Costo Anual</Text>
        </TouchableOpacity>

        {/* Recomendaciones */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recomendaciones Personalizadas</Text>
          {recommendations.map((rec, index) => (
            <View key={index} style={styles.recommendationItem}>
              <Ionicons name="bulb" size={20} color={Colors.tertiary} />
              <Text style={styles.recommendationText}>{rec}</Text>
            </View>
          ))}
        </View>

        {/* Gastos Recientes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Últimos Gastos</Text>
          {expenses.slice(0, 5).map(expense => (
            <View key={expense.id} style={styles.expenseItem}>
              <View style={styles.expenseIcon}>
                <Ionicons
                  name={expense.isRecurrent ? 'repeat' : 'flash'}
                  size={20}
                  color={expense.isRecurrent ? Colors.info : Colors.warning}
                />
              </View>
              <View style={styles.expenseDetails}>
                <Text style={styles.expenseName}>{expense.description}</Text>
                <Text style={styles.expenseCategory}>{expense.category} • {expense.date}</Text>
              </View>
              <Text style={styles.expenseAmount}>{formatCurrency(expense.amount)}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Modal Simulador */}
      <Modal
        visible={showSimulator}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSimulator(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Simulador de Costo Anual</Text>
              <TouchableOpacity onPress={() => setShowSimulator(false)}>
                <Ionicons name="close" size={28} color={Colors.gray700} />
              </TouchableOpacity>
            </View>

            <View style={styles.simulatorSection}>
              <View style={styles.simulatorRow}>
                <Text style={styles.simulatorLabel}>Gastos recurrentes mensuales:</Text>
                <Text style={styles.simulatorValue}>{formatCurrency(recurrentExpenses)}</Text>
              </View>
              <View style={styles.simulatorRow}>
                <Text style={styles.simulatorLabel}>Proyección anual (12 meses):</Text>
                <Text style={[styles.simulatorValue, styles.highlight]}>
                  {formatCurrency(annualProjection)}
                </Text>
              </View>

              <View style={styles.divider} />

              <Text style={styles.simulatorSubtitle}>Escenario con brotes</Text>
              <View style={styles.simulatorRow}>
                <Text style={styles.simulatorLabel}>Brotes estimados al año:</Text>
                <Text style={styles.simulatorValue}>{potentialFlareups}</Text>
              </View>
              <View style={styles.simulatorRow}>
                <Text style={styles.simulatorLabel}>Costo promedio por brote:</Text>
                <Text style={styles.simulatorValue}>{formatCurrency(flareupCost)}</Text>
              </View>
              <View style={styles.simulatorRow}>
                <Text style={styles.simulatorLabel}>Total con brotes:</Text>
                <Text style={[styles.simulatorValue, styles.highlightWarning]}>
                  {formatCurrency(annualWithFlareups)}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.insightBox}>
                <Ionicons name="information-circle" size={24} color={Colors.info} />
                <Text style={styles.insightText}>
                  Basado en tu patrón de gastos actual, podrías ahorrar hasta S/ 200/mes
                  con medicamentos genéricos y planificación preventiva.
                </Text>
              </View>
            </View>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowSimulator(false)}
            >
              <Text style={styles.closeButtonText}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.text.secondary,
    marginBottom: 24,
  },
  summaryCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  budgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  budgetInfo: {
    marginLeft: 16,
  },
  budgetLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 4,
  },
  budgetAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 20,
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
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    minWidth: 50,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: '100%',
    backgroundColor: Colors.border.light,
  },
  statLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
  },
  alertsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: 12,
  },
  alertCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderLeftWidth: 4,
    gap: 12,
  },
  alertText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text.primary,
  },
  section: {
    marginBottom: 24,
  },
  categoryItem: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primary,
  },
  categoryBar: {
    height: 6,
    backgroundColor: Colors.gray200,
    borderRadius: 3,
    overflow: 'hidden',
  },
  categoryBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  simulatorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.info,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    gap: 12,
  },
  simulatorButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    gap: 12,
  },
  recommendationText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text.primary,
    lineHeight: 20,
  },
  expenseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    gap: 12,
  },
  expenseIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  expenseDetails: {
    flex: 1,
  },
  expenseName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: 4,
  },
  expenseCategory: {
    fontSize: 12,
    color: Colors.text.secondary,
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.text.primary,
  },
  simulatorSection: {
    marginBottom: 20,
  },
  simulatorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  simulatorLabel: {
    fontSize: 14,
    color: Colors.text.secondary,
    flex: 1,
  },
  simulatorValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
  },
  simulatorSubtitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text.primary,
    marginTop: 16,
    marginBottom: 8,
  },
  highlight: {
    color: Colors.success,
    fontSize: 18,
  },
  highlightWarning: {
    color: Colors.warning,
    fontSize: 18,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border.light,
    marginVertical: 16,
  },
  insightBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.gray50,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    marginTop: 8,
  },
  insightText: {
    flex: 1,
    fontSize: 14,
    color: Colors.text.primary,
    lineHeight: 20,
  },
  closeButton: {
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
});
