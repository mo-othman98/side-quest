import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { User } from '../types';
import { colors, spacing, typography, borderRadius } from '../theme';
import { Avatar } from './Avatar';
import { formatXp } from '../utils/gamification';

interface LeaderboardPodiumProps {
  users: User[];
}

export function LeaderboardPodium({ users }: LeaderboardPodiumProps) {
  const top3 = users.slice(0, 3);
  const podiumOrder = [top3[1], top3[0], top3[2]].filter(Boolean);

  const podiumHeights = [60, 80, 45];
  const podiumColors = [colors.silver, colors.gold, colors.bronze];
  const ranks = [2, 1, 3];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="trophy" size={18} color={colors.primary} />
        <Text style={styles.title}>Top Adventurers</Text>
      </View>

      <View style={styles.podium}>
        {podiumOrder.map((user, index) => {
          if (!user) return null;
          const height = podiumHeights[index];
          const color = podiumColors[index];
          const rank = ranks[index];

          return (
            <View key={user.id} style={styles.podiumSlot}>
              <Avatar username={user.username} size={rank === 1 ? 44 : 36} />
              <Text style={styles.username} numberOfLines={1}>{user.username}</Text>
              <Text style={styles.xp}>{formatXp(user.xp)} XP</Text>
              <View style={[styles.podiumBlock, { height, backgroundColor: `${color}30`, borderColor: `${color}60` }]}>
                <Text style={[styles.rankLabel, { color }]}>#{rank}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.subtitle,
    color: colors.text,
  },
  podium: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  podiumSlot: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  username: {
    ...typography.small,
    color: colors.text,
    fontWeight: '700',
    maxWidth: 80,
    textAlign: 'center',
  },
  xp: {
    ...typography.small,
    fontSize: 10,
    color: colors.warning,
    fontWeight: '600',
    marginBottom: 4,
  },
  podiumBlock: {
    width: '100%',
    borderTopLeftRadius: borderRadius.sm,
    borderTopRightRadius: borderRadius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankLabel: {
    ...typography.subtitle,
    fontWeight: '800',
  },
});
