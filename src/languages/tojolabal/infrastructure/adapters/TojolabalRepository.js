import { Word } from "../../domain/entities/Word.js";
import TojolabalWordModel from "../models/TojolabalWordModel.js";

export class TojolabalRepository {
    async findByOriginal(originalWord) {
        // Buscamos en Mongo
        const doc = await TojolabalWordModel.findOne({ original: originalWord });
        if (!doc) return null;

        // Retornamos la entidad limpia
        return new Word(doc._id, doc.original, doc.translated);
    }

    async create(data) {
        const doc = await TojolabalWordModel.create(data);
        return new Word(doc._id, doc.original, doc.translated);
    }
}