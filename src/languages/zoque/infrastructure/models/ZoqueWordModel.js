import mongoose from "mongoose";

const ZoqueWordSchema = new mongoose.Schema({
  palabra: { type: String, required: true, index: true },
  traduccion: { type: String, required: true },
  ejemplos: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

ZoqueWordSchema.index({ palabra: 1 }, { unique: true });

export default mongoose.model("ZoqueWord", ZoqueWordSchema);
