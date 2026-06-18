import React, { useMemo } from 'react';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CityId, QuestCategory } from '../types';
import { CITIES } from '../data/cities';
import { categoryColors, categoryIcons, categoryLabels } from '../theme';
import { DropdownOption } from '../components/FilterDropdown';
const ALL_CATEGORIES: QuestCategory[] = ['discovery', 'photography', 'social', 'sports', 'food'];

export function buildCityOptions(
  counts: Record<CityId, number>,
  includeWorld: boolean
): DropdownOption<CityId | null>[] {
  const options: DropdownOption<CityId | null>[] = [];

  if (includeWorld) {
    const worldCount = Object.values(counts).reduce((a, b) => a + b, 0);
    options.push({
      value: null,
      label: 'World',
      subtitle: 'All cities',
      icon: <Ionicons name="globe-outline" size={18} color="#9E7BFF" />,
      count: worldCount,
    });
  }

  CITIES.forEach((city) => {
    const count = counts[city.id] ?? 0;
    if (count === 0) return;
    options.push({
      value: city.id,
      label: city.name,
      subtitle: city.country,
      icon: <Text style={{ fontSize: 18 }}>{city.flag}</Text>,
      count,
    });
  });

  return options;
}

export function buildCategoryOptions(
  counts: Record<QuestCategory, number>
): DropdownOption<QuestCategory | null>[] {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return [
    {
      value: null,
      label: 'All types',
      subtitle: 'Every quest category',
      icon: <Ionicons name="apps" size={18} color={categoryColors.discovery} />,
      count: total,
    },
    ...ALL_CATEGORIES.map((cat) => ({
      value: cat,
      label: categoryLabels[cat],
      icon: (
        <Ionicons
          name={categoryIcons[cat]}
          size={18}
          color={categoryColors[cat]}
        />
      ),
      count: counts[cat],
    })),
  ];
}

export function useCityOptions(
  counts: Record<CityId, number>,
  includeWorld: boolean
) {
  return useMemo(() => buildCityOptions(counts, includeWorld), [counts, includeWorld]);
}

export function useCategoryOptions(counts: Record<QuestCategory, number>) {
  return useMemo(() => buildCategoryOptions(counts), [counts]);
}
