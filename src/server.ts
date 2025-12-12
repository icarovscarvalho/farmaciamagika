import fastify from "fastify";
import cors from "@fastify/cors"
import { routes } from "./routes";
import dotenv from "dotenv"
import { connectDB } from "./db/connect";

dotenv.config()
connectDB()

const app = fastify({
  logger: {
    transport: {
      target: 'pino-pretty'
    }
  }
})

const start =async () => {

  app.register(cors)
  await app.register(routes);

  try {
    await app.listen({
      host: '0.0.0.0',
      port: 3333
    })
  } catch (error) {
    process.exit(1)
  }
}

start()