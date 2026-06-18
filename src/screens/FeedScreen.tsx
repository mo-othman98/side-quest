import React, { useMemo, useState } from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuests } from '../context/QuestContext';
import { FeedCard, FilterDropdown } from '../components';
import { useCityOptions, useCategoryOptions } from '../utils/filterOptions';
import { formatCountdown } from '../utils/dailyFeed';
import { colors, spacing, typography, borderRadius } from '../theme';
import { QuestCategory, CityId, RootStackParamList } from '../types';

export function FeedScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    dailyFeed,
    upvoteCompletion,
    timeUntilFeedRefresh,
    lastDailyWinner,
  } = useQuests();
  const [selectedCategory, setSelectedCategory] = useState<QuestCategory | null>(null);
  const [selectedCity, setSelectedCity] = useState<CityId | null>(null);

  const cityCounts = useMemo(() => {
    const counts = {} as Record<CityId, number>;
    dailyFeed.forEach((item) => {
      counts[item.questCity] = (counts[item.questCity] ?? 0) + 1;
    });
    return counts;
  }, [dailyFeed]);

  const categoryCounts = useMemo(() => {
    const counts: Record<QuestCategory, number> = {
      discovery: 0,
      photography: 0,
      social: 0,
      sports: 0,
      food: 0,
    };
    dailyFeed.forEach((item) => {
      counts[item.questCategory]++;
    });
    return counts;
  }, [dailyFeed]);

  const filteredFeed = useMemo(() => {
    let items = dailyFeed;
    if (selectedCity) {
      items = items.filter((f) => f.questCity === selectedCity);
    }
    if (selectedCategory) {
      items = items.filter((f) => f.questCategory === selectedCategory);
    }
    return items;
  }, [dailyFeed, selectedCategory, selectedCity]);

  const cityOptions = useCityOptions(cityCounts, true);
  const categoryOptions = useCategoryOptions(categoryCounts);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="flame" size={22} color={colors.error} />
          <View style={styles.titleBlock}>
            <Text style={styles.title}>Today's Feed</Text>
            <Text style={styles.subtitle}>
              Refreshes in {formatCountdown(timeUntilFeedRefresh)}
            </Text>
          </View>
        </View>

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
        </View>
      </View>

      <FlatList
        data={filteredFeed}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <FeedCard
            completion={item}
            rank={index + 1}
            onUpvote={upvoteCompletion}
            onPress={() => navigation.navigate('CompletionDetail', { completionId: item.id })}
          />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          lastDailyWinner ? (
            <View style={styles.winnerBanner}>
              <Ionicons name="trophy" size={20} color={colors.gold} />
              <View style={styles.winnerText}>
                <Text style={styles.winnerLabel}>Yesterday's champion</Text>
                <Text style={styles.winnerName}>
                  {lastDailyWinner.username} · {lastDailyWinner.totalVotes} votes
                </Text>
              </View>
            </View>
          ) : null
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="images-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyText}>No submissions today</Text>
            <Text style={styles.emptySubtext}>Complete a quest and be the first to post!</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  titleBlock: {
    flex: 1,
  },
  title: {
    ...typography.title,
    color: colors.text,
  },
  subtitle: {
    ...typography.small,
    color: colors.textSecondary,
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xl,
  },
  winnerBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: `${colors.gold}15`,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: `${colors.gold}35`,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  winnerText: {
    flex: 1,
  },
  winnerLabel: {
    ...typography.small,
    fontSize: 10,
    color: colors.gold,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  winnerName: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '600',
    marginTop: 2,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 48,
    gap: spacing.sm,
  },
  emptyText: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
  emptySubtext: {
    ...typography.caption,
    color: colors.textMuted,
  },
});
