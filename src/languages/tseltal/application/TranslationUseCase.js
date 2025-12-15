// src/languages/tseltal/application/TranslationUseCase.js

// 1. Quitamos 'default' para que coincida con el import { TranslationUseCase }
export class TranslationUseCase {
  
  // 2. Quitamos las llaves {} para recibir los argumentos en orden
  constructor(repository, translationService) {
    this.repository = repository;
    this.translationService = translationService;
  }

  async translate(word) {
    // 3. Validación de seguridad (por si el repo falla)
    const found = await this.repository.findByWord(word);
    
    if (!found) {
      return null;
    }

    // Usamos el servicio para dar formato
    return this.translationService.toDTO(found);
  }

  async add(entry) {
    return this.repository.create(entry);
  }

  async listAll(limit = 100) {
    return this.repository.getAll(limit);
  }
}