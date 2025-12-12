import { FastifyRequest, FastifyReply } from "fastify";
import { CreateMedicineService } from "../services/CreateMedicineService";

class CreateMedicineController{
  async handle(req: FastifyRequest, rep: FastifyReply) {
    const { title, stripe, description, howToUse, has, amount } = req.body as { 
      title: string,
      stripe: string,
      description: string,
      howToUse: string,
      has: boolean,
      amount: number,
    }

    const medicineService = new CreateMedicineService()
    const medicine = await medicineService.execute({
      title,
      stripe,
      description,
      howToUse,
      has,
      amount
    })

    rep.send(medicine)
  } 
}

export { CreateMedicineController }