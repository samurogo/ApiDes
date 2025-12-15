import UserModel from "../../domain/models/UserModel.js";
import mongoose from "mongoose"; // Importante

export class UserRepository {
    
    async updateLanguage(userId, languageCode) {
        try {
            console.log(`📥 Recibido ID en repositorio: "${userId}"`);

            // 1. Convertir String a ObjectId (CRÍTICO)
            const objectId = new mongoose.Types.ObjectId(userId);

            console.log(`🔍 Buscando usuario en DB 'edumentorApi' con ID: ${objectId}`);

            const updatedDoc = await UserModel.findByIdAndUpdate(
                objectId,
                { language: languageCode },
                { new: true, select: 'email language' }
            );

            if (!updatedDoc) {
                console.log("❌ Usuario NO encontrado en edumentorApi.");
            } else {
                console.log("✅ Usuario encontrado y actualizado en edumentorApi.");
            }

            return updatedDoc; 
        } catch (error) {
            console.error("❌ Error en updateLanguage:", error);
            return null; 
        }
    }
}