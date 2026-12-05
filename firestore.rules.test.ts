import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
const rulesContent = fs.readFileSync(rulesPath, 'utf-8');

test('Firestore rules include global default-deny and strict validation helpers', () => {
  assert.match(rulesContent, /rules_version = '2';/);
  assert.match(rulesContent, /match \/\{document=\*\*\} \{\s*allow read, write: if false;\s*\}/);
  assert.match(rulesContent, /function isValidId\(id\)/);
  assert.match(rulesContent, /function isValidGuestbookEntry\(data\)/);
  assert.match(rulesContent, /function isValidRsvp\(data\)/);
  assert.match(rulesContent, /request\.auth\.token\.email_verified == true/);
  assert.match(rulesContent, /data\.createdAt == request\.time/);
  assert.match(rulesContent, /allow get, list: if isAdmin\(\);/);
});
