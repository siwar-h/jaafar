import express from "express";
import { getStock, addStock } from "../controllers/stockController.js";

const router = express.Router();

router.get("/", getStock);
router.post("/", addStock); // optionnel

export default router;