import Stock from "../models/Stock.js";

// GET stock complet
export const getStock = async (req, res) => {
  try {
    const stock = await Stock.find().sort({ date: 1 });
    res.json(stock);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST manuel (optionnel)
export const addStock = async (req, res) => {
  try {
    const newStock = new Stock(req.body);
    await newStock.save();
    res.status(201).json(newStock);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};