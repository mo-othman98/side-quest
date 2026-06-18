import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QuestCategory } from '../types';
import { colors, borderRadius, typography, categoryColors, categoryLabels, categoryIcons } from '../theme';

interface CategoryBadgeProps {
  category: QuestCategory;
  size?: 'sm' | 'md';
}

export function CategoryBadge({ category, size = 'md' }: CategoryBadgeProps) {
  const color = categoryColors[category];
  const isSmall = size === 'sm';

  return (
    <View style={[styles.badge, { backgroundColor: `${color}20`, borderColor: `${color}40` }, isSmall && styles.badgeSm]}>
      <Ionicons name={categoryIcons[category]} size={isSmall ? 12 : 14} color={color} />
      <Text style={[styles.text, { color }, isSmall && styles.textSm]}>
        {categoryLabels[category]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  badgeSm: {
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  text: {
    ...typography.small,
    fontWeight: '600',
  },
  textSm: {
    fontSize: 10,
  },
});
