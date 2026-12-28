// Run: npm run check:auth
import assert from 'node:assert';
import { validateAuth } from '../src/lib/authValidation.ts';

const ok = { email: 'a@b.in', password: 'secret1', confirmPassword: 'secret1', name: 'A', phone: '98765 43210' };
assert.deepEqual(validateAuth(ok, true), {});
assert.deepEqual(Object.keys(validateAuth({ ...ok, email: 'a@b', phone: '12' }, true)), ['email', 'phone']);
assert.deepEqual(Object.keys(validateAuth({ ...ok, password: '123', name: ' ' }, false)), []);
console.log('authValidation ok');
