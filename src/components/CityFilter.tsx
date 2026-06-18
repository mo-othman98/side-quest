import React from 'react';
import { Text, View, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CityId } from '../types';
import { CITIES } from '../data/cities';
import { colors, spacing, typography, borderRadius } from '../theme';

interface CityFilterProps {
  selected: CityId | null;
  onSelect: (city: CityId | null) => void;
  counts: Record<CityId, number>;
  includeWorld?: boolean;
  compact?: boolean;
}

export function CityFilter({
  selected,
  onSelect,
  counts,
  includeWorld = true,
  compact = false,
}: CityFilterProps) {
  const worldCount = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.scroll, compact && styles.scrollCompact]}
    >
      {includeWorld && (
        <TouchableOpacity
          style={[styles.chip, compact && styles.chipCompact, !selected && styles.chipActive]}
          onPress={() => onSelect(null)}
          activeOpacity={0.8}
        >
          <Ionicons name="globe-outline" size={compact ? 13 : 14} color={!selected ? colors.text : colors.textSecondary} />
          <Text style={[styles.chipText, compact && styles.chipTextCompact, !selected && styles.chipTextActive]}>
            World
          </Text>
          {!compact && (
            <View style={[styles.count, !selected && styles.countActive]}>
              <Text style={[styles.countText, !selected && styles.countTextActive]}>{worldCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      )}

      {CITIES.map((city) => {
        const isActive = selected === city.id;
        const count = counts[city.id] ?? 0;
        if (count === 0) return null;

        return (
          <TouchableOpacity
            key={city.id}
            style={[styles.chip, compact && styles.chipCompact, isActive && styles.chipActiveCity]}
            onPress={() => onSelect(isActive ? null : city.id)}
            activeOpacity={0.8}
          >
            <Text style={styles.flag}>{city.flag}</Text>
            {!compact && (
              <Text style={[styles.chipText, isActive && styles.chipTextActiveCity]}>{city.name}</Text>
            )}
            {!compact && (
              <View style={[styles.count, isActive && styles.countActiveCity]}>
                <Text style={[styles.countText, isActive && styles.countTextActiveCity]}>{count}</Text>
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
    paddingVertical: spacing.xs,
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
    paddingHorizontal: 8,
    paddingVertical: 6,
    marginRight: spacing.xs,
  },
  chipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipActiveCity: {
    backgroundColor: `${colors.primary}25`,
    borderColor: `${colors.primary}60`,
  },
  flag: {
    fontSize: 14,
  },
  chipText: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  chipTextActive: {
    color: colors.text,
  },
  chipTextActiveCity: {
    color: colors.primaryLight,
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
  countActiveCity: {
    backgroundColor: `${colors.primary}30`,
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
  countTextActiveCity: {
    color: colors.primaryLight,
  },
});
