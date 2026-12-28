// Run: npm run check:offline
import assert from 'node:assert';
import { syncQueue } from '../src/lib/offlineSync.ts';

const left = await syncQueue([1, 2, 3], async n => { if (n === 2) throw new Error('offline'); });
assert.deepEqual(left, [2]);
console.log('offlineSync ok');
