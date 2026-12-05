import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeQuizRecommendation,
  getNextThemeMode,
  isQuizComplete,
  isValidThemeMode,
  resolveIsDark,
  validateContactForm,
} from './portfolioLogic';

test('getNextThemeMode cycles light -> dark -> system -> light', () => {
  assert.equal(getNextThemeMode('light'), 'dark');
  assert.equal(getNextThemeMode('dark'), 'system');
  assert.equal(getNextThemeMode('system'), 'light');
});

test('resolveIsDark handles light, dark, and system preferences', () => {
  assert.equal(resolveIsDark('light', true), false);
  assert.equal(resolveIsDark('dark', false), true);
  assert.equal(resolveIsDark('system', true), true);
  assert.equal(resolveIsDark('system', false), false);
});

test('isValidThemeMode validates known theme modes', () => {
  assert.equal(isValidThemeMode('light'), true);
  assert.equal(isValidThemeMode('dark'), true);
  assert.equal(isValidThemeMode('system'), true);
  assert.equal(isValidThemeMode('midnight'), false);
  assert.equal(isValidThemeMode(null), false);
});

test('computeQuizRecommendation returns null when incomplete', () => {
  assert.equal(isQuizComplete({ q1: 'web', q2: '', q3: 'web' }), false);
  assert.equal(computeQuizRecommendation({ q1: 'web', q2: '', q3: 'web' }), null);
});

test('computeQuizRecommendation recommends Website Help when web leads', () => {
  const result = computeQuizRecommendation({ q1: 'web', q2: 'web', q3: 'both' });
  assert.ok(result);
  assert.equal(result.category, 'web');
  assert.equal(result.title, 'Suggested Fit: Website Help');
});

test('computeQuizRecommendation recommends IT Support when it leads', () => {
  const result = computeQuizRecommendation({ q1: 'it', q2: 'it', q3: 'web' });
  assert.ok(result);
  assert.equal(result.category, 'it');
  assert.equal(result.title, 'Suggested Fit: IT Support');
});

test('computeQuizRecommendation recommends Both on ties or mixed answers', () => {
  const tie = computeQuizRecommendation({ q1: 'web', q2: 'it', q3: 'both' });
  assert.ok(tie);
  assert.equal(tie.category, 'both');
  assert.equal(tie.title, 'Suggested Fit: Both Website Help & IT Support');

  const bothMajority = computeQuizRecommendation({ q1: 'both', q2: 'both', q3: 'web' });
  assert.ok(bothMajority);
  assert.equal(bothMajority.category, 'both');
});

test('validateContactForm rejects empty/invalid inputs and accepts valid submissions', () => {
  const invalid = validateContactForm({ name: ' ', email: 'not-an-email', message: 'hi' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Alex Rivera',
    email: 'alex@smallbiz.com',
    message: 'Looking for help updating our service website and office Wi-Fi.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
