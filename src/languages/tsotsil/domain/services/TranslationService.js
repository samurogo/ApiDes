export class TranslationService {

  translate(wordEntity) {
    if (!wordEntity) return null;

    return {
      // Estandarizamos la salida para el Frontend
      id: wordEntity._id,
      original: wordEntity.word,          // Mapeamos 'word' a 'original'
      traduccion: wordEntity.translation, // Mapeamos 'translation' a 'traduccion'
      ejemplos: wordEntity.examples || [],
      lengua: "tsotsil"
    };
  }
}