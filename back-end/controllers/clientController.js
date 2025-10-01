import Client from "../models/Client.js";
import Stock from "../models/Stock.js";

// GET tous les clients
export const getClients = async (req, res) => {
  try {
    const clients = await Client.find();
    res.json(clients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST ajouter un client
export const addClient = async (req, res) => {
  try {
    const newClient = new Client(req.body);
    await newClient.save();
    res.status(201).json(newClient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT ajouter paiement à un client
export const addPaiement = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: "Client non trouvé" });

    const { montant, date } = req.body;
    client.paiements.push({ montant, date });
    client.reste -= montant;
    await client.save();
    res.json(client);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT ajouter livraison
export const addLivraison = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    if (!client) return res.status(404).json({ message: "Client non trouvé" });

    const { produitIndex, quantite, date } = req.body;
    const produit = client.produits[produitIndex];

    if (!produit.livraisons) produit.livraisons = [];
    produit.livraisons.push({ quantite, date });

    await client.save();

    // Ajouter aussi dans stock comme retrait
    const stockEntry = new Stock({ type: "retrait", quantite, date });
    await stockEntry.save();

    res.json(client);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};