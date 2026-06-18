export interface ModerationResult {
  approved: boolean;
  reason?: string;
  flags?: string[];
  mode: 'ai' | 'demo';
}

export interface ModerationContext {
  questTitle: string;
  questCategory: string;
  questDescription: string;
}
