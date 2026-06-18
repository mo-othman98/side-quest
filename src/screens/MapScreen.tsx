import React, { useRef, useState, useMemo, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuests } from '../context/QuestContext';
import {
  QuestPin,
  ActiveQuestCard,
  QuestPreviewCard,
  FilterDropdown,
} from '../components';
import { getCityRegion } from '../data/cities';
import { useCityOptions, useCategoryOptions } from '../utils/filterOptions';
import { colors, spacing, typography, borderRadius } from '../theme';
import { RootStackParamList, QuestCategory, CityId } from '../types';

const BOTTOM_PANEL_HEIGHT = 52;

export function MapScreen() {
  const { quests, activeQuestId } = useQuests();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const mapRef = useRef<MapView>(null);
  const [selectedCategory, setSelectedCategory] = useState<QuestCategory | null>(null);
  const [selectedCity, setSelectedCity] = useState<CityId>('rabat');

  const cityCounts = useMemo(() => {
    const counts = {} as Record<CityId, number>;
    quests.forEach((q) => {
      counts[q.city] = (counts[q.city] ?? 0) + 1;
    });
    return counts;
  }, [quests]);

  const categoryCounts = useMemo(() => {
    const base = quests.filter((q) => q.city === selectedCity);
    const counts: Record<QuestCategory, number> = {
      discovery: 0, photography: 0, social: 0, sports: 0, food: 0,
    };
    base.forEach((q) => { counts[q.category]++; });
    return counts;
  }, [quests, selectedCity]);

  const filteredQuests = useMemo(() => {
    let result = quests.filter((q) => q.city === selectedCity);
    if (selectedCategory) {
      result = result.filter((q) => q.category === selectedCategory);
    }
    return result;
  }, [quests, selectedCity, selectedCategory]);

  const cityOptions = useCityOptions(cityCounts, false).filter(
    (o) => o.value !== null
  ) as { value: CityId; label: string; subtitle?: string; icon?: React.ReactNode; count?: number }[];
  const categoryOptions = useCategoryOptions(categoryCounts);

  const activeQuest = quests.find((q) => q.id === activeQuestId);

  const mapRegion = getCityRegion(selectedCity);
  const topInset = activeQuest ? 130 : 96;

  useEffect(() => {
    mapRef.current?.animateToRegion(mapRegion, 600);
  }, [selectedCity]);

  useEffect(() => {
    if (activeQuest && activeQuest.city !== selectedCity) {
      setSelectedCity(activeQuest.city);
    }
  }, [activeQuestId]);

  const openQuest = (questId: string) => {
    navigation.navigate('QuestDetails', { questId });
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_DEFAULT}
        initialRegion={mapRegion}
        customMapStyle={darkMapStyle}
        showsUserLocation
        showsMyLocationButton={false}
        mapPadding={{
          top: topInset,
          right: 12,
          bottom: BOTTOM_PANEL_HEIGHT + 24,
          left: 12,
        }}
      >
        {filteredQuests.map((quest) => (
          <Marker
            key={quest.id}
            coordinate={{ latitude: quest.latitude, longitude: quest.longitude }}
            onPress={(e) => {
              e.stopPropagation?.();
              openQuest(quest.id);
            }}
          >
            <QuestPin
              category={quest.category}
              isActive={quest.id === activeQuestId}
            />
          </Marker>
        ))}
      </MapView>

      <SafeAreaView style={styles.overlay} edges={['top']}>
        <View style={styles.topPanel}>
          <View style={styles.filterRow}>
            <FilterDropdown
              label="City"
              value={selectedCity}
              options={cityOptions}
              onSelect={setSelectedCity}
            />
            <FilterDropdown
              label="Quest type"
              value={selectedCategory}
              options={categoryOptions}
              onSelect={setSelectedCategory}
            />
            <TouchableOpacity
              style={styles.locateBtn}
              onPress={() => mapRef.current?.animateToRegion(mapRegion, 500)}
            >
              <Ionicons name="locate" size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>

          <Text style={styles.questCount}>{filteredQuests.length} quests nearby</Text>

          {activeQuest && (
            <ActiveQuestCard
              quest={activeQuest}
              compact
              onPress={() => openQuest(activeQuest.id)}
              onSubmitProof={() => navigation.navigate('SubmitProof', { questId: activeQuest.id })}
            />
          )}
        </View>
      </SafeAreaView>

      <View style={styles.bottomPanel}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.questScroll}
        >
          {filteredQuests.map((quest) => (
            <QuestPreviewCard
              key={quest.id}
              quest={quest}
              compact
              isActive={quest.id === activeQuestId}
              onPress={() => openQuest(quest.id)}
            />
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const darkMapStyle = [
  { elementType: 'geometry', stylers: [{ color: '#1a1a2e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#8a8a9a' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#0f0f0f' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2a2a3e' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#1a1a2e' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0e1626' }] },
  { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#1e1e30' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#1a2e1a' }] },
  { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#2a2a3e' }] },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
  topPanel: {
    marginHorizontal: spacing.md,
    backgroundColor: `${colors.card}F2`,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    gap: spacing.xs,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: spacing.xs,
  },
  questCount: {
    ...typography.small,
    color: colors.textMuted,
    paddingHorizontal: spacing.xs,
  },
  locateBtn: {
    width: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cardElevated,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  bottomPanel: {
    position: 'absolute',
    bottom: spacing.sm,
    left: 0,
    right: 0,
  },
  questScroll: {
    paddingHorizontal: spacing.md,
  },
});
