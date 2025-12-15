// Lógica de dominio pura: transformar entidad a DTO de respuesta
export class TranslationService {
  toDTO(wordEntity) {
    if (!wordEntity) return null;
    return {
      palabra: wordEntity.palabra,
      traduccion: wordEntity.traduccion,
      ejemplos: wordEntity.ejemplos ?? []
    };
  }
}
