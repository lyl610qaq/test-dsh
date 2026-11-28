import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { increment } from '../src/counter.js'

test('increment advances a value by one', () => {
  assert.equal(increment(1), 2)
  assert.equal(increment(-1), 0)
})
