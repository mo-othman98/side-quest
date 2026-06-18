import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { RootStackParamList } from '../types';
import { useAuth } from '../context/AuthContext';
import { useQuests } from '../context/QuestContext';
import { CategoryBadge, XPBadge } from '../components';
import { colors, spacing, typography, borderRadius } from '../theme';
import { formatRelativeTime } from '../utils/gamification';

type Props = NativeStackScreenProps<RootStackParamList, 'MyCompletions'>;

export function MyCompletionsScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { getUserCompletions } = useQuests();

  if (!user) return null;

  const completions = getUserCompletions(user.id);

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <View style={styles.summary}>
        <Ionicons name="checkmark-done-circle" size={24} color={colors.success} />
        <View>
          <Text style={styles.summaryTitle}>{completions.length} Quests Completed</Text>
          <Text style={styles.summarySub}>
            {user.questsCompleted} total · {user.xp} XP earned
          </Text>
        </View>
      </View>

      <FlatList
        data={completions}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('CompletionDetail', { completionId: item.id })}
            activeOpacity={0.85}
          >
            <Image source={{ uri: item.mediaUrl }} style={styles.thumb} />
            <View style={styles.cardBody}>
              <Text style={styles.questTitle}>{item.questTitle}</Text>
              <CategoryBadge category={item.questCategory} size="sm" />
              <View style={styles.metaRow}>
                <XPBadge xp={item.xpEarned} size="sm" />
                <View style={styles.voteMeta}>
                  <Ionicons name="arrow-up" size={12} color={colors.textSecondary} />
                  <Text style={styles.voteText}>{item.voteCount}</Text>
                </View>
                <Text style={styles.date}>{formatRelativeTime(item.completedAt)}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="camera-outline" size={48} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>No completions yet</Text>
            <Text style={styles.emptyText}>
              Activate a quest on the map, capture proof with your camera, and submit!
            </Text>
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
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    margin: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  summaryTitle: {
    ...typography.subtitle,
    color: colors.text,
  },
  summarySub: {
    ...typography.small,
    color: colors.textSecondary,
    marginTop: 2,
  },
  list: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    paddingRight: spacing.sm,
  },
  thumb: {
    width: 88,
    height: 88,
    backgroundColor: colors.cardElevated,
  },
  cardBody: {
    flex: 1,
    padding: spacing.sm,
    gap: 6,
  },
  questTitle: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flexWrap: 'wrap',
  },
  voteMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  voteText: {
    ...typography.small,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  date: {
    ...typography.small,
    color: colors.textMuted,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 64,
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  emptyTitle: {
    ...typography.subtitle,
    color: colors.textSecondary,
  },
  emptyText: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
