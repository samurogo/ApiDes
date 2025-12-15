import TseltalWordModel from "../models/TseltalWordModel.js";

export class TseltalRepository {
  async create(entry) {
    const doc = new TseltalWordModel(entry);
    return doc.save();
  }

  async findByWord(palabra) {
    if (!palabra) return null;
    return TseltalWordModel.findOne({ palabra }).lean();
  }

  async findByWordFuzzy(palabra) {
    // Ejemplo simple de fuzzy con regex (mejorar según necesidades)
    const regex = new RegExp(palabra, "i");
    return TseltalWordModel.findOne({ palabra: regex }).lean();
  }

  async getAll(limit = 100) {
    return TseltalWordModel.find().limit(limit).lean();
  }

  async updateById(id, update) {
    return TseltalWordModel.findByIdAndUpdate(id, update, { new: true }).lean();
  }

  async deleteById(id) {
    return TseltalWordModel.findByIdAndDelete(id).lean();
  }
}
