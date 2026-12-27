import test from 'node:test';
import assert from 'node:assert/strict';
import { courseStartNote } from '../src/lib/learningCatalog.ts';

const note = (slug: string, lang: 'en' | 'zh', status = 'complete') => ({ data: { slug, lang, status } });

test('the opening lesson stays first when a later lesson has a translation', () => {
  const missing = note('opening', 'en', 'missing');
  const original = note('opening', 'zh');
  const later = note('next', 'en');
  assert.equal(courseStartNote([missing, later], [original, later]), original);
});
test('a translated opening lesson remains in the requested language', () => {
  const opening = note('opening', 'en');
  assert.equal(courseStartNote([opening], [note('opening', 'zh'), opening]), opening);
});
test('unavailable openings do not create a link to a missing page', () => {
  assert.equal(courseStartNote([note('opening', 'en', 'missing')], [note('next', 'en')]), undefined);
  assert.equal(courseStartNote([], []), undefined);
});
