export class TranslationUseCase {
    // Constructor estándar (sin llaves destructuring para consistencia)
    constructor(repository, service) {
        this.repository = repository;
        this.service = service;
    }

    async translateWord(word) {
        const found = await this.repository.findByOriginal(word);
        
        // Validación de seguridad
        if (!found) return null;

        return this.service.translate(found);
    }

    async createWord(data) {
        return await this.repository.create(data);
    }
}