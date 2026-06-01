import { body, validationResult } from 'express-validator';
import { type Response, type Request, type NextFunction } from 'express';

const handleValidationErrors = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<any> => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

export const validateUserRequest = [
    body("name").isString().notEmpty().withMessage("El nombre debe ser un string"),
    body("controlnum").isString().notEmpty().withMessage("el numero de control debe ser cadena"),
    handleValidationErrors
];

export const validateTareaRequest = [
    body("titulo").isString().notEmpty().withMessage("El título es requerido"),
    handleValidationErrors
];

export const validateActualizarTareaRequest = [
    body("estatus")
        .optional()
        .isIn(['pendiente', 'completado'])
        .withMessage("Estatus inválido: debe ser 'pendiente' o 'completado'"),
    body("titulo")
        .optional()
        .isString().notEmpty()
        .withMessage("El título debe ser un string no vacío"),
    body("indice")
        .optional()
        .isInt({ min: 0 })
        .withMessage("El índice debe ser un número entero positivo"),
    handleValidationErrors
];

export const validateIniciarSesionRequest = [
    body("type")
        .isIn(['trabajo', 'descanso corto', 'descanso largo'])
        .withMessage("Tipo inválido: debe ser 'trabajo', 'descanso corto' o 'descanso largo'"),
    body("duracion_minutos")
        .isInt({ min: 1 })
        .withMessage("La duración debe ser un número entero positivo"),
    handleValidationErrors
];

export const validateActualizarSesionRequest = [
    body("estatus")
        .isIn(['completado', 'cancelado', 'pausado'])
        .withMessage("Estatus inválido: debe ser 'completado', 'cancelado' o 'pausado'"),
    handleValidationErrors
];