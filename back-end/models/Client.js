import mongoose from "mongoose";

const paiementSchema = new mongoose.Schema({
  montant: Number,
  date: Date,
});

const produitSchema = new mongoose.Schema({
  produit: String,
  nombrePiece: Number,
  quantite: Number,
  livraisons: [
    {
      quantite: Number,
      date: Date,
    },
  ],
});

const clientSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  numero: String,
  date: Date,
  produits: [produitSchema],
  paiements: [paiementSchema],
  reste: Number,
});

export default mongoose.model("Client", clientSchema);