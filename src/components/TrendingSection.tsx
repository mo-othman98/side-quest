import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FeedCompletion } from '../types';
import { colors, spacing, typography, borderRadius } from '../theme';
import { Avatar } from './Avatar';
import { LeaderboardBadge } from './LeaderboardBadge';

interface TrendingSectionProps {
  items: FeedCompletion[];
  onItemPress?: (id: string) => void;
}

export function TrendingSection({ items, onItemPress }: TrendingSectionProps) {
  if (items.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="flame" size={20} color={colors.error} />
          <Text style={styles.title}>Trending Now</Text>
        </View>
        <View style={styles.liveBadge}>
          <View style={styles.liveDot} />
          <Text style={styles.liveText}>LIVE</Text>
        </View>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() => onItemPress?.(item.id)}
            activeOpacity={0.9}
          >
            <Image source={{ uri: item.mediaUrl }} style={styles.image} />
            <View style={styles.overlay} />

            <View style={styles.rankBadge}>
              <Text style={styles.rankText}>#{index + 1}</Text>
            </View>

            {item.leaderboardRank && item.leaderboardRank <= 3 && (
              <View style={styles.leaderboardWrap}>
                <LeaderboardBadge rank={item.leaderboardRank} size="sm" />
              </View>
            )}

            <View style={styles.cardFooter}>
              <View style={styles.userRow}>
                <Avatar username={item.username} size={22} />
                <Text style={styles.username} numberOfLines={1}>{item.username}</Text>
              </View>
              <View style={styles.voteRow}>
                <Ionicons name="arrow-up" size={12} color={colors.primaryLight} />
                <Text style={styles.votes}>{item.voteCount}</Text>
              </View>
            </View>

            <Text style={styles.questTitle} numberOfLines={1}>{item.questTitle}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  title: {
    ...typography.subtitle,
    color: colors.text,
  },
  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: `${colors.error}20`,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.error,
  },
  liveText: {
    ...typography.small,
    fontSize: 10,
    color: colors.error,
    fontWeight: '800',
    letterSpacing: 1,
  },
  scroll: {
    paddingHorizontal: spacing.md,
  },
  card: {
    width: 160,
    height: 200,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
    marginRight: spacing.sm,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  rankBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: `${colors.primary}60`,
  },
  rankText: {
    ...typography.small,
    color: colors.primaryLight,
    fontWeight: '800',
  },
  leaderboardWrap: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  cardFooter: {
    position: 'absolute',
    bottom: 28,
    left: 8,
    right: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  username: {
    ...typography.small,
    fontSize: 10,
    color: colors.text,
    fontWeight: '600',
    flex: 1,
  },
  voteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  votes: {
    ...typography.small,
    fontSize: 10,
    color: colors.primaryLight,
    fontWeight: '700',
  },
  questTitle: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    right: 8,
    ...typography.small,
    fontSize: 11,
    color: colors.text,
    fontWeight: '600',
  },
});
