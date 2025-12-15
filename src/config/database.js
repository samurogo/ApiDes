import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
        // Usamos la variable de entorno o una local para pruebas
        const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/edumentor_db";
        
        await mongoose.connect(mongoURI);

        console.log("🔥 MongoDB Conectado Exitosamente");
    } catch (error) {
        console.error("❌ Error conectando a MongoDB:", error.message);
        process.exit(1); // Detiene la app si falla la base de datos
    }
};

export default connectDB;