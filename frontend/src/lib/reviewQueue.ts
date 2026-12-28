const RANK: Record<string, number> = { critical: 4, severe: 3, serious: 2, moderate: 1 };

interface Queued { verificationStatus: string; severity?: string; createdAt: Date | string }

/** Pending reports, most severe first; among equals the longest waiting first */
export const reviewQueue = <T extends Queued>(reports: T[]): T[] =>
  reports
    .filter(r => r.verificationStatus === 'pending')
    .sort((a, b) => (RANK[b.severity ?? ''] ?? 0) - (RANK[a.severity ?? ''] ?? 0) || +new Date(a.createdAt) - +new Date(b.createdAt));
