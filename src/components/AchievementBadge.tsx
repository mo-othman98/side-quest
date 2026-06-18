import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Achievement } from '../types';
import { colors, spacing, typography, borderRadius } from '../theme';

interface AchievementBadgeProps {
  achievement: Achievement;
}

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
  const { unlocked, icon, title, description, progress, target, color } = achievement;
  const hasProgress = progress !== undefined && target !== undefined && !unlocked;
  const progressPct = hasProgress ? (progress / target) * 100 : 0;

  return (
    <View style={[styles.badge, !unlocked && styles.locked]}>
      <View style={[styles.iconCircle, { backgroundColor: `${color}${unlocked ? '30' : '15'}`, borderColor: `${color}${unlocked ? '60' : '25'}` }]}>
        <Ionicons
          name={icon as keyof typeof Ionicons.glyphMap}
          size={22}
          color={unlocked ? color : colors.textMuted}
        />
        {!unlocked && (
          <View style={styles.lockOverlay}>
            <Ionicons name="lock-closed" size={12} color={colors.textMuted} />
          </View>
        )}
      </View>

      <Text style={[styles.title, !unlocked && styles.titleLocked]} numberOfLines={1}>
        {title}
      </Text>
      <Text style={styles.description} numberOfLines={2}>{description}</Text>

      {hasProgress && (
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPct}%`, backgroundColor: color }]} />
        </View>
      )}

      {hasProgress && (
        <Text style={styles.progressText}>{progress}/{target}</Text>
      )}

      {unlocked && (
        <View style={[styles.unlockedTag, { backgroundColor: `${color}20` }]}>
          <Ionicons name="checkmark-circle" size={10} color={color} />
          <Text style={[styles.unlockedText, { color }]}>Unlocked</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: '48%',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    alignItems: 'center',
  },
  locked: {
    opacity: 0.75,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    marginBottom: spacing.xs,
  },
  lockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
    textAlign: 'center',
  },
  titleLocked: {
    color: colors.textSecondary,
  },
  description: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 2,
    lineHeight: 14,
  },
  progressTrack: {
    width: '100%',
    height: 3,
    backgroundColor: colors.cardElevated,
    borderRadius: 2,
    marginTop: spacing.xs,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    ...typography.small,
    fontSize: 9,
    color: colors.textMuted,
    marginTop: 2,
  },
  unlockedTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
    marginTop: spacing.xs,
  },
  unlockedText: {
    ...typography.small,
    fontSize: 9,
    fontWeight: '700',
  },
});
