import ZoqueWordModel from "../models/ZoqueWordModel.js";

export class ZoqueRepository {
  async create(entry) {
    const doc = new ZoqueWordModel(entry);
    return doc.save();
  }

  async findByWord(palabra) {
    if (!palabra) return null;
    return ZoqueWordModel.findOne({ palabra }).lean();
  }

  async getAll(limit = 100) {
    return ZoqueWordModel.find().limit(limit).lean();
  }
}