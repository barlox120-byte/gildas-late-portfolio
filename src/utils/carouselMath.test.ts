import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatSlideCounter,
  getRelativeOffset,
  wrapIndex,
} from './carouselMath';

test('wrapIndex wraps positive and negative indices cleanly', () => {
  assert.equal(wrapIndex(0, 4), 0);
  assert.equal(wrapIndex(4, 4), 0);
  assert.equal(wrapIndex(5, 4), 1);
  assert.equal(wrapIndex(-1, 4), 3);
  assert.equal(wrapIndex(-5, 4), 3);
  assert.equal(wrapIndex(2, 0), 0);
});

test('getRelativeOffset chooses shortest circular path for 4 slides', () => {
  assert.equal(getRelativeOffset(0, 0, 4), 0);
  assert.equal(getRelativeOffset(1, 0, 4), 1);
  assert.equal(getRelativeOffset(2, 0, 4), 2);
  assert.equal(getRelativeOffset(3, 0, 4), -1);

  assert.equal(getRelativeOffset(0, 3, 4), 1);
  assert.equal(getRelativeOffset(2, 3, 4), -1);
  assert.equal(getRelativeOffset(1, 3, 4), 2);

  assert.equal(getRelativeOffset(3, 1, 4), 2);
  assert.equal(getRelativeOffset(0, 1, 4), -1);
  assert.equal(getRelativeOffset(2, 1, 4), 1);
});

test('formatSlideCounter formats 1-indexed padded counter', () => {
  assert.equal(formatSlideCounter(0, 4), '01 / 04');
  assert.equal(formatSlideCounter(3, 4), '04 / 04');
  assert.equal(formatSlideCounter(-1, 4), '04 / 04');
  assert.equal(formatSlideCounter(4, 4), '01 / 04');
  assert.equal(formatSlideCounter(0, 0), '00 / 00');
});
