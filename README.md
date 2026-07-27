# Fastify TypeScript Starter

A small starting point for Node.js services using Fastify, TypeScript, and Zod.

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Start

```bash
npm install
npm run dev
```

The service listens on `http://localhost:3000`.

```bash
curl http://localhost:3000/health

curl -X POST http://localhost:3000/api/greet \
  -H 'content-type: application/json' \
  -d '{"name":"Fastify"}'
```

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run with TypeScript watch mode |
| `npm run typecheck` | Check types without emitting files |
| `npm test` | Run tests once |
| `npm run build` | Compile to `dist/` |
| `npm start` | Run the compiled service |

## Configuration

Copy `.env.example` to `.env` if your launcher loads dotenv files. The service
reads these environment variables directly:

| Variable | Default | Description |
| --- | --- | --- |
| `HOST` | `0.0.0.0` | Listen address |
| `PORT` | `3000` | Listen port |
| `NODE_ENV` | `development` | `development`, `test`, or `production` |

Environment values are validated with Zod at startup.

## Structure

```text
src/
├── app.ts            # Fastify application factory
├── config.ts         # Zod-validated environment configuration
├── server.ts         # Process entry point
└── routes/
    ├── greet.ts      # Zod request-validation example
    └── health.ts     # Health endpoint
test/
└── app.test.ts       # Fastify inject tests
```

Add routes as Fastify plugins and register them in `src/app.ts`. Keeping the
listener in `src/server.ts` makes the application easy to test without opening a
network port.
