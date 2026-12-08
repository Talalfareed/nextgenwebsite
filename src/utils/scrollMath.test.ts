import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp, computePointerTilt, computeScrollOrbit } from './scrollMath';

test('clamp constrains values to [min, max] and handles NaN safely', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(22, 0, 10), 10);
  assert.equal(clamp(Number.NaN, 1, 5), 1);
});

test('computePointerTilt maps center to zero and corners to bounded opposite rotations', () => {
  const rect = { left: 100, top: 200, width: 400, height: 200 };

  const center = computePointerTilt(300, 300, rect, 6);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0 });

  const topRight = computePointerTilt(500, 200, rect, 6);
  assert.deepEqual(topRight, { rotateX: 6, rotateY: 6 });

  const bottomLeft = computePointerTilt(100, 400, rect, 6);
  assert.deepEqual(bottomLeft, { rotateX: -6, rotateY: -6 });
});

test('computePointerTilt returns zero tilt for degenerate zero-size rects', () => {
  assert.deepEqual(computePointerTilt(50, 50, { left: 0, top: 0, width: 0, height: 100 }, 8), {
    rotateX: 0,
    rotateY: 0,
  });
});

test('computeScrollOrbit computes continuous bounded angles across scroll positions', () => {
  const initial = computeScrollOrbit(0, 900);
  assert.equal(initial.spinY, 0);
  assert.equal(initial.tiltX, 0);
  assert.equal(initial.arcRotation, 0);
  assert.equal(initial.outerRingRotation, 0);
  assert.equal(initial.ringSpread, 1);

  const mid = computeScrollOrbit(630, 900);
  assert.ok(mid.spinY > 0);
  assert.ok(mid.tiltX > 0);
  assert.ok(mid.arcRotation < 0);
  assert.ok(mid.outerRingRotation > 0);
  assert.ok(mid.ringSpread > 1);

  const far = computeScrollOrbit(10000, 900);
  assert.ok(far.spinY <= 2.5 * Math.PI);
  assert.ok(far.arcRotation >= -2.5 * 0.72);
});
