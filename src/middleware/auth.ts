import { type Request, type Response, type NextFunction} from 'express';
import { auth } from "express-oauth2-jwt-bearer";
import dotenv from 'dotenv';
import  jwt  from "jsonwebtoken";
import User from '../models/userModel.js';

dotenv.config();

declare global {
    namespace Express {
        interface Request {
            userId: string,
            auth0Id: string
        }
    }
}

if (!process.env.AUTH0_AUDIENCE || !process.env.AUTH0_ISSUER_BASE_URL) {
  throw new Error("Faltan las variables de entorno AUTH0_AUDIENCE o AUTH0_ISSUER_BASE_URL");
}

export const jwtCheck = auth({
  audience: process.env.AUTH0_AUDIENCE as string,
  issuerBaseURL: process.env.AUTH0_ISSUER_BASE_URL as string,
  tokenSigningAlg: 'RS256'
});

export const jwtParse = async (req: Request, res: Response, next: NextFunction):Promise<any>=>{
    const {authorization}=req.headers;
    if(!authorization || !authorization.startsWith('Bearer ')){
        console.log("jwtParse Authorización denegada")
        return res.status(401).json({message: 'Authorizacion denegada'})
    }
    const token = authorization.split(" ")[1] || " ";
    // decode no revisa la firma. No importa porque jwtCheck corre antes en todas las rutas
    try{
        const decoded = jwt.decode(token) as jwt.JwtPayload;
        const auth0Id = decoded.sub;
        if (!auth0Id) {
            return res.status(401).json({ message: 'Token inválido' });
        }
        const user = await User.findOne({auth0Id});

        if(!user){
            console.log("jwtParse - !user find Autorización denegada")
            return res.status(401).json({message:"Authorización denegada"})
        }
        req.auth0Id=auth0Id as string;
        req.userId=user._id.toString();
        console.log("jwtParse - Autorización concedida")
        next();

    }catch(error){
        console.log("jwtParse - catch Authorización denegada")
        return res.status(401).json({message: 'Autorización denegada'})
    }
};
