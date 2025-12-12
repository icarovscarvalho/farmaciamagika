import {
  FastifyInstance,
  FastifyPluginOptions,
  FastifyRequest,
  FastifyReply
} from "fastify";

import { CreateMedicineController } from "./controllers/CreateMedicineController"
import { ListMedicineController } from "./controllers/ListMedicineController";
import { DeleteMedicineController } from "./controllers/DeleteMedicineController";

export async function routes(app: FastifyInstance, options: FastifyPluginOptions) {
  app.get('/medicine', async (req: FastifyRequest, rep: FastifyReply) => {
    return new ListMedicineController().handle(req, rep)
  })

  app.post('/medicine', (req: FastifyRequest, rep: FastifyReply) => {
    return new CreateMedicineController().handle(req, rep)
  })

  app.delete('/medicine', async (req: FastifyRequest, rep: FastifyReply) => {
    return new DeleteMedicineController().handle(req, rep)
  })
}