import { test } from 'node:test';
import assert from 'node:assert/strict';
import { max, min } from '../src/max.js';

test('max returns the largest element', () => {
  assert.equal(max([3, 1, 2]), 3);
});

test('max handles negative numbers', () => {
  assert.equal(max([-5, -2, -9]), -2);
});

test('max of a single element returns it', () => {
  assert.equal(max([7]), 7);
});

test('max throws TypeError on an empty list', () => {
  assert.throws(() => max([]), TypeError);
});

test('max throws TypeError when the argument is not an array', () => {
  assert.throws(() => max(undefined), TypeError);
});

test('min returns the smallest element', () => {
  assert.equal(min([3, 1, 2]), 1);
});

test('min handles negative numbers', () => {
  assert.equal(min([-5, -2, -9]), -9);
});

test('min of a single element returns it', () => {
  assert.equal(min([7]), 7);
});

test('min throws TypeError on an empty list', () => {
  assert.throws(() => min([]), TypeError);
});

test('min throws TypeError when the argument is not an array', () => {
  assert.throws(() => min(undefined), TypeError);
});
