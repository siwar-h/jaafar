import Fer from "../models/Fer.js";
import Stock from "../models/Stock.js";

// GET tous les fers
export const getFers = async (req, res) => {
  try {
    const fers = await Fer.find();
    res.json(fers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST ajouter fer
export const addFer = async (req, res) => {
  try {
    const newFer = new Fer(req.body);
    await newFer.save();

    // Ajouter automatiquement stock comme ajout
    const stockEntry = new Stock({
      type: "ajout",
      quantite: newFer.quantiteFinale,
      date: newFer.date,
    });
    await stockEntry.save();

    res.status(201).json(newFer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT ajouter paiement
export const addPaiement = async (req, res) => {
  try {
    const fer = await Fer.findById(req.params.id);
    if (!fer) return res.status(404).json({ message: "Fer non trouvé" });

    const { montant, date } = req.body;
    fer.paiements.push({ montant, date });
    await fer.save();
    res.json(fer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT ajouter retrait
export const addRetrait = async (req, res) => {
  try {
    const fer = await Fer.findById(req.params.id);
    if (!fer) return res.status(404).json({ message: "Fer non trouvé" });

    const { quantite, date } = req.body;
    fer.retraits.push({ quantite, date });
    await fer.save();

    // Ajouter aussi dans stock comme retrait
    const stockEntry = new Stock({ type: "retrait", quantite, date });
    await stockEntry.save();

    res.json(fer);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};