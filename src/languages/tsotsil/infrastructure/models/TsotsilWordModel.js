import mongoose from "mongoose";

const TsotsilWordSchema = new mongoose.Schema({
  word: { type: String, required: true },
  translation: { type: String, required: true },
  examples: { type: [String], default: [] }
});

export default mongoose.model("TsotsilWord", TsotsilWordSchema);
