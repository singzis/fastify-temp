import Fastify, { type FastifyServerOptions } from 'fastify'

import { greetRoutes } from './routes/greet.js'
import { healthRoutes } from './routes/health.js'

export function buildApp(options: FastifyServerOptions = {}) {
  const app = Fastify(options)

  app.register(healthRoutes)
  app.register(greetRoutes, { prefix: '/api' })

  return app
}
