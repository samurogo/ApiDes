import { TseltalRepository } from "../adapters/TseltalRepository.js";
import { TranslationService } from "../../domain/services/TranslationService.js";
import { TranslationUseCase } from "../../application/TranslationUseCase.js";

export class TseltalController {
  constructor() {
    this.repo = new TseltalRepository();
    this.service = new TranslationService();
    this.useCase = new TranslationUseCase(this.repo, this.service);
  }

  translate = async (req, res) => {
    try {
      const { text } = req.body; // Recibimos JSON

      if (!text) {
        return res.status(400).json({ 
            success: false, 
            message: "Por favor envía texto para traducir." 
        });
      }

      const result = await this.useCase.translate(text);

      if (!result) {
        return res.status(200).json({ // 200 OK pero found: false
          success: true,
          found: false,
          original: text,
          message: "No se encontró traducción directa."
        });
      }

      return res.status(200).json({
        success: true,
        found: true,
        data: result
      });

    } catch (error) {
      console.error("Error:", error);
      return res.status(500).json({ success: false, message: "Error interno" });
    }
  }
}