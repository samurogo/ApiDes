export class TranslationService {
    translate(wordEntity) {
        return {
            tojolabal: wordEntity.original,
            español: wordEntity.translated
        };
    }
}