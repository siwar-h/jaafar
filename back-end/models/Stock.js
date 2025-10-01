import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
  type: { type: String, enum: ["ajout"] },
  quantite: Number,
  date: Date,
});

export default mongoose.model("Stock", stockSchema);