import { afterEach, describe, expect, it } from 'vitest'

import { buildApp } from '../src/app.js'

const apps: ReturnType<typeof buildApp>[] = []

afterEach(async () => {
  await Promise.all(apps.splice(0).map((app) => app.close()))
})

describe('app', () => {
  it('reports its health', async () => {
    const app = buildApp()
    apps.push(app)

    const response = await app.inject({
      method: 'GET',
      url: '/health',
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toMatchObject({ status: 'ok' })
  })

  it('validates and greets a name', async () => {
    const app = buildApp()
    apps.push(app)

    const response = await app.inject({
      method: 'POST',
      url: '/api/greet',
      payload: { name: 'Fastify' },
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toEqual({ message: 'Hello, Fastify!' })
  })

  it('rejects an invalid name', async () => {
    const app = buildApp()
    apps.push(app)

    const response = await app.inject({
      method: 'POST',
      url: '/api/greet',
      payload: { name: '' },
    })

    expect(response.statusCode).toBe(400)
  })
})
