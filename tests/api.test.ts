import { expect, test } from 'bun:test'
import app from '../src/worker/index'

test('health endpoint answers JSON', async () => {
  const response = await app.request('https://example.test/api/health')
  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ ok: true })
})

test('unknown API routes never fall through to HTML', async () => {
  const missing = await app.request('https://example.test/api/missing')
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()
})
