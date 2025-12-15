import express from "express";

import { TseltalController } from "../infrastructure/controllers/TseltalController.js";

const router = express.Router();
const controller = new TseltalController();


router.post("/translate", controller.translate);

export default router;