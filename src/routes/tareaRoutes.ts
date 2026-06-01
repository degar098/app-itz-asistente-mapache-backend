import express from "express";
import { crearTarea, listarTareas, actualizarTarea, eliminarTarea } from "../controllers/tareaController.js";
import { jwtCheck, jwtParse } from "../middleware/auth.js";
import { validateTareaRequest, validateActualizarTareaRequest } from "../middleware/validation.js";

const router = express.Router();

router.post('/', jwtCheck, jwtParse, validateTareaRequest, crearTarea);
router.get('/', jwtCheck, jwtParse, listarTareas);
router.patch('/:id', jwtCheck, jwtParse, validateActualizarTareaRequest, actualizarTarea);
router.delete('/:id', jwtCheck, jwtParse, eliminarTarea);

export default router;
