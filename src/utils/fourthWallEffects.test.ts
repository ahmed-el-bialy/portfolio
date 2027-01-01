import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GLASS_SHARDS,
  GLASS_SPLINTERS,
  GLASS_CRACK_SEGMENTS,
  AUTO_REVERT_PORTRAIT_MS,
  HERO_INTRO_PHOTO_HOLD_MS,
  PORTRAIT_CELEBRATION_TAPS,
  resolvePortraitSnapToggle,
  getPortraitShatterStage,
} from './fourthWallEffects';

test('GLASS_SHARDS builds 32 smaller downward-falling polygonal glass pieces, crack-first delay, and 26 splinters', () => {
  assert.equal(GLASS_SHARDS.length, 32);
  assert.equal(GLASS_SPLINTERS.length, 26);
  assert.ok(GLASS_CRACK_SEGMENTS.length >= 40);
  assert.equal(AUTO_REVERT_PORTRAIT_MS, 7000);
  assert.equal(HERO_INTRO_PHOTO_HOLD_MS, 2300);
  assert.equal(PORTRAIT_CELEBRATION_TAPS, 3);

  for (const shard of GLASS_SHARDS) {
    assert.ok(shard.polygon.startsWith('polygon('));
    assert.ok(shard.cxPct >= 0 && shard.cxPct <= 100);
    assert.ok(shard.cyPct >= 0 && shard.cyPct <= 100);
    assert.ok(
      shard.delay >= 0.14,
      `Expected shard ${shard.id} to hold during initial crack flash (delay=${shard.delay})`
    );
    assert.ok(
      shard.dy >= 80,
      `Expected shard ${shard.id} to fall strongly downward (dy=${shard.dy})`
    );
    assert.ok(shard.duration >= 0.6);
  }

  for (const splinter of GLASS_SPLINTERS) {
    assert.ok(splinter.dy > 0, `Expected splinter ${splinter.id} to fall downward`);
    assert.ok(splinter.size > 0);
  }
});

test('Hero portrait shatters on every tap without ever opening welcome message', () => {
  for (let tap = 1; tap <= 6; tap++) {
    const isRevealed = tap % 2 === 0;
    const res = resolvePortraitSnapToggle(isRevealed, false, tap);
    assert.deepEqual(res, {
      nextRevealed: !isRevealed,
      shouldDissolve: true,
      triggerCinema: false,
    });
  }
});

test('Who I Am portrait triggers welcome celebration curtain exclusively every 3rd shatter tap', () => {
  assert.deepEqual(resolvePortraitSnapToggle(false, true, 1), {
    nextRevealed: true,
    shouldDissolve: true,
    triggerCinema: false,
  });

  assert.deepEqual(resolvePortraitSnapToggle(true, true, 2), {
    nextRevealed: false,
    shouldDissolve: true,
    triggerCinema: false,
  });

  assert.deepEqual(resolvePortraitSnapToggle(false, true, 3), {
    nextRevealed: true,
    shouldDissolve: true,
    triggerCinema: true,
  });

  assert.deepEqual(resolvePortraitSnapToggle(true, true, 4), {
    nextRevealed: false,
    shouldDissolve: true,
    triggerCinema: false,
  });

  assert.deepEqual(resolvePortraitSnapToggle(false, true, 6), {
    nextRevealed: true,
    shouldDissolve: true,
    triggerCinema: true,
  });
});

test('getPortraitShatterStage highlights pre-breakthrough shimmer exclusively before the 3rd shatter', () => {
  assert.deepEqual(getPortraitShatterStage(0), {
    stage: 0,
    tapsRemaining: 3,
    isPreBreakthroughShimmer: false,
  });
  assert.deepEqual(getPortraitShatterStage(1), {
    stage: 1,
    tapsRemaining: 2,
    isPreBreakthroughShimmer: false,
  });
  assert.deepEqual(getPortraitShatterStage(2), {
    stage: 2,
    tapsRemaining: 1,
    isPreBreakthroughShimmer: true,
  });
  assert.deepEqual(getPortraitShatterStage(3), {
    stage: 0,
    tapsRemaining: 3,
    isPreBreakthroughShimmer: false,
  });
  assert.deepEqual(getPortraitShatterStage(5), {
    stage: 2,
    tapsRemaining: 1,
    isPreBreakthroughShimmer: true,
  });
});
