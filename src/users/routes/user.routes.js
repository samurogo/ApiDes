// src/users/routes/user.routes.js
import express from 'express';
import UserController from '../infrastructure/controllers/UserController.js';

const router = express.Router();

// PUT: /api/users/:id/language
router.put('/:id/language', UserController.updateLanguage);

export default router;
