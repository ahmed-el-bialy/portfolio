import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeGutterZones,
  createSideGutterParticles,
  stepSideGutterParticle,
} from './heroParticles';

test('createSideGutterParticles distributes airy section-paced icons across documentHeight with low density', () => {
  const desktopBounds = {
    viewportWidth: 1440,
    viewportHeight: 900,
    documentHeight: 6200,
    contentLeft: 96,
    contentRight: 1344,
  };
  const zones = computeGutterZones(desktopBounds);
  const all = createSideGutterParticles(desktopBounds);
  const leftSide = all.filter((p) => p.side === 'left');
  const rightSide = all.filter((p) => p.side === 'right');
  const centerDepth = all.filter((p) => p.side === 'center-bg');

  // Airy pacing: spans multiple sections across ~6200px, leaving only ~3-5 visible per viewport on each side
  assert.ok(leftSide.length >= 16 && leftSide.length <= 28);
  assert.ok(rightSide.length >= 16 && rightSide.length <= 28);
  assert.ok(centerDepth.length >= 8);

  const visibleAtTop = leftSide.filter((p) =>
    stepSideGutterParticle(p, desktopBounds, zones, 0, null, null)
  );
  assert.ok(
    visibleAtTop.length >= 2 && visibleAtTop.length <= 5,
    `Expected airy 2-5 icons visible in hero left gutter, got ${visibleAtTop.length}`
  );

  const kinds = new Set(all.map((p) => p.kind));
  assert.equal(kinds.has('phone'), true);
  assert.equal(kinds.has('flutter'), true);
  assert.equal(kinds.has('dart'), true);
  assert.equal(kinds.has('brand-leaf'), true);
  assert.equal(kinds.has('code-tag'), true);
});

test('stepSideGutterParticle moves icons naturally with scroll parallax and keeps side anchors strictly outside cards', () => {
  const bounds = {
    viewportWidth: 1440,
    viewportHeight: 900,
    documentHeight: 6000,
    contentLeft: 96,
    contentRight: 1344,
  };
  const zones = computeGutterZones(bounds);
  const particles = createSideGutterParticles(bounds);

  const target = particles.find((p) => p.side === 'left' && p.anchorY > 1200 && p.anchorY < 2600);
  assert.ok(target);

  // Offscreen at scrollY = 0
  assert.equal(stepSideGutterParticle(target, bounds, zones, 0, null, null), false);

  // Enters viewport cleanly when scrolled into its section
  const scrollTarget = target.anchorY / target.parallaxFactor - 420;
  const isVisibleAtSection = stepSideGutterParticle(
    target,
    bounds,
    zones,
    scrollTarget,
    target.anchorX - 18,
    420
  );
  assert.equal(isVisibleAtSection, true);
  assert.ok(target.x + target.size * 0.58 <= 84.01, 'Left icon must stay strictly outside card rail');
  assert.ok(target.x - target.size * 0.58 >= 7.99, 'Left icon must stay inside viewport left edge');
});
