export class TranslationUseCase {
  constructor(repository, translationService) {
    this.repository = repository;
    this.translationService = translationService;
  }

  async translate(word) {
    const found = await this.repository.findByWord(word);
    
    // Validación de seguridad
    if (!found) return null;

    return this.translationService.toDTO(found);
  }

  async add(entry) {
    return this.repository.create(entry);
  }

  async listAll(limit = 100) {
    return this.repository.getAll(limit);
  }
}