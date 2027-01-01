import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createHeroMobileParticles,
  stepHeroMobileParticle,
} from './heroParticles';

test('createHeroMobileParticles produces bounded mobile-themed particles for desktop and compact viewports', () => {
  const desktop = createHeroMobileParticles(1440, 760, false);
  const mobile = createHeroMobileParticles(390, 640, true);

  assert.equal(desktop.length, 34);
  assert.equal(mobile.length, 18);

  const kinds = new Set(desktop.map((p) => p.kind));
  assert.equal(kinds.has('device'), true);
  assert.equal(kinds.has('diamond'), true);
  assert.equal(kinds.has('bracket'), true);
  assert.equal(kinds.has('node'), true);

  for (const p of desktop) {
    assert.ok(p.x >= 0 && p.x <= 1440);
    assert.ok(p.y >= 0 && p.y <= 760);
    assert.ok(p.opacity > 0.2 && p.opacity < 0.45);
  }
});

test('stepHeroMobileParticle applies gentle pointer repulsion and wraps cleanly across edges', () => {
  const [p] = createHeroMobileParticles(800, 600, true);
  p.x = 420;
  p.y = 300;
  p.vx = 0;
  p.vy = 0;

  stepHeroMobileParticle(p, 800, 600, 390, 300);
  assert.ok(p.vx > 0, 'Expected particle right of cursor to gently drift rightward');

  p.x = 830;
  stepHeroMobileParticle(p, 800, 600, null, null);
  assert.ok(p.x < 0, 'Expected particle past right padding to wrap to left edge');
});
