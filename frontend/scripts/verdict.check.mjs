// Run: npm run check:verdict
import assert from 'node:assert';
import { canVerify } from '../src/lib/verdict.ts';

assert.equal(canVerify([3, 3, 3, 3]), true);
assert.equal(canVerify([1, 1, 1, 1]), false);
assert.equal(canVerify([5, 5, 5, 0]), false);
console.log('verdict ok');
