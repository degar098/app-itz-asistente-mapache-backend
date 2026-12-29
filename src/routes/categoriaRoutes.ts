import express from "express";
import { crearCategoria, listarCategorias, eliminarCategoria } from "../controllers/categoriaController.js";
import { jwtCheck, jwtParse } from "../middleware/auth.js";
import { validateCategoriaRequest, validateId } from "../middleware/validation.js";

const router = express.Router();

router.get('/', jwtCheck, jwtParse, listarCategorias);
router.post('/', jwtCheck, jwtParse, validateCategoriaRequest, crearCategoria);
router.delete('/:id', jwtCheck, jwtParse, validateId, eliminarCategoria);

export default router;
