import type { FastifyPluginAsync } from 'fastify'
import { z } from 'zod'

const greetBodySchema = z.object({
  name: z.string().trim().min(1).max(100),
})

type GreetBody = z.infer<typeof greetBodySchema>

export const greetRoutes: FastifyPluginAsync = async (app) => {
  app.post<{ Body: GreetBody }>('/greet', async (request, reply) => {
    const result = greetBodySchema.safeParse(request.body)

    if (!result.success) {
      return reply.status(400).send({
        error: 'Bad Request',
        issues: result.error.issues,
      })
    }

    return { message: `Hello, ${result.data.name}!` }
  })
}
