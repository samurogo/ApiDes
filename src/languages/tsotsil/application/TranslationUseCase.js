export class TranslationUseCase {
  constructor(repository, service) {
    this.repository = repository;
    this.service = service;
  }

  async translate(text) {
    const found = await this.repository.findByWord(text);

    if (!found) {
      return null;
    }

    // El servicio se encarga de dar el formato correcto
    return this.service.translate(found);
  }
}