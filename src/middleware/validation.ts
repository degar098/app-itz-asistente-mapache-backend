import { body, validationResult } from 'express-validator';
import { type Response, type Request, type NextFunction } from 'express';

const handleValidationErrors=async(
    req:Request,
    res:Response,
    next:NextFunction
): Promise<any>=>{
    const errors=validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({errors: errors.array()})
    }
    next();
}

export const validateUserRequest=[
    body("name").isString().notEmpty().withMessage("El nombre debe ser un string"),
    body("controlnum").isString().notEmpty().withMessage("el numero de control debe ser cadena"),
    handleValidationErrors
];