import { FeedCompletion } from '../types';

export type SubmissionTimeFilter = 'all' | 'week' | 'day';

const MS_DAY = 24 * 60 * 60 * 1000;
const MS_WEEK = 7 * MS_DAY;

export function filterSubmissionsByTime(
  items: FeedCompletion[],
  filter: SubmissionTimeFilter
): FeedCompletion[] {
  if (filter === 'all') return items;

  const now = Date.now();
  const cutoff = filter === 'day' ? now - MS_DAY : now - MS_WEEK;

  return items.filter((item) => new Date(item.completedAt).getTime() >= cutoff);
}

export const SUBMISSION_TIME_LABELS: Record<SubmissionTimeFilter, string> = {
  all: 'All time',
  week: 'Last week',
  day: 'Last 24 hours',
};
