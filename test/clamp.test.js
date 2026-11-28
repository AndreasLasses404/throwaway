import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp } from '../src/clamp.js';

test('clamp returns lo when x is below range', () => {
  assert.equal(clamp(-1, 0, 10), 0);
});

test('clamp returns x when x is in range', () => {
  assert.equal(clamp(5, 0, 10), 5);
});

test('clamp returns hi when x is above range', () => {
  assert.equal(clamp(11, 0, 10), 10);
});
