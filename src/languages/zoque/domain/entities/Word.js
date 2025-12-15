export class Word {
  constructor({ palabra, traduccion, ejemplos = [] }) {
    this.palabra = palabra;
    this.traduccion = traduccion;
    this.ejemplos = ejemplos;
  }
}
