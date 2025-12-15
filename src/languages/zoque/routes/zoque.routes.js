import express from "express";
import { ZoqueController } from "../infrastructure/controllers/ZoqueController.js";

const router = express.Router();
const controller = new ZoqueController();

// Estandarizado a POST
router.post("/translate", controller.translate);
router.post("/add", controller.add); // Mantenemos add por si lo usas
router.get("/list", controller.list); // Mantenemos list

export default router;