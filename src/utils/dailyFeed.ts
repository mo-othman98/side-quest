export const FEED_PERIOD_MS = 24 * 60 * 60 * 1000;

export function getPeriodStart(now = Date.now()): number {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function getNextPeriodStart(periodStart: number): number {
  return periodStart + FEED_PERIOD_MS;
}

export function isInFeedPeriod(completedAt: string, periodStart: number): boolean {
  const t = new Date(completedAt).getTime();
  return t >= periodStart && t < getNextPeriodStart(periodStart);
}

export function getTimeUntilRefresh(periodStart: number, now = Date.now()): number {
  return Math.max(0, getNextPeriodStart(periodStart) - now);
}

export function formatCountdown(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

export interface DailyWinnerResult {
  userId: string;
  username: string;
  totalVotes: number;
}

export function calculateDailyWinner(
  feed: { userId: string; username: string; voteCount: number; completedAt: string; isGuest?: boolean }[],
  periodStart: number
): DailyWinnerResult | null {
  const votesByUser = new Map<string, { username: string; total: number }>();

  feed.forEach((item) => {
    if (item.userId === 'guest') return;
    if (!isInFeedPeriod(item.completedAt, periodStart)) return;

    const existing = votesByUser.get(item.userId);
    if (existing) {
      existing.total += item.voteCount;
    } else {
      votesByUser.set(item.userId, { username: item.username, total: item.voteCount });
    }
  });

  let winner: DailyWinnerResult | null = null;
  votesByUser.forEach(({ username, total }, userId) => {
    if (!winner || total > winner.totalVotes) {
      winner = { userId, username, totalVotes: total };
    }
  });

  return winner;
}

export function seedFeedDates<T extends { completedAt: string }>(items: T[]): T[] {
  const periodStart = getPeriodStart();
  const span = FEED_PERIOD_MS * 0.85;

  return items.map((item, i) => ({
    ...item,
    completedAt: new Date(
      periodStart + (i / Math.max(items.length - 1, 1)) * span
    ).toISOString(),
  }));
}
