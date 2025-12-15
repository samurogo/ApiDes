export class Word {
  constructor(word, translation, examples = []) {
    this.word = word;
    this.translation = translation;
    this.examples = examples;
  }
}
