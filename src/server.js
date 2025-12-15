// src/server.js (CORREGIDO)
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv'; // 1. Importar dotenv
import userRoutes from './users/routes/user.routes.js';

// 2. Cargar variables de entorno
dotenv.config(); 

const app = express();
app.use(express.json());

// 3. Conexión a MongoDB usando la variable del .env
// Si falla .env, usa 'edumentor_db' como respaldo, NO 'tu_base'
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/edumentor_db';

console.log(`🔌 Conectando a la base de datos: ${MONGO_URI}`);

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
    console.log('🔥 MongoDB Conectado Exitosamente (Puerto 3000)');
    console.log(`📂 Base de datos activa: ${mongoose.connection.name}`); // Confirmación visual
})
.catch(err => console.error('❌ Error MongoDB:', err));

// Rutas
app.use('/api/users', userRoutes);

// Servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});