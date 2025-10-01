import mongoose from "mongoose";

const retraitSchema = new mongoose.Schema({
  quantite: Number,
  date: Date,
});

const paiementSchema = new mongoose.Schema({
  montant: Number,
  date: Date,
});

const ferSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  numero: String,
  ferApporte: Number,
  quantiteFinale: Number,
  mainDoeuvre: Number,
  pourcentage: Number,
  prixUnitaire: Number,
  paiements: [paiementSchema],
  retraits: [retraitSchema],
  date: Date,
});

export default mongoose.model("Fer", ferSchema);