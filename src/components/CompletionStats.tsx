import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryStats } from '../types';
import { colors, spacing, typography, borderRadius, categoryColors, categoryIcons, categoryLabels } from '../theme';

interface CompletionStatsProps {
  stats: CategoryStats[];
  totalCompleted: number;
  totalQuests: number;
}

export function CompletionStats({ stats, totalCompleted, totalQuests }: CompletionStatsProps) {
  const overallPct = totalQuests > 0 ? (totalCompleted / totalQuests) * 100 : 0;

  return (
    <View style={styles.container}>
      <View style={styles.overallHeader}>
        <Text style={styles.sectionTitle}>Quest Progress</Text>
        <Text style={styles.overallCount}>{totalCompleted}/{totalQuests}</Text>
      </View>

      <View style={styles.overallTrack}>
        <View style={[styles.overallFill, { width: `${overallPct}%` }]} />
      </View>
      <Text style={styles.overallPct}>{Math.round(overallPct)}% of Rabat quests explored</Text>

      <View style={styles.categoryList}>
        {stats.map((stat) => {
          const color = categoryColors[stat.category];
          const icon = categoryIcons[stat.category];
          const pct = stat.total > 0 ? (stat.completed / stat.total) * 100 : 0;

          return (
            <View key={stat.category} style={styles.categoryRow}>
              <View style={[styles.categoryIcon, { backgroundColor: `${color}20` }]}>
                <Ionicons name={icon} size={14} color={color} />
              </View>
              <View style={styles.categoryInfo}>
                <View style={styles.categoryLabelRow}>
                  <Text style={styles.categoryLabel}>{categoryLabels[stat.category]}</Text>
                  <Text style={styles.categoryCount}>{stat.completed}/{stat.total}</Text>
                </View>
                <View style={styles.categoryTrack}>
                  <View style={[styles.categoryFill, { width: `${pct}%`, backgroundColor: color }]} />
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  overallHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
  },
  overallCount: {
    ...typography.caption,
    color: colors.primaryLight,
    fontWeight: '700',
  },
  overallTrack: {
    height: 8,
    backgroundColor: colors.cardElevated,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    marginBottom: 4,
  },
  overallFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.full,
  },
  overallPct: {
    ...typography.small,
    color: colors.textMuted,
    marginBottom: spacing.md,
  },
  categoryList: {
    gap: spacing.sm,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryInfo: {
    flex: 1,
  },
  categoryLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  categoryLabel: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  categoryCount: {
    ...typography.small,
    color: colors.textMuted,
    fontWeight: '600',
  },
  categoryTrack: {
    height: 4,
    backgroundColor: colors.cardElevated,
    borderRadius: 2,
    overflow: 'hidden',
  },
  categoryFill: {
    height: '100%',
    borderRadius: 2,
  },
});
