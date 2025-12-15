import express from "express";
// Importante: agregar la extensión .js al final
import { TsotsilController } from "../infrastructure/controllers/TsotsilController.js";

const router = express.Router();
const controller = new TsotsilController();

// Usamos POST para ser compatibles con frases largas y futura IA
router.post("/translate", controller.translate);

export default router;