import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceReturnReveal } from './themeReveal.mjs';

test('reveals only after reaching bottom and returning to top', () => {
  let phase = 'seeking';
  for (const y of [0, 200, 850, 1000, 800, 25]) {
    phase = advanceReturnReveal(phase, y, 1000);
    assert.notEqual(phase, 'done');
  }
  assert.equal(phase, 'at-bottom');
  assert.equal(advanceReturnReveal(phase, 0, 1000), 'done');
  assert.equal(advanceReturnReveal('done', 1000, 1000), 'done');
});

test('does not trigger on short pages or a normal scroll back to top', () => {
  assert.equal(advanceReturnReveal('seeking', 0, 1000), 'seeking');
  assert.equal(advanceReturnReveal('seeking', 50, 50), 'seeking');
  assert.equal(advanceReturnReveal('seeking', 500, 1000), 'seeking');
});

test('accepts a bottom position within the viewport tolerance', () => {
  assert.equal(advanceReturnReveal('seeking', 905, 1000), 'at-bottom');
});
