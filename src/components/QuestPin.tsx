import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QuestCategory } from '../types';
import {
  colors,
  categoryColors,
  categoryIcons,
  categoryMarkerShapes,
  typography,
} from '../theme';

interface QuestPinProps {
  category: QuestCategory;
  xpReward?: number;
  isActive?: boolean;
  isSelected?: boolean;
}

export function QuestPin({ category, xpReward, isActive = false, isSelected = false }: QuestPinProps) {
  const color = categoryColors[category];
  const shape = categoryMarkerShapes[category];
  const icon = categoryIcons[category];

  const shapeStyle = getShapeStyle(shape, color, isActive, isSelected);

  return (
    <View style={styles.container}>
      {(isActive || isSelected) && (
        <View style={[styles.pulseRing, { borderColor: isActive ? colors.warning : color }]} />
      )}
      <View style={[styles.pulse, { backgroundColor: `${color}25` }]} />

      <View style={shapeStyle.outer}>
        <View style={[shapeStyle.inner, { backgroundColor: color }]}>
          <Ionicons name={icon} size={isSelected ? 20 : 16} color={colors.text} />
        </View>
      </View>

      {xpReward !== undefined && (
        <View style={[styles.xpTag, { backgroundColor: color }]}>
          <Ionicons name="flash" size={8} color={colors.text} />
          <Text style={styles.xpText}>{xpReward}</Text>
        </View>
      )}

      <View style={[styles.stem, { backgroundColor: color }]} />
      <View style={[styles.shadow, { backgroundColor: `${color}40` }]} />
    </View>
  );
}

function getShapeStyle(
  shape: string,
  color: string,
  isActive: boolean,
  isSelected: boolean
) {
  const borderWidth = isActive ? 3 : isSelected ? 2.5 : 2;
  const borderColor = isActive ? colors.warning : colors.text;
  const size = isSelected ? 42 : 36;

  const base = {
    outer: {
      width: size,
      height: size,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    },
    inner: {
      width: size - 4,
      height: size - 4,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderWidth,
      borderColor,
      shadowColor: color,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.6,
      shadowRadius: 6,
      elevation: 6,
    },
  };

  switch (shape) {
    case 'diamond':
      return {
        outer: { ...base.outer, transform: [{ rotate: '45deg' }] },
        inner: { ...base.inner, borderRadius: 4 },
      };
    case 'hexagon':
      return {
        outer: base.outer,
        inner: { ...base.inner, borderRadius: size / 4 },
      };
    case 'star':
      return {
        outer: base.outer,
        inner: { ...base.inner, borderRadius: size / 2 },
      };
    case 'square':
      return {
        outer: base.outer,
        inner: { ...base.inner, borderRadius: 6 },
      };
    default:
      return {
        outer: base.outer,
        inner: { ...base.inner, borderRadius: size / 2 },
      };
  }
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingBottom: 4,
  },
  pulse: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    top: -6,
  },
  pulseRing: {
    position: 'absolute',
    width: 56,
    height: 56,
    borderRadius: 28,
    top: -8,
    borderWidth: 2,
    opacity: 0.7,
  },
  xpTag: {
    position: 'absolute',
    top: -10,
    right: -14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.text,
  },
  xpText: {
    ...typography.small,
    fontSize: 9,
    color: colors.text,
    fontWeight: '800',
  },
  stem: {
    width: 3,
    height: 10,
    borderRadius: 2,
    marginTop: -2,
  },
  shadow: {
    width: 14,
    height: 4,
    borderRadius: 7,
    marginTop: 1,
    opacity: 0.5,
  },
});
