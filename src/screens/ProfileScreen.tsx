import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import { useQuests } from '../context/QuestContext';
import { MOCK_QUESTS } from '../data/mockData';
import { RootStackParamList, QuestCategory, CategoryStats } from '../types';

import {
  Avatar,
  LevelProgress,
  StatCard,
  Button,
  AchievementBadge,
  CompletionStats,
  LeaderboardBadge,
} from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';
import { formatXp, xpNeededForNextLevel } from '../utils/gamification';

export function ProfileScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { user, logout } = useAuth();
  const { activeQuestId, getQuestById, getUserCompletions, getAchievementsForUser } = useQuests();

  if (!user) return null;

  const userCompletions = getUserCompletions(user.id);
  const achievements = getAchievementsForUser(user.id);
  const activeQuest = activeQuestId ? getQuestById(activeQuestId) : null;
  const xpToNext = xpNeededForNextLevel(user.xp);

  const categoryStats: CategoryStats[] = useMemo(() => {
    const categories: QuestCategory[] = ['discovery', 'photography', 'social', 'sports', 'food'];
    return categories.map((cat) => ({
      category: cat,
      total: MOCK_QUESTS.filter((q) => q.category === cat).length,
      completed: userCompletions.filter((f) => f.questCategory === cat).length,
    }));
  }, [userCompletions]);

  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  const openCompletions = () => navigation.navigate('MyCompletions');

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[`${colors.primary}30`, colors.background]}
          style={styles.profileHeader}
        >
          <Avatar username={user.username} size={88} />
          <Text style={styles.username}>{user.username}</Text>

          <View style={styles.badgesRow}>
            {user.isGuest && (
              <View style={styles.guestBadge}>
                <Text style={styles.guestText}>Guest</Text>
              </View>
            )}
            {user.leaderboardRank && (
              <LeaderboardBadge rank={user.leaderboardRank} />
            )}
            <View style={styles.levelBadge}>
              <Ionicons name="shield" size={12} color={colors.primaryLight} />
              <Text style={styles.levelBadgeText}>Level {user.level}</Text>
            </View>
          </View>

          <Text style={styles.bio}>{user.bio}</Text>
        </LinearGradient>

        <View style={styles.levelSection}>
          <View style={styles.levelHeader}>
            <Text style={styles.sectionTitle}>Level Progress</Text>
            <Text style={styles.xpToNext}>{xpToNext} XP to next level</Text>
          </View>
          <LevelProgress xp={user.xp} />
        </View>

        <View style={styles.statsRow}>
          <StatCard icon="flash" label="Total XP" value={formatXp(user.xp)} accentColor={colors.warning} />
          <StatCard icon="shield" label="Level" value={user.level} accentColor={colors.primary} />
          <StatCard icon="checkmark-done" label="Completed" value={user.questsCompleted} accentColor={colors.success} onPress={openCompletions} />
        </View>

        <View style={styles.statsSection}>
          <CompletionStats
            stats={categoryStats}
            totalCompleted={user.questsCompleted}
            totalQuests={MOCK_QUESTS.length}
          />
        </View>

        {activeQuest && (
          <View style={styles.activeSection}>
            <Text style={styles.sectionTitle}>Active Quest</Text>
            <View style={styles.activeCard}>
              <Ionicons name="radio-button-on" size={16} color={colors.success} />
              <View style={styles.activeInfo}>
                <Text style={styles.activeTitle}>{activeQuest.title}</Text>
                <Text style={styles.activeLocation}>{activeQuest.locationName}</Text>
              </View>
              <View style={styles.activeXp}>
                <Ionicons name="flash" size={12} color={colors.warning} />
                <Text style={styles.activeXpText}>{activeQuest.xpReward}</Text>
              </View>
            </View>
            <Button
              title="Submit Proof"
              onPress={() => navigation.navigate('SubmitProof', { questId: activeQuest.id })}
              size="md"
              style={styles.submitProofBtn}
              icon={<Ionicons name="camera" size={18} color={colors.text} />}
            />
          </View>
        )}

        <View style={styles.achievementsSection}>
          <View style={styles.achievementsHeader}>
            <Text style={styles.sectionTitle}>Achievements</Text>
            <Text style={styles.achievementCount}>{unlockedCount}/{achievements.length}</Text>
          </View>
          <View style={styles.achievementsGrid}>
            {achievements.map((achievement) => (
              <AchievementBadge key={achievement.id} achievement={achievement} />
            ))}
          </View>
        </View>

        <View style={styles.completionsSection}>
          <TouchableOpacity style={styles.completionsHeader} onPress={openCompletions} activeOpacity={0.8}>
            <Text style={styles.sectionTitle}>
              My Completions {userCompletions.length > 0 ? `(${userCompletions.length})` : ''}
            </Text>
            {userCompletions.length > 0 && (
              <View style={styles.viewAllRow}>
                <Text style={styles.viewAll}>View all</Text>
                <Ionicons name="chevron-forward" size={16} color={colors.primaryLight} />
              </View>
            )}
          </TouchableOpacity>
          {userCompletions.length > 0 ? (
            <View style={styles.completionGrid}>
              {userCompletions.slice(0, 4).map((completion) => (
                <TouchableOpacity
                  key={completion.id}
                  style={styles.completionItem}
                  activeOpacity={0.8}
                  onPress={() => navigation.navigate('CompletionDetail', { completionId: completion.id })}
                >
                  <Image source={{ uri: completion.mediaUrl }} style={styles.completionImage} />
                  <View style={styles.completionOverlay}>
                    <Text style={styles.completionTitle} numberOfLines={1}>
                      {completion.questTitle}
                    </Text>
                    <View style={styles.completionMeta}>
                      <Ionicons name="arrow-up" size={10} color={colors.text} />
                      <Text style={styles.completionVotes}>{completion.voteCount}</Text>
                      <Ionicons name="flash" size={10} color={colors.warning} style={{ marginLeft: 6 }} />
                      <Text style={styles.completionXp}>{completion.xpEarned}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.emptyCompletions}>
              <Ionicons name="camera-outline" size={32} color={colors.textMuted} />
              <Text style={styles.emptyText}>No completions yet</Text>
              <Text style={styles.emptySubtext}>Activate a quest on the map and capture proof with your camera!</Text>
            </View>
          )}
        </View>

        <Button
          title="Log Out"
          onPress={handleLogout}
          variant="outline"
          size="md"
          style={styles.logoutBtn}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingBottom: spacing.xxl,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  username: {
    ...typography.title,
    color: colors.text,
  },
  badgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  guestBadge: {
    backgroundColor: `${colors.primary}20`,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: `${colors.primary}40`,
  },
  guestText: {
    ...typography.small,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.primary}20`,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: `${colors.primary}40`,
  },
  levelBadgeText: {
    ...typography.small,
    color: colors.primaryLight,
    fontWeight: '700',
  },
  bio: {
    ...typography.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  levelSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  xpToNext: {
    ...typography.small,
    color: colors.warning,
    fontWeight: '600',
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  statsSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  activeSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  activeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: `${colors.success}30`,
    padding: spacing.md,
  },
  activeInfo: {
    flex: 1,
  },
  activeTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
  },
  activeLocation: {
    ...typography.small,
    color: colors.textMuted,
  },
  activeXp: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: `${colors.warning}15`,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  activeXpText: {
    ...typography.small,
    color: colors.warning,
    fontWeight: '700',
  },
  submitProofBtn: {
    marginTop: spacing.sm,
  },
  achievementsSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  achievementsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  achievementCount: {
    ...typography.caption,
    color: colors.primaryLight,
    fontWeight: '700',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  completionsSection: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  completionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  viewAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  viewAll: {
    ...typography.caption,
    color: colors.primaryLight,
    fontWeight: '600',
  },
  completionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  completionItem: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    backgroundColor: colors.card,
  },
  completionImage: {
    width: '100%',
    height: '100%',
  },
  completionOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
    padding: spacing.sm,
  },
  completionTitle: {
    ...typography.small,
    color: colors.text,
    fontWeight: '600',
  },
  completionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: 2,
  },
  completionVotes: {
    ...typography.small,
    color: colors.text,
    fontWeight: '600',
  },
  completionXp: {
    ...typography.small,
    color: colors.warning,
    fontWeight: '600',
  },
  emptyCompletions: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.xs,
  },
  emptyText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  emptySubtext: {
    ...typography.small,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  logoutBtn: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
  },
});
