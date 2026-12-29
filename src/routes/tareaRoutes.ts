import express from "express";
import { crearTarea, listarTareas, actualizarTarea, eliminarTarea, ordenarTareas } from "../controllers/tareaController.js";
import { jwtCheck, jwtParse } from "../middleware/auth.js";
import { validateTareaRequest, validateActualizarTareaRequest, validateOrdenTareasRequest } from "../middleware/validation.js";
import multer from "multer";

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: {fileSize: 5*1024*1024}
})

router.post('/', jwtCheck, jwtParse, upload.single('imageFile'), validateTareaRequest, crearTarea);
router.get('/', jwtCheck, jwtParse, listarTareas);
// Antes de /:id, si no Express toma "orden" como un id
router.patch('/orden', jwtCheck, jwtParse, validateOrdenTareasRequest, ordenarTareas);
router.patch('/:id', jwtCheck, jwtParse, validateActualizarTareaRequest, actualizarTarea);
router.delete('/:id', jwtCheck, jwtParse, eliminarTarea);

export default router;
