import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, borderRadius, typography } from '../theme';

interface VoteBarProps {
  voteCount: number;
  hasVoted: boolean;
  onVote: () => void;
  maxVotes?: number;
}

export function VoteBar({ voteCount, hasVoted, onVote, maxVotes = 350 }: VoteBarProps) {
  const pct = Math.min((voteCount / maxVotes) * 100, 100);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.voteButton, hasVoted && styles.votedButton]}
        onPress={onVote}
        activeOpacity={0.7}
      >
        <Ionicons
          name={hasVoted ? 'arrow-up-circle' : 'arrow-up-circle-outline'}
          size={28}
          color={hasVoted ? colors.primary : colors.textSecondary}
        />
        <View style={styles.voteInfo}>
          <Text style={[styles.voteCount, hasVoted && styles.votedCount]}>{voteCount}</Text>
          <Text style={styles.voteLabel}>{hasVoted ? 'Upvoted' : 'Upvote'}</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.barContainer}>
        <View style={styles.barTrack}>
          <View style={[styles.barFill, { width: `${pct}%` }, hasVoted && styles.barFillVoted]} />
        </View>
        {voteCount >= 100 && (
          <View style={styles.hotBadge}>
            <Ionicons name="flame" size={10} color={colors.error} />
            <Text style={styles.hotText}>Hot</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  voteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingRight: 12,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  votedButton: {
    backgroundColor: `${colors.primary}15`,
  },
  voteInfo: {
    alignItems: 'flex-start',
  },
  voteCount: {
    ...typography.subtitle,
    color: colors.text,
    fontWeight: '800',
    lineHeight: 22,
  },
  votedCount: {
    color: colors.primaryLight,
  },
  voteLabel: {
    ...typography.small,
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '600',
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  barTrack: {
    flex: 1,
    height: 4,
    backgroundColor: colors.cardElevated,
    borderRadius: 2,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: colors.textMuted,
    borderRadius: 2,
  },
  barFillVoted: {
    backgroundColor: colors.primary,
  },
  hotBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: `${colors.error}20`,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  hotText: {
    ...typography.small,
    fontSize: 9,
    color: colors.error,
    fontWeight: '700',
  },
});
