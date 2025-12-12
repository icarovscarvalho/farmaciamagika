import { MedicinesModel } from "../models/medicines";

interface CreateMedicineProps {
  title: string
  stripe: string
  description: string
  howToUse: string
  has: boolean
  amount: number
}

class CreateMedicineService {
  async execute({ title, stripe, description, howToUse, has, amount }:CreateMedicineProps){

    console.log("ROTA FOI CHAMADA")

    if(!title || !stripe || !description || !howToUse) {
      throw new Error("Por favor, preencha todos os campos!")
    }

    const newMedicine = await MedicinesModel.create({
      title,
      stripe,
      description,
      howToUse,
      has,
      amount,
      created_at: new Date()
    })

    return newMedicine
  }
}

export { CreateMedicineService }