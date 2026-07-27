import { buildApp } from './app.js'
import { loadConfig } from './config.js'

const config = loadConfig()
const app = buildApp({
  logger: config.NODE_ENV !== 'test',
})

async function start() {
  try {
    await app.listen({ host: config.HOST, port: config.PORT })
  } catch (error) {
    app.log.error(error)
    process.exitCode = 1
  }
}

await start()
