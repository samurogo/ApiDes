import TsotsilWordModel from "../models/TsotsilWordModel.js";

export class TsotsilRepository {

  async findByWord(word) {
    // Usamos regex para que no importe mayúsculas/minúsculas
    const regex = new RegExp(`^${word}$`, "i");
    return await TsotsilWordModel.findOne({ word: regex }).lean();
  }

  async create(wordData) {
    const newWord = new TsotsilWordModel(wordData);
    return newWord.save();
  }

  async getAll() {
    return TsotsilWordModel.find().lean();
  }
}