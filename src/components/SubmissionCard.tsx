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
import { colors, borderRadius, spacing, typography } from '../theme';
import { Avatar } from './Avatar';
import { formatRelativeTime } from '../utils/gamification';

interface SubmissionCardProps {
  completion: FeedCompletion;
  onPress: () => void;
  onUpvote: (id: string) => void;
}

export function SubmissionCard({ completion, onPress, onUpvote }: SubmissionCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.mediaWrap}>
        <Image source={{ uri: completion.mediaUrl }} style={styles.media} />
        {completion.mediaType === 'video' && (
          <View style={styles.videoBadge}>
            <Ionicons name="play" size={12} color={colors.text} />
          </View>
        )}
      </View>

      <View style={styles.info}>
        <View style={styles.userRow}>
          <Avatar username={completion.username} size={24} />
          <Text style={styles.username} numberOfLines={1}>{completion.username}</Text>
        </View>
        <Text style={styles.time}>{formatRelativeTime(completion.completedAt)}</Text>
        <Text style={styles.xp}>{completion.xpEarned} XP earned</Text>
      </View>

      <TouchableOpacity
        style={[styles.voteBtn, completion.hasVoted && styles.votedBtn]}
        onPress={(e) => {
          e.stopPropagation?.();
          onUpvote(completion.id);
        }}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons
          name={completion.hasVoted ? 'arrow-up' : 'arrow-up-outline'}
          size={16}
          color={completion.hasVoted ? colors.text : colors.primaryLight}
        />
        <Text style={[styles.voteCount, completion.hasVoted && styles.votedCount]}>
          {completion.voteCount}
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  mediaWrap: {
    position: 'relative',
  },
  media: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.cardElevated,
  },
  videoBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    gap: 2,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  username: {
    ...typography.caption,
    color: colors.text,
    fontWeight: '700',
    flex: 1,
  },
  time: {
    ...typography.small,
    fontSize: 11,
    color: colors.textSecondary,
  },
  xp: {
    ...typography.small,
    fontSize: 10,
    color: colors.warning,
    fontWeight: '600',
  },
  voteBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.cardElevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  votedBtn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  voteCount: {
    ...typography.small,
    fontSize: 11,
    color: colors.primaryLight,
    fontWeight: '800',
    marginTop: 2,
  },
  votedCount: {
    color: colors.text,
  },
});
