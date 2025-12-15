import express from "express";
// Importamos el controlador con llaves y extensión .js
import { TojolabalController } from "../infrastructure/controllers/TojolabalController.js";

const router = express.Router();
const controller = new TojolabalController();

// Ruta actualizada a POST para soportar texto largo
router.post("/translate", controller.translate);
router.post("/create", controller.create); // Mantenemos la de crear por si la usas

export default router;