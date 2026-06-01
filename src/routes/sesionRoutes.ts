import express from "express";
import { iniciarSesion, actualizarSesion, historialSesiones } from "../controllers/sesionController.js";
import { jwtCheck, jwtParse } from "../middleware/auth.js";
import { validateIniciarSesionRequest, validateActualizarSesionRequest } from "../middleware/validation.js";

const router = express.Router();

router.post('/', jwtCheck, jwtParse, validateIniciarSesionRequest, iniciarSesion);
router.patch('/:id', jwtCheck, jwtParse, validateActualizarSesionRequest, actualizarSesion);
router.get('/', jwtCheck, jwtParse, historialSesiones);

export default router;
