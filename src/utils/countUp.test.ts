import test from 'node:test';
import assert from 'node:assert/strict';
import {
  easeOutQuart,
  formatCountUpFrame,
  interpolateCountUp,
  parseCountUpTarget,
} from './countUp';

test('parseCountUpTarget extracts prefixes, suffixes, decimals, and grouping accurately', () => {
  assert.deepEqual(parseCountUpTarget('43+'), {
    prefix: '',
    target: 43,
    suffix: '+',
    decimals: 0,
    useGrouping: false,
  });

  assert.deepEqual(parseCountUpTarget('★ 4.2'), {
    prefix: '★ ',
    target: 4.2,
    suffix: '',
    decimals: 1,
    useGrouping: false,
  });

  assert.deepEqual(parseCountUpTarget('1,250+'), {
    prefix: '',
    target: 1250,
    suffix: '+',
    decimals: 0,
    useGrouping: true,
  });

  assert.deepEqual(parseCountUpTarget(14), {
    prefix: '',
    target: 14,
    suffix: '',
    decimals: 0,
    useGrouping: false,
  });

  assert.equal(parseCountUpTarget('N/A'), null);
});

test('interpolateCountUp eases smoothly from start to exact target display string', () => {
  const parsed = parseCountUpTarget('43+');
  assert.ok(parsed);

  assert.equal(interpolateCountUp(0, parsed, 0, '43+'), '0+');
  const mid = interpolateCountUp(0, parsed, 0.5, '43+');
  const midNum = Number.parseInt(mid, 10);
  // Quartic ease-out at 0.5 is 1 - 0.5^4 = 0.9375 -> ~40+
  assert.ok(midNum > 30 && midNum < 43, `Expected ease-out midpoint near 40, got ${mid}`);
  assert.equal(interpolateCountUp(0, parsed, 1, '43+'), '43+');

  const decimalParsed = parseCountUpTarget('★ 4.2');
  assert.ok(decimalParsed);
  assert.equal(interpolateCountUp(0, decimalParsed, 0, '★ 4.2'), '★ 0.0');
  assert.equal(interpolateCountUp(0, decimalParsed, 1, '★ 4.2'), '★ 4.2');

  const groupedParsed = parseCountUpTarget('1,200+');
  assert.ok(groupedParsed);
  assert.equal(formatCountUpFrame(groupedParsed, 1050), '1,050+');

  assert.equal(easeOutQuart(0), 0);
  assert.equal(easeOutQuart(1), 1);
});
