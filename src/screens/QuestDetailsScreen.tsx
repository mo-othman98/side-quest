import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { useQuests } from '../context/QuestContext';
import {
  CategoryBadge,
  XPBadge,
  Button,
  Card,
  SubmissionCard,
} from '../components';
import { colors, spacing, typography, borderRadius, categoryColors, categoryIcons } from '../theme';
import { CITY_MAP } from '../data/cities';
import {
  filterSubmissionsByTime,
  SubmissionTimeFilter,
  SUBMISSION_TIME_LABELS,
} from '../utils/submissions';

type Props = NativeStackScreenProps<RootStackParamList, 'QuestDetails'>;

const difficultyConfig = {
  easy: { label: 'Easy', color: colors.success, icon: 'leaf' as const },
  medium: { label: 'Medium', color: colors.warning, icon: 'flame' as const },
  hard: { label: 'Hard', color: colors.error, icon: 'skull' as const },
};

const TIME_FILTERS: SubmissionTimeFilter[] = ['all', 'week', 'day'];

export function QuestDetailsScreen({ route, navigation }: Props) {
  const { questId } = route.params;
  const { feed, getQuestById, activeQuestId, activateQuest, deactivateQuest, isQuestCompleted, upvoteCompletion } = useQuests();
  const [timeFilter, setTimeFilter] = useState<SubmissionTimeFilter>('all');
  const quest = getQuestById(questId);

  const questSubmissions = useMemo(() => {
    if (!quest) return [];
    return feed
      .filter((f) => f.questId === quest.id)
      .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
  }, [feed, quest]);

  const filteredSubmissions = useMemo(
    () => filterSubmissionsByTime(questSubmissions, timeFilter),
    [questSubmissions, timeFilter]
  );

  const submissionCounts = useMemo(() => ({
    all: questSubmissions.length,
    week: filterSubmissionsByTime(questSubmissions, 'week').length,
    day: filterSubmissionsByTime(questSubmissions, 'day').length,
  }), [questSubmissions]);

  if (!quest) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Quest not found</Text>
      </SafeAreaView>
    );
  }

  const isActive = activeQuestId === quest.id;
  const completed = isQuestCompleted(quest.id);
  const difficulty = difficultyConfig[quest.difficulty];
  const categoryColor = categoryColors[quest.category];
  const categoryIcon = categoryIcons[quest.category];
  const cityName = CITY_MAP[quest.city].name;

  const handleActivate = () => {
    if (completed) {
      Alert.alert('Already Completed', 'You\'ve already completed this quest. Try a new one!');
      return;
    }

    if (isActive) {
      deactivateQuest();
      Alert.alert('Quest Deactivated', `"${quest.title}" is no longer your active quest.`);
      return;
    }

    if (activeQuestId) {
      const current = getQuestById(activeQuestId);
      Alert.alert(
        'Switch Active Quest?',
        `You currently have "${current?.title}" active. Switch to "${quest.title}"?`,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Switch',
            onPress: () => {
              activateQuest(quest.id);
              Alert.alert('Quest Activated!', `"${quest.title}" is now your active quest. Go explore ${cityName}!`);
            },
          },
        ]
      );
      return;
    }

    activateQuest(quest.id);
    Alert.alert('Quest Activated!', `"${quest.title}" is now your active quest. Go explore ${cityName}!`);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[styles.heroSection, { borderColor: `${categoryColor}40` }]}>
          <View style={[styles.iconCircle, { backgroundColor: `${categoryColor}20`, borderColor: `${categoryColor}50` }]}>
            <Ionicons name={categoryIcon} size={32} color={categoryColor} />
          </View>

          <Text style={styles.title}>{quest.title}</Text>
          <Text style={styles.location}>
            <Ionicons name="location" size={14} color={colors.textSecondary} />
            {'  '}{quest.locationName}
          </Text>

          <View style={styles.badges}>
            <CategoryBadge category={quest.category} />
            <View style={[styles.difficultyBadge, { backgroundColor: `${difficulty.color}20`, borderColor: `${difficulty.color}40` }]}>
              <Ionicons name={difficulty.icon} size={12} color={difficulty.color} />
              <Text style={[styles.difficultyText, { color: difficulty.color }]}>
                {difficulty.label}
              </Text>
            </View>
          </View>
        </View>

        <Card glow style={styles.xpCard}>
          <View style={styles.xpRow}>
            <View>
              <Text style={styles.xpLabel}>XP Reward</Text>
              <XPBadge xp={quest.xpReward} size="lg" />
            </View>
            {isActive && (
              <View style={styles.activeIndicator}>
                <Ionicons name="radio-button-on" size={12} color={colors.success} />
                <Text style={styles.activeText}>Active</Text>
              </View>
            )}
            {completed && (
              <View style={styles.completedIndicator}>
                <Ionicons name="checkmark-circle" size={12} color={colors.success} />
                <Text style={styles.completedText}>Completed</Text>
              </View>
            )}
          </View>
        </Card>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mission Brief</Text>
          <Text style={styles.description}>{quest.description}</Text>
        </View>

        <View style={styles.section}>
          <View style={styles.submissionsHeader}>
            <Text style={styles.sectionTitle}>Submissions</Text>
            <Text style={styles.submissionCount}>
              {filteredSubmissions.length} posted
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.timeFilterRow}
          >
            {TIME_FILTERS.map((filter) => {
              const active = timeFilter === filter;
              const count = submissionCounts[filter];
              return (
                <TouchableOpacity
                  key={filter}
                  style={[styles.timeChip, active && styles.timeChipActive]}
                  onPress={() => setTimeFilter(filter)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.timeChipText, active && styles.timeChipTextActive]}>
                    {SUBMISSION_TIME_LABELS[filter]}
                  </Text>
                  <View style={[styles.timeChipCount, active && styles.timeChipCountActive]}>
                    <Text style={[styles.timeChipCountText, active && styles.timeChipCountTextActive]}>
                      {count}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {filteredSubmissions.length === 0 ? (
            <View style={styles.emptySubmissions}>
              <Ionicons name="images-outline" size={36} color={colors.textMuted} />
              <Text style={styles.emptyText}>No submissions in this period</Text>
              <Text style={styles.emptySubtext}>Be the first to complete this quest!</Text>
            </View>
          ) : (
            filteredSubmissions.map((submission) => (
              <SubmissionCard
                key={submission.id}
                completion={submission}
                onUpvote={upvoteCompletion}
                onPress={() => navigation.navigate('CompletionDetail', { completionId: submission.id })}
              />
            ))
          )}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {isActive && !completed && (
          <Button
            title="Submit Proof"
            onPress={() => navigation.navigate('SubmitProof', { questId: quest.id })}
            size="lg"
            style={styles.submitBtn}
            icon={<Ionicons name="camera" size={20} color={colors.text} />}
          />
        )}
        {!completed && (
          <Button
            title={isActive ? 'Deactivate Quest' : 'Activate Quest'}
            onPress={handleActivate}
            variant={isActive ? 'outline' : 'primary'}
            size="lg"
            icon={
              <Ionicons
                name={isActive ? 'close-circle' : 'flash'}
                size={20}
                color={isActive ? colors.primaryLight : colors.text}
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    padding: spacing.lg,
    paddingBottom: 160,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: spacing.lg,
    gap: spacing.sm,
    padding: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  title: {
    ...typography.title,
    color: colors.text,
    textAlign: 'center',
  },
  location: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  difficultyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  difficultyText: {
    ...typography.small,
    fontWeight: '600',
  },
  xpCard: {
    marginBottom: spacing.lg,
  },
  xpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  xpLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  activeIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.success}15`,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
  },
  activeText: {
    ...typography.small,
    color: colors.success,
    fontWeight: '700',
  },
  completedIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.primary}15`,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
  },
  completedText: {
    ...typography.small,
    color: colors.primaryLight,
    fontWeight: '700',
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
  },
  submissionsHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  submissionCount: {
    ...typography.small,
    color: colors.textMuted,
  },
  timeFilterRow: {
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  timeChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: borderRadius.full,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.xs,
  },
  timeChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  timeChipText: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  timeChipTextActive: {
    color: colors.text,
  },
  timeChipCount: {
    backgroundColor: colors.cardElevated,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: borderRadius.full,
    minWidth: 18,
    alignItems: 'center',
  },
  timeChipCountActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  timeChipCountText: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '700',
  },
  timeChipCountTextActive: {
    color: colors.text,
  },
  description: {
    ...typography.body,
    color: colors.textSecondary,
    lineHeight: 24,
    marginTop: spacing.sm,
  },
  emptySubmissions: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.sm,
  },
  emptyText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  emptySubtext: {
    ...typography.small,
    color: colors.textMuted,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: spacing.lg,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    gap: spacing.sm,
  },
  submitBtn: {
    marginBottom: 0,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
