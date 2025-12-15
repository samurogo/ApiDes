import { TojolabalRepository } from "../adapters/TojolabalRepository.js";
import { TranslationService } from "../../domain/services/TranslationService.js";
import { TranslationUseCase } from "../../application/TranslationUseCase.js";

export class TojolabalController {
    constructor() {
        // Instanciamos las dependencias aquí
        this.repository = new TojolabalRepository();
        this.service = new TranslationService();
        this.useCase = new TranslationUseCase(this.repository, this.service);
    }

    // Usamos arrow function para mantener el contexto 'this'
    translate = async (req, res) => {
        try {
            const { text } = req.body; // Recibimos JSON { "text": "..." }

            if (!text) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Por favor envía texto para traducir." 
                });
            }

            const result = await this.useCase.translateWord(text);

            if (!result) {
                return res.status(200).json({
                    success: true,
                    found: false,
                    original: text,
                    message: "No se encontró traducción directa en tojolabal."
                });
            }

            return res.status(200).json({
                success: true,
                found: true,
                data: result
            });

        } catch (error) {
            console.error("Error en TojolabalController:", error);
            res.status(500).json({ success: false, message: "Error interno del servidor" });
        }
    }

    create = async (req, res) => {
        try {
            const newWord = await this.useCase.createWord(req.body);
            res.status(201).json(newWord);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}