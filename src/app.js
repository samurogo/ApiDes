import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/database.js";

// --- IMPORTACIÓN DE RUTAS DE IDIOMAS ---
import tsotsilRoutes from "./languages/tsotsil/routes/tsotsil.routes.js";
import tseltalRoutes from "./languages/tseltal/routes/tseltal.routes.js";
import zoqueRoutes from "./languages/zoque/routes/zoque.routes.js";
import tojolabalRoutes from "./languages/tojolabal/routes/tojolabal.routes.js";

// --- IMPORTACIÓN DE RUTAS DE USUARIOS (NUEVO) ---
// Asegúrate de que la ruta coincida con donde creaste la carpeta
import userRoutes from "./users/routes/user.routes.js"; 

dotenv.config();

// Conectar a MongoDB
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// --- DEFINICIÓN DE ENDPOINTS ---

// 1. Rutas de Usuario (Registro, Login, Cambio de idioma)
app.use("/api/users", userRoutes); 

// 2. Rutas de Idiomas
app.use("/api/tsotsil", tsotsilRoutes);
app.use("/api/tseltal", tseltalRoutes);
app.use("/api/zoque", zoqueRoutes);
app.use("/api/tojolabal", tojolabalRoutes);

// Ruta principal
app.get("/", (req, res) => {
    res.json({
        message: "API EduMentor AI Chiapas funcionando correctamente 🚀",
       lenguas_activas: ["tsotsil", "tseltal", "zoque", "tojolabal"]
    });
});

export default app;