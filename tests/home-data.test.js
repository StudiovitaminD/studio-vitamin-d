import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { testimonials, clientLogos } from '../src/pages/home/data/clients.js'
import { awards } from '../src/pages/home/data/awards.js'
import { caseStudies } from '../src/pages/home/data/caseStudies.js'
import { services } from '../src/pages/home/data/services.js'
import { studioGalleries } from '../src/pages/home/data/studio.js'

const unique = values => new Set(values).size === values.length

function assertImage({ src, srcSet }) {
  assert.ok(src.startsWith('/assets/'), src)
  assert.ok(existsSync(resolve('public', src.slice(1))), src)
  if (srcSet) {
    for (const candidate of srcSet.split(',')) {
      const [url] = candidate.trim().split(/\s+/)
      assert.ok(existsSync(resolve('public', url.slice(1))), url)
    }
  }
}

test('testimonials and client logos have unique source entries', () => {
  assert.equal(testimonials.length, 7)
  assert.ok(unique(testimonials.map(item => item.href)))
  for (const item of testimonials) {
    assert.ok(item.quote && item.name && item.role)
    assertImage(item.image)
  }
  assert.equal(clientLogos.length, 16)
  assert.ok(unique(clientLogos.map(item => item.src)))
  clientLogos.forEach(assertImage)
})

test('every award is labelled and its local image exists', () => {
  assert.equal(awards.length, 6)
  assert.ok(unique(awards.map(item => item.label)))
  awards.forEach(assertImage)
})

test('case study paths and responsive media are complete', () => {
  assert.equal(caseStudies.length, 4)
  assert.ok(unique(caseStudies.map(item => item.href)))
  for (const item of caseStudies) {
    assert.ok(item.href.startsWith('/case-study/'))
    for (const layout of [item.desktop, item.compact]) {
      assert.ok(layout.title && layout.container)
      assert.equal(layout.tags.length, 2)
      assertImage(layout.image)
    }
  }
})

test('desktop service content and links match the four scroll stages', () => {
  assert.equal(services.length, 4)
  assert.ok(unique(services.map(item => item.href)))
  for (const item of services) {
    assert.ok(item.title && item.color && item.links.length >= 4)
    assert.ok(item.links.every(link => link.label && link.href.startsWith(item.href)))
    assertImage(item.image)
  }
})

test('gallery data contains six non-repeating photo sequences', () => {
  assert.equal(Object.keys(studioGalleries).length, 6)
  for (const photos of Object.values(studioGalleries)) {
    assert.ok(photos.length > 1)
    assert.ok(unique(photos.map(photo => photo.src)))
    photos.forEach(assertImage)
  }
})
