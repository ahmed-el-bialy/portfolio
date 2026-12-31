import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GLASS_SHARDS,
  GLASS_SPLINTERS,
  GLASS_CRACK_SEGMENTS,
  AUTO_REVERT_PORTRAIT_MS,
  PORTRAIT_CELEBRATION_TAPS,
  resolvePortraitSnapToggle,
} from './fourthWallEffects';

test('GLASS_SHARDS builds large downward-falling polygonal glass pieces and splinters', () => {
  assert.equal(GLASS_SHARDS.length, 14);
  assert.equal(GLASS_SPLINTERS.length, 14);
  assert.ok(GLASS_CRACK_SEGMENTS.length >= 14);
  assert.equal(AUTO_REVERT_PORTRAIT_MS, 7000);
  assert.equal(PORTRAIT_CELEBRATION_TAPS, 3);

  for (const shard of GLASS_SHARDS) {
    assert.ok(shard.polygon.startsWith('polygon('));
    assert.ok(shard.cxPct >= 0 && shard.cxPct <= 100);
    assert.ok(shard.cyPct >= 0 && shard.cyPct <= 100);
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
