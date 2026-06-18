import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Quest } from '../types';
import { colors, spacing, typography, borderRadius, categoryColors } from '../theme';

interface QuestPreviewCardProps {
  quest: Quest;
  isActive?: boolean;
  isSelected?: boolean;
  onPress: () => void;
  compact?: boolean;
}

export function QuestPreviewCard({
  quest,
  isActive,
  isSelected,
  onPress,
  compact = false,
}: QuestPreviewCardProps) {
  const categoryColor = categoryColors[quest.category];

  if (compact) {
    return (
      <TouchableOpacity
        style={[
          styles.compactCard,
          isSelected && { borderColor: categoryColor },
          isActive && styles.compactActive,
        ]}
        onPress={onPress}
        activeOpacity={0.85}
      >
        <View style={[styles.compactDot, { backgroundColor: categoryColor }]} />
        <Text style={styles.compactTitle} numberOfLines={1}>{quest.title}</Text>
        <Text style={styles.compactXp}>{quest.xpReward}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[
        styles.card,
        isSelected && { borderColor: categoryColor, borderWidth: 2 },
        isActive && styles.activeCard,
      ]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={[styles.accent, { backgroundColor: categoryColor }]} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{quest.title}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={11} color={colors.textMuted} />
          <Text style={styles.location} numberOfLines={1}>{quest.locationName}</Text>
          <Text style={styles.xp}>{quest.xpReward} XP</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  compactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minWidth: 140,
    maxWidth: 180,
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    marginRight: spacing.xs,
  },
  compactActive: {
    borderColor: `${colors.success}60`,
  },
  compactDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  compactTitle: {
    ...typography.small,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  compactXp: {
    ...typography.small,
    fontSize: 10,
    color: colors.warning,
    fontWeight: '700',
  },
  card: {
    width: 180,
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginRight: spacing.sm,
  },
  activeCard: {
    borderColor: `${colors.success}60`,
  },
  accent: {
    height: 3,
  },
  content: {
    padding: spacing.sm,
    gap: 4,
  },
  title: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  location: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
    flex: 1,
  },
  xp: {
    ...typography.small,
    fontSize: 10,
    color: colors.warning,
    fontWeight: '700',
  },
});
