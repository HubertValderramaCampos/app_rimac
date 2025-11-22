import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PiggyBank3D } from '@/components/PiggyBank3D';
import { Colors } from '@/constants/Colors';

export default function SavingsScreen() {
  const [totalSavings, setTotalSavings] = useState(500);
  const [savingsGoal] = useState(10000);

  const savingsPercentage = Math.min((totalSavings / savingsGoal) * 100, 100);

  const formatCurrency = (amount: number) => {
    return `S/ ${amount.toFixed(2)}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <Text style={styles.title}>Dashboard de Ahorro</Text>
        <Text style={styles.subtitle}>Progreso de tu meta</Text>

        <View style={styles.piggyCard}>
          <PiggyBank3D savingsPercentage={savingsPercentage} />

          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${savingsPercentage}%` }]} />
            </View>
            <Text style={styles.progressText}>{savingsPercentage.toFixed(1)}%</Text>
          </View>

          <Text style={styles.motivationalText}>
            {savingsPercentage < 10 && "Recien empezando"}
            {savingsPercentage >= 10 && savingsPercentage < 50 && "Vas bien"}
            {savingsPercentage >= 50 && savingsPercentage < 75 && "Mas de la mitad"}
            {savingsPercentage >= 75 && savingsPercentage < 100 && "Casi lo logras"}
            {savingsPercentage >= 100 && "Meta cumplida"}
          </Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryRow}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Total Ahorrado</Text>
              <Text style={styles.summaryValue}>{formatCurrency(totalSavings)}</Text>
            </View>
            <View style={styles.dividerVertical} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryLabel}>Meta</Text>
              <Text style={styles.summaryValue}>{formatCurrency(savingsGoal)}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.remainingText}>
            Faltan {formatCurrency(savingsGoal - totalSavings)} para tu meta
          </Text>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => setTotalSavings(prev => prev + 100)}
          >
            <Text style={styles.quickActionAmount}>+100</Text>
            <Text style={styles.quickActionLabel}>Agregar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => setTotalSavings(prev => prev + 500)}
          >
            <Text style={styles.quickActionAmount}>+500</Text>
            <Text style={styles.quickActionLabel}>Agregar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => setTotalSavings(prev => prev + 1000)}
          >
            <Text style={styles.quickActionAmount}>+1000</Text>
            <Text style={styles.quickActionLabel}>Agregar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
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
  piggyCard: {
    backgroundColor: '#fff',
    marginBottom: 16,
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
  },

  progressContainer: {
    width: '100%',
    marginTop: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
    backgroundColor: Colors.savings,
    borderRadius: 6,
  },

  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.savings,
    minWidth: 50,
  },

  motivationalText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text.primary,
    textAlign: 'center',
    marginTop: 16,
  },

  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    flex: 1,
    alignItems: 'center',
  },
  dividerVertical: {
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
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border.light,
    marginVertical: 16,
  },
  remainingText: {
    fontSize: 14,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  quickActionAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 4,
  },
  quickActionLabel: {
    fontSize: 12,
    color: Colors.white,
  },
});