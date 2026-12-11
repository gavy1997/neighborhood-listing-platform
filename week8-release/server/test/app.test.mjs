import assert from 'node:assert/strict'
import { once } from 'node:events'
import test from 'node:test'
import { createApp } from '../dist/server/src/app.js'
import { parseFilters } from '../dist/server/src/filters.js'

test('filter contract rejects invalid ranges, duplicates, and unsupported types', () => {
  assert.deepEqual(parseFilters({ minPrice: '650000', propertyType: 'condo' }), { minPrice: 650000, propertyType: 'condo' })
  assert.equal(parseFilters({ minPrice: '-1' }), 'Invalid minPrice parameter.')
  assert.equal(parseFilters({ minPrice: ['5', '10'] }), 'Invalid minPrice parameter.')
  assert.equal(parseFilters({ propertyType: 'apartment' }), 'Invalid propertyType parameter.')
})

test('read routes apply security and validation, then recover after database error', async t => {
  let databaseUp = true
  const queries = []
  const app = createApp({
    allowedOrigin: 'http://localhost:8080',
    pool: {
      async query(sql, params) {
        if (!databaseUp) throw new Error('Internal connection detail')
        queries.push({ sql, params })
        return { rows: [] }
      },
    },
  })
  const server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => new Promise((resolve, reject) => server.close(err => err ? reject(err) : resolve())))
  const root = `http://127.0.0.1:${server.address().port}`
  const badOrigin = await fetch(`${root}/api/properties`, { headers: { Origin: 'https://other.invalid' } })
  assert.equal(badOrigin.status, 403)
  assert.equal(badOrigin.headers.get('Access-Control-Allow-Origin'), null)
  assert.equal(badOrigin.headers.get('X-Powered-By'), null)
  assert.equal(badOrigin.headers.get('X-Content-Type-Options'), 'nosniff')
  assert.equal(badOrigin.headers.get('X-Frame-Options'), 'SAMEORIGIN')
  const badFilter = await fetch(`${root}/api/properties?minPrice=-500`)
  assert.equal(badFilter.status, 400)
  assert.equal(queries.length, 0)
  const good = await fetch(`${root}/api/properties?minPrice=650000&propertyType=condo`, { headers: { Origin: 'http://localhost:8080' } })
  assert.equal(good.status, 200)
  assert.equal(good.headers.get('Access-Control-Allow-Origin'), 'http://localhost:8080')
  assert.deepEqual(queries.at(-1).params, [650000, 'condo'])
  databaseUp = false
  const unavailable = await fetch(`${root}/api/properties`)
  assert.equal(unavailable.status, 503)
  assert.deepEqual(await unavailable.json(), { error: 'Service temporarily unavailable.' })
  databaseUp = true
  assert.equal((await fetch(`${root}/health`)).status, 200)
  let next
  for (let index = 0; index < 100; index += 1) {
    next = await fetch(`${root}/api/properties`)
    await next.arrayBuffer()
  }
  assert.equal(next.status, 429)
})
