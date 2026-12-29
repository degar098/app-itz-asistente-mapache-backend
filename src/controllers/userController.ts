import { Request, Response } from "express";
import User from '../models/userModel.js'

export const createUser = async(req:Request, res:Response):Promise<any>=>{
    try {
        // Del token y no del body, si no cualquiera podría mandar el id de otra persona
        const auth0Id = req.auth?.payload.sub;
        const {email} = req.body;

        if(!auth0Id){
            return res.status(401).json({message: 'Token inválido'});
        }
        if(typeof email !== 'string' || !email){
            return res.status(400).json({message: 'El correo es requerido'});
        }

        const existingUser = await User.findOne({auth0Id});

        if(existingUser){
            return res.status(200).json(existingUser);
        }
        const newUser = new User({auth0Id, email});
        await newUser.save();

        res.status(201).json(newUser.toObject());

    }catch(error){
        console.log('Error al crear el usuario', error);
        res.status(500).json({message:'Error al crear el usuario'})
    }
}

export const updateUser = async(req:Request,res:Response):Promise<any>=>{
    try{
        const {name, controlnum}=req.body;
        const user = await User.findById(req.userId);
        if(!user){
            return res.status(404).json({message: 'Usuario no encontrado'})
        }

        user.name=name;
        user.controlnum=controlnum;

        await user.save();
        res.send(user);
    }catch(error){
        console.log(error);
        res.status(500).json({message: 'Error al actualizar el usuario'})
    }
}

export const getUser = async(req: Request, res: Response):Promise<any>=>{
    try{
        const currentUser=await User.findById({_id: req.userId});

        if(!currentUser)
            return res.status(404).json({message:'Usuario no encontrado'});
        res.json(currentUser);
    }catch(error){
        console.log(error);
        res.status(500).json({message:'Error al obtener el usuario'})
    }
}