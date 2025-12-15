// src/infrastructure/controllers/UserController.js
import mongoose from 'mongoose';
import UserModel from '../models/UserModel.js';

const UserController = {
  // Login (simplificado)
  loginUser: async (req, res) => {
    const { email, password } = req.body;

    try {
      const user = await UserModel.findOne({ email });
      if (!user) return res.status(404).json({ success: false, message: 'Usuario no encontrado' });

      // Aquí deberías validar password (hash), omitido por simplicidad
      res.json({
        success: true,
        data: {
          id: user._id.toString(), // ✅ convertimos ObjectId a string
          name: user.name,
          email: user.email,
        },
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
  },

  // Actualizar idioma
  updateLanguage: async (req, res) => {
    try {
      const { id } = req.params;
      const { language } = req.body;

      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ success: false, message: 'ID inválido' });
      }

      const user = await UserModel.findById(id);
      if (!user) {
        return res.status(404).json({ success: false, message: 'Usuario no encontrado con ese ID.' });
      }

      user.language = language;
      await user.save();

      res.json({ success: true, message: 'Idioma actualizado correctamente' });
    } catch (error) {
      console.error('Error updateLanguage:', error);
      res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
  },
};

export default UserController;
