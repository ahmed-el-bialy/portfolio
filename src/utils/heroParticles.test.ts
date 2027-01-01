import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_TECH_STACK_AMBIENT_KINDS,
  computeGutterZones,
  createSideGutterParticles,
  stepSideGutterParticle,
} from './heroParticles';

test('createSideGutterParticles never overlaps central content, scales density to laptop space, and includes all Tech Stack icons', () => {
  const laptopBounds = {
    viewportWidth: 1440,
    viewportHeight: 900,
    documentHeight: 6200,
    contentLeft: 88,
    contentRight: 1352,
  };
  const compactBounds = {
    viewportWidth: 1280,
    viewportHeight: 800,
    documentHeight: 6200,
    contentLeft: 48,
    contentRight: 1232,
  };
  const mobileBounds = {
    viewportWidth: 390,
    viewportHeight: 844,
    documentHeight: 6200,
    contentLeft: 14,
    contentRight: 376,
  };

  // Mobile: zero side gutters -> zero icons spawned
  assert.equal(createSideGutterParticles(mobileBounds).length, 0);

  const laptopAll = createSideGutterParticles(laptopBounds);
  const compactAll = createSideGutterParticles(compactBounds);

  // Strictly left & right side gutters only (no central-content icons)
  assert.ok(laptopAll.length > 0);
  assert.equal(
    laptopAll.every((p) => p.side === 'left' || p.side === 'right'),
    true
  );

  // Wider gutter (1440px vs 1280px) spawns proportionally more icons
  assert.ok(
    laptopAll.length > compactAll.length,
    `Expected wider 1440px gutter (${laptopAll.length}) to hold more icons than 1280px (${compactAll.length})`
  );

  const zones = computeGutterZones(laptopBounds);
  const leftSide = laptopAll.filter((p) => p.side === 'left');
  const visibleAtHero = leftSide.filter((p) =>
    stepSideGutterParticle(p, laptopBounds, zones, 0, null, null)
  );
  assert.ok(
    visibleAtHero.length >= 4 && visibleAtHero.length <= 9,
    `Expected lively 4-9 icons visible in 1440px hero left gutter, got ${visibleAtHero.length}`
  );

  const kinds = new Set(laptopAll.map((p) => p.kind));
  assert.equal(kinds.has('brand-leaf'), true);
  assert.equal(kinds.has('phone'), true);
  for (const techKind of ALL_TECH_STACK_AMBIENT_KINDS) {
    assert.equal(
      kinds.has(techKind),
      true,
      `Expected Tech Stack icon "${techKind}" to appear in ambient side gutters`
    );
  }
});

test('stepSideGutterParticle produces buoyant floating excursions while strictly staying outside central cards', () => {
  const bounds = {
    viewportWidth: 1440,
    viewportHeight: 900,
    documentHeight: 6000,
    contentLeft: 88,
    contentRight: 1352,
  };
  const zones = computeGutterZones(bounds);
  const particles = createSideGutterParticles(bounds);

  const leftIcon = particles.find(
    (p) => p.side === 'left' && p.anchorY > 220 && p.anchorY < 680
  );
  const rightIcon = particles.find(
    (p) => p.side === 'right' && p.anchorY > 220 && p.anchorY < 680
  );
  assert.ok(leftIcon && rightIcon);

  let minY = Infinity;
  let maxY = -Infinity;
  let minX = Infinity;
  let maxX = -Infinity;

  for (let frame = 0; frame < 160; frame++) {
    stepSideGutterParticle(leftIcon, bounds, zones, 0, null, null);
    stepSideGutterParticle(rightIcon, bounds, zones, 0, null, null);

    minY = Math.min(minY, leftIcon.y);
    maxY = Math.max(maxY, leftIcon.y);
    minX = Math.min(minX, leftIcon.x);
    maxX = Math.max(maxX, leftIcon.x);

    const leftHalf = leftIcon.size * 0.64;
    const rightHalf = rightIcon.size * 0.64;
    assert.ok(
      leftIcon.x + leftHalf <= bounds.contentLeft - 9.9,
      `Left icon (${leftIcon.x} + ${leftHalf}) overlapped central card rail (${bounds.contentLeft})`
    );
    assert.ok(
      rightIcon.x - rightHalf >= bounds.contentRight + 9.9,
      `Right icon (${rightIcon.x} - ${rightHalf}) overlapped central card rail (${bounds.contentRight})`
    );
  }

  // Also test strong cursor push near card boundary
  for (let frame = 0; frame < 30; frame++) {
    stepSideGutterParticle(leftIcon, bounds, zones, 0, bounds.contentLeft - 38, leftIcon.y);
    stepSideGutterParticle(rightIcon, bounds, zones, 0, bounds.contentRight + 38, rightIcon.y);
    assert.ok(leftIcon.x + leftIcon.size * 0.64 <= bounds.contentLeft - 9.9);
    assert.ok(rightIcon.x - rightIcon.size * 0.64 >= bounds.contentRight + 9.9);
  }

  assert.ok(
    maxY - minY >= 24,
    `Expected rich vertical float motion (>= 24px range), got ${(maxY - minY).toFixed(1)}px`
  );
  assert.ok(
    maxX - minX >= 12,
    `Expected noticeable horizontal float motion (>= 12px range), got ${(maxX - minX).toFixed(1)}px`
  );
});
