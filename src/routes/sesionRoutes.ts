import express from "express";
import { iniciarSesion, actualizarSesion, historialSesiones } from "../controllers/sesionController.js";
import { jwtCheck, jwtParse } from "../middleware/auth.js";
import { validateIniciarSesionRequest, validateActualizarSesionRequest } from "../middleware/validation.js";

const router = express.Router();

// POST /api/sessions — iniciar sesión Pomodoro
router.post('/', jwtCheck, jwtParse, validateIniciarSesionRequest, iniciarSesion);

// PATCH /api/sessions/:id — actualizar estatus de sesión
router.patch('/:id', jwtCheck, jwtParse, validateActualizarSesionRequest, actualizarSesion);

// GET /api/sessions — historial de sesiones
router.get('/', jwtCheck, jwtParse, historialSesiones);

export default router;
