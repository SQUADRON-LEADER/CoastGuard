// Run: npm run check:media
import assert from 'node:assert';
import { mediaKind } from '../src/lib/mediaKind.ts';

assert.equal(mediaKind('https://x/uploads/a.MP4'), 'video');
assert.equal(mediaKind('data:image/jpeg;base64,xx', 'video'), 'image');
assert.equal(mediaKind('https://x/a.pdf?v=1'), 'document');
assert.equal(mediaKind('', 'video'), 'video');
assert.equal(mediaKind('https://x/photo', 'report'), 'image');
console.log('mediaKind ok');
