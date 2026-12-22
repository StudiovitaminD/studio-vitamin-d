import test from 'node:test'
import assert from 'node:assert/strict'
import { getScrollStage } from '../src/pages/home/animations/utils.js'

for (const count of [3, 4]) {
  test(`${count}-card scroll scenes allocate equal intervals in both directions`, () => {
    const samples = Array.from({ length: count }, (_, index) => [
      (index + 0.01) / count,
      (index + 0.5) / count,
      (index + 0.99) / count,
    ].map(progress => [progress, index])).flat()
    for (const [progress, expected] of [...samples, ...samples.reverse()]) {
      assert.equal(getScrollStage(progress, count), expected)
    }
    assert.equal(getScrollStage(-0.1, count), 0)
    assert.equal(getScrollStage(1, count), count - 1)
  })
}
