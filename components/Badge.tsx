import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '@/constants/Colors';

interface BadgeProps {
  text: string;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ text, variant = 'default', style }) => {
  return (
    <View style={[styles.badge, styles[`badge_${variant}`], style]}>
      <Text style={[styles.text, styles[`text_${variant}`]]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },

  badge_default: {
    backgroundColor: Colors.gray200,
  },

  badge_success: {
    backgroundColor: '#D1FAE5',
  },

  badge_warning: {
    backgroundColor: '#FEF3C7',
  },

  badge_error: {
    backgroundColor: '#FEE2E2',
  },

  badge_info: {
    backgroundColor: '#DBEAFE',
  },

  text: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },

  text_default: {
    color: Colors.gray700,
  },

  text_success: {
    color: '#065F46',
  },

  text_warning: {
    color: '#92400E',
  },

  text_error: {
    color: '#991B1B',
  },

  text_info: {
    color: '#1E40AF',
  },
});
