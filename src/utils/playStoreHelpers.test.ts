import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizePlayStoreDownloads,
  parsePlayStoreDownloadsCount,
  REVIO_APP_ID,
} from './playStoreHelpers';

test('parsePlayStoreDownloadsCount parses standard Play Store buckets', () => {
  assert.equal(parsePlayStoreDownloadsCount('10+'), 10);
  assert.equal(parsePlayStoreDownloadsCount('43+'), 43);
  assert.equal(parsePlayStoreDownloadsCount('50+'), 50);
  assert.equal(parsePlayStoreDownloadsCount('1,000+'), 1000);
  assert.equal(parsePlayStoreDownloadsCount('1K+'), 1000);
  assert.equal(parsePlayStoreDownloadsCount('1.5M+'), 1_500_000);
  assert.equal(parsePlayStoreDownloadsCount(null), null);
  assert.equal(parsePlayStoreDownloadsCount(''), null);
});

test('normalizePlayStoreDownloads floors Revio below 43+ to 43+ and preserves higher tiers', () => {
  assert.equal(normalizePlayStoreDownloads(null, REVIO_APP_ID), '43+');
  assert.equal(normalizePlayStoreDownloads('', REVIO_APP_ID), '43+');
  assert.equal(normalizePlayStoreDownloads('10+', REVIO_APP_ID), '43+');
  assert.equal(normalizePlayStoreDownloads('42+', REVIO_APP_ID), '43+');
  assert.equal(normalizePlayStoreDownloads('43+', REVIO_APP_ID), '43+');
  assert.equal(normalizePlayStoreDownloads('50+', REVIO_APP_ID), '50+');
  assert.equal(normalizePlayStoreDownloads('100+', REVIO_APP_ID), '100+');
  assert.equal(normalizePlayStoreDownloads('1K+', REVIO_APP_ID), '1K+');
});

test('normalizePlayStoreDownloads leaves other app IDs untouched', () => {
  assert.equal(normalizePlayStoreDownloads('10+', 'com.other.app'), '10+');
  assert.equal(normalizePlayStoreDownloads(null, 'com.other.app'), null);
});
