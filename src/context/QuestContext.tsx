import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { Quest, FeedCompletion, Achievement, DailyWinner } from '../types';
import { MOCK_QUESTS, MOCK_FEED, MOCK_ACHIEVEMENTS } from '../data/mockData';
import { useAuth } from './AuthContext';
import { moderateSubmission } from '../services/moderationService';
import { calculateLevel } from '../utils/gamification';
import {
  getPeriodStart,
  isInFeedPeriod,
  calculateDailyWinner,
  seedFeedDates,
  getTimeUntilRefresh,
} from '../utils/dailyFeed';

export class ModerationRejectedError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ModerationRejectedError';
  }
}

interface SubmitResult {
  xpEarned: number;
  completion: FeedCompletion;
}

interface QuestContextType {
  quests: Quest[];
  feed: FeedCompletion[];
  dailyFeed: FeedCompletion[];
  feedPeriodStart: number;
  timeUntilFeedRefresh: number;
  lastDailyWinner: DailyWinner | null;
  activeQuestId: string | null;
  activateQuest: (questId: string) => void;
  deactivateQuest: () => void;
  upvoteCompletion: (completionId: string) => void;
  getQuestById: (id: string) => Quest | undefined;
  submitQuestProof: (
    questId: string,
    mediaUri: string,
    mediaType: 'photo' | 'video'
  ) => Promise<SubmitResult>;
  getUserCompletions: (userId: string) => FeedCompletion[];
  getAchievementsForUser: (userId: string) => Achievement[];
  completedQuestIds: string[];
  isQuestCompleted: (questId: string) => boolean;
}

const DAILY_ACHIEVEMENT_ID = 'a_daily';

const QuestContext = createContext<QuestContextType | undefined>(undefined);

export function QuestProvider({ children }: { children: ReactNode }) {
  const [quests] = useState<Quest[]>(MOCK_QUESTS);
  const [feed, setFeed] = useState<FeedCompletion[]>(() => seedFeedDates(MOCK_FEED));
  const [feedPeriodStart, setFeedPeriodStart] = useState(() => getPeriodStart());
  const [timeUntilFeedRefresh, setTimeUntilFeedRefresh] = useState(() =>
    getTimeUntilRefresh(getPeriodStart())
  );
  const [lastDailyWinner, setLastDailyWinner] = useState<DailyWinner | null>(null);
  const [userAchievements, setUserAchievements] = useState<Record<string, string[]>>({});
  const [activeQuestId, setActiveQuestId] = useState<string | null>(null);
  const [completedQuestIds, setCompletedQuestIds] = useState<string[]>([]);
  const { user, updateUser } = useAuth();

  const awardDailyWinner = useCallback((periodStart: number) => {
    const winner = calculateDailyWinner(feed, periodStart);
    if (!winner || winner.totalVotes <= 0) return;

    setLastDailyWinner({
      userId: winner.userId,
      username: winner.username,
      totalVotes: winner.totalVotes,
      periodStart,
    });

    setUserAchievements((prev) => {
      const existing = prev[winner.userId] ?? [];
      if (existing.includes(DAILY_ACHIEVEMENT_ID)) return prev;
      return { ...prev, [winner.userId]: [...existing, DAILY_ACHIEVEMENT_ID] };
    });
  }, [feed]);

  const refreshFeedPeriod = useCallback(() => {
    const now = Date.now();
    const currentStart = getPeriodStart(now);

    if (currentStart <= feedPeriodStart) {
      setTimeUntilFeedRefresh(getTimeUntilRefresh(feedPeriodStart, now));
      return;
    }

    awardDailyWinner(feedPeriodStart);
    setFeedPeriodStart(currentStart);
    setTimeUntilFeedRefresh(getTimeUntilRefresh(currentStart, now));
  }, [feedPeriodStart, awardDailyWinner]);

  useEffect(() => {
    refreshFeedPeriod();
    const interval = setInterval(() => {
      refreshFeedPeriod();
    }, 60_000);
    return () => clearInterval(interval);
  }, [refreshFeedPeriod]);

  const dailyFeed = feed
    .filter((item) => isInFeedPeriod(item.completedAt, feedPeriodStart))
    .sort((a, b) => b.voteCount - a.voteCount);

  const activateQuest = useCallback((questId: string) => {
    if (completedQuestIds.includes(questId)) return;
    setActiveQuestId(questId);
  }, [completedQuestIds]);

  const deactivateQuest = useCallback(() => {
    setActiveQuestId(null);
  }, []);

  const upvoteCompletion = useCallback((completionId: string) => {
    setFeed((prev) =>
      prev.map((item) => {
        if (item.id !== completionId) return item;
        if (item.hasVoted) {
          return { ...item, hasVoted: false, voteCount: item.voteCount - 1 };
        }
        return { ...item, hasVoted: true, voteCount: item.voteCount + 1 };
      })
    );
  }, []);

  const getQuestById = useCallback(
    (id: string) => quests.find((q) => q.id === id),
    [quests]
  );

  const getUserCompletions = useCallback(
    (userId: string) => feed.filter((f) => f.userId === userId),
    [feed]
  );

  const getAchievementsForUser = useCallback(
    (userId: string): Achievement[] => {
      const earned = new Set(userAchievements[userId] ?? []);
      return MOCK_ACHIEVEMENTS.map((a) => ({
        ...a,
        unlocked: a.unlocked || earned.has(a.id),
      }));
    },
    [userAchievements]
  );

  const isQuestCompleted = useCallback(
    (questId: string) => completedQuestIds.includes(questId),
    [completedQuestIds]
  );

  const submitQuestProof = useCallback(
    async (
      questId: string,
      mediaUri: string,
      mediaType: 'photo' | 'video'
    ): Promise<SubmitResult> => {
      if (!user) throw new Error('You must be logged in to submit proof.');

      const quest = quests.find((q) => q.id === questId);
      if (!quest) throw new Error('Quest not found.');
      if (activeQuestId !== questId) {
        throw new Error('This quest must be active before you can submit proof.');
      }

      const moderation = await moderateSubmission(mediaUri, mediaType, {
        questTitle: quest.title,
        questCategory: quest.category,
        questDescription: quest.description,
      });

      if (!moderation.approved) {
        throw new ModerationRejectedError(
          moderation.reason ??
            'Your submission was flagged by our safety review. Please try a different photo that matches the quest.'
        );
      }

      const completion: FeedCompletion = {
        id: `f_${Date.now()}`,
        userId: user.id,
        username: user.username,
        questId: quest.id,
        questTitle: quest.title,
        questCategory: quest.category,
        questCity: quest.city,
        xpEarned: quest.xpReward,
        mediaUrl: mediaUri,
        mediaType,
        voteCount: 0,
        hasVoted: false,
        completedAt: new Date().toISOString(),
      };

      setFeed((prev) => [completion, ...prev]);
      setActiveQuestId(null);
      setCompletedQuestIds((prev) =>
        prev.includes(questId) ? prev : [...prev, questId]
      );

      const newXp = user.xp + quest.xpReward;
      updateUser({
        xp: newXp,
        level: calculateLevel(newXp),
        questsCompleted: user.questsCompleted + 1,
      });

      return { xpEarned: quest.xpReward, completion };
    },
    [user, quests, activeQuestId, updateUser]
  );

  return (
    <QuestContext.Provider
      value={{
        quests,
        feed,
        dailyFeed,
        feedPeriodStart,
        timeUntilFeedRefresh,
        lastDailyWinner,
        activeQuestId,
        activateQuest,
        deactivateQuest,
        upvoteCompletion,
        getQuestById,
        submitQuestProof,
        getUserCompletions,
        getAchievementsForUser,
        completedQuestIds,
        isQuestCompleted,
      }}
    >
      {children}
    </QuestContext.Provider>
  );
}

export function useQuests() {
  const context = useContext(QuestContext);
  if (!context) throw new Error('useQuests must be used within QuestProvider');
  return context;
}
