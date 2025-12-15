import { TsotsilRepository } from "../adapters/TsotsilRepository.js";
import { TranslationService } from "../../domain/services/TranslationService.js";
import { TranslationUseCase } from "../../application/TranslationUseCase.js";

export class TsotsilController {
  constructor() {
    this.repo = new TsotsilRepository();
    this.service = new TranslationService();
    this.useCase = new TranslationUseCase(this.repo, this.service);
  }

  translate = async (req, res) => {
    try {
      const { text } = req.body;

      if (!text) {
        return res.status(400).json({ 
            success: false, 
            message: "Por favor envía texto para traducir." 
        });
      }

      const result = await this.useCase.translate(text);

      if (!result) {
        return res.status(200).json({
          success: true,
          found: false,
          original: text,
          message: "No se encontró traducción directa en Tsotsil."
        });
      }

      return res.status(200).json({
        success: true,
        found: true,
        data: result
      });

    } catch (error) {
      console.error("Error en TsotsilController:", error);
      return res.status(500).json({ success: false, message: "Error interno." });
    }
  }
}