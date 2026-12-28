import test from 'node:test'
import assert from 'node:assert/strict'
import { getPageSEO, getNotFoundSEO, staticRoutes } from '../src/data/seo.mjs'

test('unknown path metadata is noindexed without homepage canonical or schema', () => {
  for (const path of ['/404', '/404.html', '/case-study/404', '/work/404', '/missing-page', '/services/missing']) {
    assert.deepEqual(getPageSEO(path), getNotFoundSEO())
    assert.equal(getPageSEO(path).url, undefined)
  }
  assert.ok(!staticRoutes.includes('/404'))
})

test('known and dynamic CMS route metadata stays intact', () => {
  assert.equal(getPageSEO('/').url, 'https://www.vitamin-d.in/')
  assert.equal(getPageSEO('/services').noindex, false)
  assert.equal(getPageSEO('/work/example').url, 'https://www.vitamin-d.in/case-study/example')
  assert.equal(getPageSEO('/work/example').awaitingEntry, true)
  assert.equal(getPageSEO('/cms').noindex, true)
})
