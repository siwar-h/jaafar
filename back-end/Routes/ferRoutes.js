import express from "express";
import {
  getFers,
  addFer,
  addPaiement,
  addRetrait,
} from "../controllers/ferController.js";

const router = express.Router();

router.get("/", getFers);
router.post("/", addFer);
router.put("/:id/paiement", addPaiement);
router.put("/:id/retrait", addRetrait);

export default router;