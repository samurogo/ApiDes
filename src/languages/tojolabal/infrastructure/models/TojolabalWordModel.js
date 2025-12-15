import mongoose from "mongoose";

const TojolabalWordSchema = new mongoose.Schema({
    original: { type: String, required: true },   // palabra tojolabal
    translated: { type: String, required: true }, // traducción
});

export default mongoose.model("TojolabalWord", TojolabalWordSchema);