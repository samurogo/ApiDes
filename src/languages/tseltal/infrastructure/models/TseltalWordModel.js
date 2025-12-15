import mongoose from "mongoose";

const TseltalWordSchema = new mongoose.Schema({
  palabra: { type: String, required: true, index: true },
  traduccion: { type: String, required: true },
  ejemplos: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now }
});

// opcional: índice único por palabra si quieres prevenir duplicados
TseltalWordSchema.index({ palabra: 1 }, { unique: true });

export default mongoose.model("TseltalWord", TseltalWordSchema);
