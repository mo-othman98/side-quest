import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Quest } from '../types';
import { CategoryBadge } from './CategoryBadge';
import { XPBadge } from './XPBadge';
import { colors, spacing, typography, borderRadius, categoryColors } from '../theme';

interface ActiveQuestCardProps {
  quest: Quest;
  onPress: () => void;
  onSubmitProof: () => void;
  onDismiss?: () => void;
  compact?: boolean;
}

export function ActiveQuestCard({
  quest,
  onPress,
  onSubmitProof,
  onDismiss,
  compact = false,
}: ActiveQuestCardProps) {
  const categoryColor = categoryColors[quest.category];

  if (compact) {
    return (
      <View style={styles.compactWrapper}>
        <TouchableOpacity
          style={styles.compactCard}
          onPress={onPress}
          activeOpacity={0.9}
        >
          <View style={styles.compactDot} />
          <Text style={styles.compactTitle} numberOfLines={1}>{quest.title}</Text>
          <TouchableOpacity
            style={styles.compactSubmit}
            onPress={(e) => {
              e.stopPropagation?.();
              onSubmitProof();
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="camera" size={15} color={colors.text} />
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={[`${categoryColor}30`, colors.card, colors.card]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        <View style={styles.glowLine} />

        <View style={styles.header}>
          <View style={styles.activeIndicator}>
            <View style={styles.pulseDot} />
            <Text style={styles.activeLabel}>ACTIVE QUEST</Text>
          </View>
          {onDismiss && (
            <TouchableOpacity onPress={onDismiss} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
              <Ionicons name="close" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.title} numberOfLines={1}>{quest.title}</Text>
        <Text style={styles.location} numberOfLines={1}>
          <Ionicons name="location-outline" size={12} color={colors.textSecondary} />
          {'  '}{quest.locationName}
        </Text>

        <View style={styles.footer}>
          <CategoryBadge category={quest.category} size="sm" />
          <XPBadge xp={quest.xpReward} size="sm" />
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.submitBtn} onPress={onSubmitProof} activeOpacity={0.85}>
            <Ionicons name="camera" size={16} color={colors.text} />
            <Text style={styles.submitText}>Submit Proof</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.viewBtn} onPress={onPress} activeOpacity={0.85}>
            <Text style={styles.goText}>Details</Text>
            <Ionicons name="arrow-forward" size={14} color={colors.primaryLight} />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  compactWrapper: {
    marginHorizontal: spacing.sm,
    marginBottom: spacing.xs,
  },
  compactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: `${colors.success}12`,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: `${colors.success}40`,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
  },
  compactDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
  },
  compactTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  compactSubmit: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapper: {
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  card: {
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: `${colors.success}50`,
    padding: spacing.md,
    overflow: 'hidden',
  },
  glowLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: colors.success,
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  activeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pulseDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    shadowColor: colors.success,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 4,
  },
  activeLabel: {
    ...typography.small,
    color: colors.success,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: 4,
  },
  location: {
    ...typography.small,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  submitBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: borderRadius.md,
  },
  submitText: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
  },
  viewBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
  },
  goText: {
    ...typography.small,
    color: colors.primaryLight,
    fontWeight: '700',
  },
});
