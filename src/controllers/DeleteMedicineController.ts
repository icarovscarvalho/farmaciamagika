import { FastifyRequest, FastifyReply } from "fastify";
import { DeleteMedicineService } from "../services/DeleteMedicineService";

class DeleteMedicineController{
  async handle(req: FastifyRequest, rep: FastifyReply){
    const { id } = req.query as { id:string }
    const medicineService = new DeleteMedicineService()

    const medicine = await medicineService.execute({ id })

    rep.send(medicine)
  }
}

export { DeleteMedicineController }