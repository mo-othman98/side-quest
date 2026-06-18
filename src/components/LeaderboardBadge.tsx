import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, typography, borderRadius } from '../theme';

interface LeaderboardBadgeProps {
  rank: number;
  size?: 'sm' | 'md';
}

const rankConfig: Record<number, { color: string; icon: keyof typeof Ionicons.glyphMap; label: string }> = {
  1: { color: colors.gold, icon: 'trophy', label: '1st' },
  2: { color: colors.silver, icon: 'medal', label: '2nd' },
  3: { color: colors.bronze, icon: 'medal-outline', label: '3rd' },
};

export function LeaderboardBadge({ rank, size = 'md' }: LeaderboardBadgeProps) {
  const config = rankConfig[rank];
  if (!config) {
    return (
      <View style={[styles.badge, styles.defaultBadge, size === 'sm' && styles.badgeSm]}>
        <Text style={[styles.rankNum, size === 'sm' && styles.rankNumSm]}>#{rank}</Text>
      </View>
    );
  }

  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, { backgroundColor: `${config.color}25`, borderColor: `${config.color}60` }, isSmall && styles.badgeSm]}>
      <Ionicons name={config.icon} size={isSmall ? 10 : 14} color={config.color} />
      {!isSmall && <Text style={[styles.label, { color: config.color }]}>{config.label}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  badgeSm: {
    paddingHorizontal: 5,
    paddingVertical: 3,
  },
  defaultBadge: {
    backgroundColor: colors.cardElevated,
    borderColor: colors.border,
  },
  label: {
    ...typography.small,
    fontWeight: '800',
  },
  rankNum: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '700',
  },
  rankNumSm: {
    fontSize: 9,
  },
});
