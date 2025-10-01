import express from "express";
import {
  getClients,
  addClient,
  addPaiement,
  addLivraison,
} from "../controllers/clientController.js";

const router = express.Router();

router.get("/", getClients);
router.post("/", addClient);
router.put("/:id/paiement", addPaiement);
router.put("/:id/livraison", addLivraison);

export default router;