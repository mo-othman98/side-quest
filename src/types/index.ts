export type QuestCategory =
  | 'discovery'
  | 'photography'
  | 'social'
  | 'sports'
  | 'food';

export type CityId =
  | 'rabat'
  | 'new_york'
  | 'san_francisco'
  | 'bangkok'
  | 'london'
  | 'paris'
  | 'tokyo'
  | 'dubai'
  | 'singapore'
  | 'barcelona'
  | 'rome'
  | 'istanbul';

export interface Quest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  category: QuestCategory;
  city: CityId;
  latitude: number;
  longitude: number;
  difficulty: 'easy' | 'medium' | 'hard';
  locationName: string;
}

export interface User {
  id: string;
  username: string;
  bio: string;
  xp: number;
  level: number;
  questsCompleted: number;
  isGuest?: boolean;
  leaderboardRank?: number;
}

export interface FeedCompletion {
  id: string;
  userId: string;
  username: string;
  questId: string;
  questTitle: string;
  questCategory: QuestCategory;
  questCity: CityId;
  xpEarned: number;
  mediaUrl: string;
  mediaType: 'photo' | 'video';
  voteCount: number;
  hasVoted: boolean;
  completedAt: string;
  isTrending?: boolean;
  leaderboardRank?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress?: number;
  target?: number;
  color: string;
  earnedAt?: string;
}

export interface DailyWinner {
  userId: string;
  username: string;
  totalVotes: number;
  periodStart: number;
}

export interface CategoryStats {
  category: QuestCategory;
  completed: number;
  total: number;
}

export interface AuthUser extends User {
  email?: string;
}

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  QuestDetails: { questId: string };
  SubmitProof: { questId: string };
  MyCompletions: undefined;
  CompletionDetail: { completionId: string };
};

export type MainTabParamList = {
  Map: undefined;
  Feed: undefined;
  Profile: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
};
