import mongoose, { Schema, Document } from "mongoose"

export interface IMedicines extends Document {
  title: string,
  stripe: string,
  description: string,
  howToUse: string,
  has: boolean,
  amount: number,
  created_at: Date
}

const MedicineSchema: Schema = new mongoose.Schema({
  title: {type: String, required: true},
  stripe: {type: String, required: true},
  description: {type: String, required: true},
  howToUse: {type: String, required: true},
  has: {type: Boolean, required: true},
  amount: {type: Number, required: true},
  created_at: {type: Date, default: Date.now}
})

export const MedicinesModel = mongoose.model<IMedicines>("Medicines", MedicineSchema)