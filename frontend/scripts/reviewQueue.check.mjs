// Run: npm run check:queue
import assert from 'node:assert';
import { reviewQueue } from '../src/lib/reviewQueue.ts';

const r = (id, severity, day, verificationStatus = 'pending') => ({ id, severity, createdAt: `2026-01-0${day}`, verificationStatus });
const out = reviewQueue([r('new-critical', 'critical', 3), r('done', 'critical', 1, 'verified'), r('mild', undefined, 1), r('old-critical', 'critical', 2)]);
assert.deepEqual(out.map(x => x.id), ['old-critical', 'new-critical', 'mild']);
console.log('reviewQueue ok');
