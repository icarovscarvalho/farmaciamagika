import { MedicinesModel } from "../models/medicines";

interface DeleteMedicineProps {
  id: string
}

class DeleteMedicineService{
  async execute({ id }:DeleteMedicineProps){
    if(!id) {
      throw new Error("Solicitação inválida. Falta ID!")
    }

    const findMedicine = await MedicinesModel.findById(id)

    if(!findMedicine) {
      throw new Error("Medicamento não encontrado. Verifique o ID!")
    }

    await MedicinesModel.findByIdAndDelete(id)

    return {message: 'Cliente deletado com sucesso'}
  }
}

export { DeleteMedicineService }