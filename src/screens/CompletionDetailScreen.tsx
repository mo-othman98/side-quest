import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { useQuests } from '../context/QuestContext';
import { CategoryBadge, XPBadge, Avatar } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';
import { formatRelativeTime } from '../utils/gamification';

type Props = NativeStackScreenProps<RootStackParamList, 'CompletionDetail'>;

export function CompletionDetailScreen({ route }: Props) {
  const { completionId } = route.params;
  const { feed } = useQuests();
  const completion = feed.find((f) => f.id === completionId);

  if (!completion) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>Completion not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: completion.mediaUrl }} style={styles.media} />

        {completion.mediaType === 'video' && (
          <View style={styles.videoBadge}>
            <Ionicons name="videocam" size={14} color={colors.text} />
            <Text style={styles.videoText}>Video proof</Text>
          </View>
        )}

        <View style={styles.content}>
          <View style={styles.userRow}>
            <Avatar username={completion.username} size={44} />
            <View>
              <Text style={styles.username}>{completion.username}</Text>
              <Text style={styles.date}>{formatRelativeTime(completion.completedAt)}</Text>
            </View>
          </View>

          <Text style={styles.questTitle}>{completion.questTitle}</Text>
          <View style={styles.badges}>
            <CategoryBadge category={completion.questCategory} />
            <XPBadge xp={completion.xpEarned} />
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Ionicons name="arrow-up" size={20} color={colors.primaryLight} />
              <Text style={styles.statValue}>{completion.voteCount}</Text>
              <Text style={styles.statLabel}>Votes</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="flash" size={20} color={colors.warning} />
              <Text style={styles.statValue}>{completion.xpEarned}</Text>
              <Text style={styles.statLabel}>XP Earned</Text>
            </View>
            <View style={styles.statBox}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={styles.statValue}>Done</Text>
              <Text style={styles.statLabel}>Status</Text>
            </View>
          </View>
        </View>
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
    paddingBottom: spacing.xl,
  },
  media: {
    width: '100%',
    height: 360,
    backgroundColor: colors.cardElevated,
  },
  videoBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
  },
  videoText: {
    ...typography.small,
    color: colors.text,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  username: {
    ...typography.subtitle,
    color: colors.text,
  },
  date: {
    ...typography.small,
    color: colors.textMuted,
  },
  questTitle: {
    ...typography.title,
    color: colors.text,
  },
  badges: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: 4,
  },
  statValue: {
    ...typography.subtitle,
    color: colors.text,
    fontWeight: '800',
  },
  statLabel: {
    ...typography.small,
    color: colors.textMuted,
  },
  errorText: {
    ...typography.body,
    color: colors.error,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
