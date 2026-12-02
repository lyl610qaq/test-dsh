import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { increment } from '../src/counter.js'

test('increment advances a value by one', () => {
  assert.equal(increment(1), 2)
  assert.equal(increment(-1), 0)
})

test('increment supports an explicit default step', () => {
  assert.equal(increment(1, 1), 2)
  assert.equal(increment(-1, 1), 0)
})

test('increment applies a positive custom step', () => {
  assert.equal(increment(1, 3), 4)
  assert.equal(increment(10, 5), 15)
})

test('increment applies a zero step unchanged', () => {
  assert.equal(increment(5, 0), 5)
  assert.equal(increment(-3, 0), -3)
})

test('increment applies a negative custom step', () => {
  assert.equal(increment(5, -2), 3)
  assert.equal(increment(-1, -1), -2)
})
