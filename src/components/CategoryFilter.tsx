import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QuestCategory } from '../types';
import { colors, spacing, typography, borderRadius, categoryColors, categoryIcons, categoryLabels } from '../theme';

interface CategoryFilterProps {
  selected: QuestCategory | null;
  onSelect: (category: QuestCategory | null) => void;
  counts: Record<QuestCategory, number>;
  compact?: boolean;
  iconOnly?: boolean;
}

const ALL_CATEGORIES: QuestCategory[] = ['discovery', 'photography', 'social', 'sports', 'food'];

export function CategoryFilter({
  selected,
  onSelect,
  counts,
  compact = false,
  iconOnly = false,
}: CategoryFilterProps) {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.scroll, compact && styles.scrollCompact]}
    >
      <TouchableOpacity
        style={[styles.chip, compact && styles.chipCompact, !selected && styles.chipActive]}
        onPress={() => onSelect(null)}
        activeOpacity={0.8}
      >
        <Ionicons name="apps" size={compact ? 13 : 14} color={!selected ? colors.text : colors.textSecondary} />
        {!iconOnly && (
          <Text style={[styles.chipText, compact && styles.chipTextCompact, !selected && styles.chipTextActive]}>
            All
          </Text>
        )}
        {!compact && (
          <View style={[styles.count, !selected && styles.countActive]}>
            <Text style={[styles.countText, !selected && styles.countTextActive]}>{total}</Text>
          </View>
        )}
      </TouchableOpacity>

      {ALL_CATEGORIES.map((cat) => {
        const isActive = selected === cat;
        const color = categoryColors[cat];
        return (
          <TouchableOpacity
            key={cat}
            style={[
              styles.chip,
              compact && styles.chipCompact,
              isActive && { backgroundColor: `${color}25`, borderColor: `${color}60` },
            ]}
            onPress={() => onSelect(isActive ? null : cat)}
            activeOpacity={0.8}
          >
            <Ionicons
              name={categoryIcons[cat]}
              size={compact ? 13 : 14}
              color={isActive ? color : colors.textSecondary}
            />
            {!iconOnly && (
              <Text style={[styles.chipText, compact && styles.chipTextCompact, isActive && { color }]}>
                {categoryLabels[cat]}
              </Text>
            )}
            {!compact && (
              <View style={[styles.count, isActive && { backgroundColor: `${color}30` }]}>
                <Text style={[styles.countText, isActive && { color }]}>{counts[cat]}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  scrollCompact: {
    paddingVertical: 0,
    gap: spacing.xs,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  chipCompact: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    marginRight: spacing.xs,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.text,
  },
  chipTextCompact: {
    fontSize: 11,
  },
  count: {
    backgroundColor: colors.cardElevated,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: borderRadius.full,
    minWidth: 20,
    alignItems: 'center',
  },
  countActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  countText: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '700',
  },
  countTextActive: {
    color: colors.text,
  },
});
