import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FeedCompletion } from '../types';
import { getCityLabel } from '../data/cities';
import { colors, borderRadius, spacing, typography, categoryColors } from '../theme';
import { Avatar } from './Avatar';
import { CategoryBadge } from './CategoryBadge';
import { formatRelativeTime } from '../utils/gamification';

interface FeedCardProps {
  completion: FeedCompletion;
  onUpvote: (id: string) => void;
  onPress?: () => void;
  rank?: number;
}

export function FeedCard({ completion, onUpvote, onPress, rank }: FeedCardProps) {
  const categoryColor = categoryColors[completion.questCategory];

  const content = (
    <View style={styles.card}>
      <View style={styles.mediaContainer}>
        <Image source={{ uri: completion.mediaUrl }} style={styles.media} />

        {rank !== undefined && rank <= 3 && (
          <View style={[styles.rankBadge, rank === 1 && styles.rankGold, rank === 2 && styles.rankSilver, rank === 3 && styles.rankBronze]}>
            <Text style={styles.rankText}>#{rank}</Text>
          </View>
        )}

        {completion.mediaType === 'video' && (
          <View style={styles.videoOverlay}>
            <Ionicons name="play-circle" size={48} color="rgba(255,255,255,0.9)" />
          </View>
        )}

        <View style={styles.mediaFooter}>
          <View style={styles.userRow}>
            <Avatar username={completion.username} size={28} />
            <Text style={styles.username}>{completion.username}</Text>
            <Text style={styles.dot}>·</Text>
            <Text style={styles.time}>{formatRelativeTime(completion.completedAt)}</Text>
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={styles.questInfo}>
          <View style={[styles.categoryDot, { backgroundColor: categoryColor }]} />
          <View style={styles.questText}>
            <Text style={styles.questTitle}>{completion.questTitle}</Text>
            <View style={styles.metaRow}>
              <CategoryBadge category={completion.questCategory} size="sm" />
              <Text style={styles.cityLabel}>{getCityLabel(completion.questCity)}</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.voteButton, completion.hasVoted && styles.votedButton]}
          onPress={(e) => {
            e.stopPropagation?.();
            onUpvote(completion.id);
          }}
          activeOpacity={0.75}
        >
          <Ionicons
            name={completion.hasVoted ? 'arrow-up' : 'arrow-up-outline'}
            size={22}
            color={completion.hasVoted ? colors.text : colors.primaryLight}
          />
          <Text style={[styles.voteCount, completion.hasVoted && styles.votedCount]}>
            {completion.voteCount}
          </Text>
          <Text style={styles.voteLabel}>
            {completion.hasVoted ? 'Voted' : 'Vote'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.92}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
    overflow: 'hidden',
  },
  mediaContainer: {
    position: 'relative',
  },
  rankBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    backgroundColor: 'rgba(0,0,0,0.65)',
    borderWidth: 1,
    borderColor: `${colors.primary}60`,
    zIndex: 2,
  },
  rankGold: {
    borderColor: colors.gold,
    backgroundColor: `${colors.gold}30`,
  },
  rankSilver: {
    borderColor: colors.silver,
  },
  rankBronze: {
    borderColor: colors.bronze,
  },
  rankText: {
    ...typography.small,
    color: colors.text,
    fontWeight: '800',
  },
  media: {
    width: '100%',
    height: 260,
    backgroundColor: colors.cardElevated,
  },
  videoOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  mediaFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.45)',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  username: {
    ...typography.small,
    color: colors.text,
    fontWeight: '700',
  },
  dot: {
    color: colors.textMuted,
  },
  time: {
    ...typography.small,
    color: colors.textSecondary,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
    gap: spacing.sm,
  },
  questInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  categoryDot: {
    width: 4,
    height: '100%',
    minHeight: 36,
    borderRadius: 2,
    marginTop: 2,
  },
  questText: {
    flex: 1,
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
  cityLabel: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
  },
  voteButton: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 64,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
    backgroundColor: colors.cardElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  votedButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  voteCount: {
    ...typography.subtitle,
    color: colors.primaryLight,
    fontWeight: '800',
    marginTop: 2,
  },
  votedCount: {
    color: colors.text,
  },
  voteLabel: {
    ...typography.small,
    fontSize: 10,
    color: colors.textSecondary,
    fontWeight: '600',
  },
});
