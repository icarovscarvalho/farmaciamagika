import mongoose from "mongoose";

export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL!)
    console.log('MongoDB Atlas conectado com sucesso!')
  } catch (err) {
    console.log("Erro ao conectar ao MongoDB:", err)
  }
}