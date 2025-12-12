import { MedicinesModel } from "../models/medicines";

class ListMedicineService{
  async execute(){
    const medicine = await MedicinesModel.find().sort({created_at: -1})

    return medicine
  }
}

export { ListMedicineService }