import { FastifyRequest, FastifyReply } from "fastify";
import { ListMedicineService } from "../services/ListMedicineService";

class ListMedicineController{
  async handle(req: FastifyRequest, rep: FastifyReply) {
    const listMedicine = new ListMedicineService()

    const medicines = await listMedicine.execute()

    rep.send(medicines)
  }
}

export { ListMedicineController }