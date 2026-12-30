import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp, computePointerTilt, computeScrollParallax, lerp } from './motion3d';

test('clamp restricts numbers within bounds and guards NaN', () => {
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
  assert.equal(clamp(4, 0, 10), 4);
  assert.equal(clamp(Number.NaN, 2, 10), 2);
});

test('lerp interpolates linearly and clamps amount', () => {
  assert.equal(lerp(0, 100, 0.5), 50);
  assert.equal(lerp(10, 20, -1), 10);
  assert.equal(lerp(10, 20, 2), 20);
});

test('computePointerTilt centers at zero and respects maxDeg boundaries', () => {
  const rect = { left: 100, top: 200, width: 400, height: 300 };

  const center = computePointerTilt(300, 350, rect, 9);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.glareX, 50);
  assert.equal(center.glareY, 50);

  const topRight = computePointerTilt(500, 200, rect, 9);
  assert.equal(topRight.rotateX, 9);
  assert.equal(topRight.rotateY, 9);
  assert.equal(topRight.glareX, 100);
  assert.equal(topRight.glareY, 0);

  const outsideBottomLeft = computePointerTilt(0, 999, rect, 9);
  assert.equal(outsideBottomLeft.rotateX, -9);
  assert.equal(outsideBottomLeft.rotateY, -9);
});

test('computePointerTilt handles zero-sized rect safely', () => {
  const safe = computePointerTilt(50, 50, { left: 0, top: 0, width: 0, height: 0 }, 8);
  assert.equal(safe.rotateX, 0);
  assert.equal(safe.rotateY, 0);
});

test('computeScrollParallax produces balanced multi-plane offsets centered at zero', () => {
  const centered = computeScrollParallax(250, 400, 900);
  assert.equal(centered.progress, 0);
  assert.equal(centered.phoneY, 0);
  assert.equal(centered.photoY, 0);
  assert.equal(centered.chipAY, 0);

  const scrolledPast = computeScrollParallax(-600, 400, 900);
  assert.ok(scrolledPast.progress > 0 && scrolledPast.progress <= 1);
  assert.ok(scrolledPast.phoneY < 0);
  assert.ok(scrolledPast.photoY > 0);
  assert.ok(Math.abs(scrolledPast.chipAY) > Math.abs(scrolledPast.phoneY));
});
