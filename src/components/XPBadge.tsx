import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, typography } from '../theme';

interface XPBadgeProps {
  xp: number;
  size?: 'sm' | 'md' | 'lg';
}

export function XPBadge({ xp, size = 'md' }: XPBadgeProps) {
  const sizeStyles = {
    sm: { icon: 12, text: typography.small, padding: { h: 6, v: 3 } },
    md: { icon: 14, text: typography.caption, padding: { h: 8, v: 4 } },
    lg: { icon: 18, text: typography.subtitle, padding: { h: 12, v: 6 } },
  }[size];

  return (
    <View
      style={[
        styles.badge,
        {
          paddingHorizontal: sizeStyles.padding.h,
          paddingVertical: sizeStyles.padding.v,
        },
      ]}
    >
      <Ionicons name="flash" size={sizeStyles.icon} color={colors.warning} />
      <Text style={[styles.text, sizeStyles.text]}>{xp} XP</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.warning}15`,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: `${colors.warning}30`,
  },
  text: {
    color: colors.warning,
    fontWeight: '700',
  },
});
