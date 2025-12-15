import { ZoqueRepository } from "../adapters/ZoqueRepository.js";
import { TranslationService } from "../../domain/services/TranslationService.js";
import { TranslationUseCase } from "../../application/TranslationUseCase.js";

export class ZoqueController {
  constructor() {
    // Inyección de dependencias correcta
    this.repo = new ZoqueRepository();
    this.service = new TranslationService();
    // Pasamos argumentos posicionales (repo, service) para coincidir con las otras lenguas
    this.useCase = new TranslationUseCase(this.repo, this.service);
  }

  translate = async (req, res) => {
    try {
      const { text } = req.body; // Ahora recibimos "text" en el body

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
          message: "No se encontró traducción directa en Zoque."
        });
      }

      return res.status(200).json({
        success: true,
        found: true,
        data: result
      });

    } catch (error) {
      console.error("Error en ZoqueController:", error);
      return res.status(500).json({ success: false, message: "Error interno del servidor" });
    }
  }

  // Mantenemos tus métodos extra adaptados al nuevo estilo (arrow functions)
  add = async (req, res) => {
    try {
      const { palabra, traduccion, ejemplos } = req.body;
      const created = await this.useCase.add({ palabra, traduccion, ejemplos });
      res.status(201).json({ success: true, id: created._id });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }

  list = async (req, res) => {
    try {
      const data = await this.useCase.listAll();
      res.json({ success: true, data });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  }
}