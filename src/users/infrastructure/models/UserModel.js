// src/infrastructure/models/UserModel.js (Puerto 3000)
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    // --- CAMPOS COMPARTIDOS CON EL SERVIDOR DE AUTH (3005) ---
    name: { type: String }, 
    email: { type: String, required: true, unique: true },
    
    // ⚠️ CAMBIO IMPORTANTE: El servidor 3005 guarda 'passwordHash', no 'password'.
    // Lo ponemos opcional porque si entra por Google no tendrá password.
    passwordHash: { type: String }, 
    
    // Agregamos googleId para que coincida con la estructura real
    googleId: { type: String },

    // --- CAMPOS DE PERFIL Y IDIOMA (Puerto 3000) ---
    language: { type: String, default: 'es' }, // Idioma objetivo (lo que quieres actualizar)
    
    nativeLanguage: { 
        type: String, 
        // Quitamos 'required: true' para evitar errores si el Auth no lo mandó al crear
        enum: ['es', 'tojolabal', 'tseltal', 'tsotsil', 'zoque'], 
        default: 'es'
    },
    
    fullName: { type: String, default: 'Usuario Nuevo' }

}, { 
    timestamps: true,
    // ⚠️ LA SOLUCIÓN MÁGICA:
    // Esto obliga a este servidor a leer EXACTAMENTE la misma carpeta 
    // donde el servidor 3005 guardó los datos.
    collection: 'users' 
});

export default mongoose.model("User", UserSchema);