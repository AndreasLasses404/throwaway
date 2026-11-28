import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mean, median, mode, variance, stddev } from '../src/stats.js';

test('mean returns the arithmetic mean', () => {
  assert.equal(mean([1, 2, 3, 4]), 2.5);
});

test('mean throws TypeError on empty array', () => {
  assert.throws(() => mean([]), TypeError);
});

test('median of odd-length array', () => {
  assert.equal(median([3, 1, 2]), 2);
});

test('median of even-length array', () => {
  assert.equal(median([4, 1, 3, 2]), 2.5);
});

test('median sorts numerically, not as strings', () => {
  assert.equal(median([10, 9, 1]), 9);
});

test('median does not mutate its input', () => {
  const arr = [3, 1, 2];
  median(arr);
  assert.deepEqual(arr, [3, 1, 2]);
});

test('median throws TypeError on empty array', () => {
  assert.throws(() => median([]), TypeError);
});

test('mode returns the most frequent value', () => {
  assert.equal(mode([1, 2, 2, 3]), 2);
});

test('mode returns the smallest value on ties', () => {
  assert.equal(mode([3, 1, 3, 1, 2]), 1);
  assert.equal(mode([5, 4]), 4);
});

test('mode throws TypeError on empty array', () => {
  assert.throws(() => mode([]), TypeError);
});

test('variance returns the population variance', () => {
  assert.equal(variance([2, 4, 4, 4, 5, 5, 7, 9]), 4);
});

test('variance throws TypeError on empty array', () => {
  assert.throws(() => variance([]), TypeError);
});

test('stddev returns the population standard deviation', () => {
  assert.equal(stddev([2, 4, 4, 4, 5, 5, 7, 9]), 2);
});

test('stddev throws TypeError on empty array', () => {
  assert.throws(() => stddev([]), TypeError);
});
