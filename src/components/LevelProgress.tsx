import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, spacing, typography } from '../theme';
import { xpProgressInLevel, calculateLevel } from '../utils/gamification';

interface LevelProgressProps {
  xp: number;
  showLabel?: boolean;
}

const XP_PER_LEVEL = 500;

export function LevelProgress({ xp, showLabel = true }: LevelProgressProps) {
  const level = calculateLevel(xp);
  const progress = xpProgressInLevel(xp);
  const percentage = (progress / XP_PER_LEVEL) * 100;

  return (
    <View style={styles.container}>
      {showLabel && (
        <View style={styles.labelRow}>
          <View style={styles.levelBadge}>
            <Text style={styles.levelText}>LVL {level}</Text>
          </View>
          <Text style={styles.xpText}>{progress} / {XP_PER_LEVEL} XP</Text>
        </View>
      )}
      <View style={styles.track}>
        <LinearGradient
          colors={[colors.primaryLight, colors.primary, colors.primaryDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.fill, { width: `${Math.min(percentage, 100)}%` }]}
        />
        {percentage > 8 && (
          <Text style={styles.fillLabel}>{Math.round(percentage)}%</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  levelBadge: {
    backgroundColor: `${colors.primary}25`,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: `${colors.primary}40`,
  },
  levelText: {
    ...typography.small,
    color: colors.primaryLight,
    fontWeight: '800',
    letterSpacing: 1,
  },
  xpText: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  track: {
    height: 10,
    backgroundColor: colors.cardElevated,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    borderRadius: borderRadius.full,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  fillLabel: {
    ...typography.small,
    fontSize: 8,
    color: colors.text,
    fontWeight: '800',
    textAlign: 'right',
    paddingRight: 8,
    zIndex: 1,
  },
});
