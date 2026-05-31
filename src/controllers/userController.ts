import { Request, Response } from "express";
import User from '../models/userModel.js'

export const createUser = async(req:Request, res:Response):Promise<any>=>{
    try {
        console.log('Body recibido:', req.body);  
        console.log('Headers:', req.headers);   
        const {authId0}=req.body;
        const existingUser = await User.findOne({authId0});

        if(existingUser){
            return res.status(200).json(existingUser);
        }
        const newUser = new User(req.body)
        await newUser.save();

        res.status(201).json(newUser.toObject());

    }catch(error){
        console.log('Error completo', error);
        res.status(500).json({message:'Error al crear el usuario'})
    }
}

export const updateUser = async(req:Request,res:Response):Promise<any>=>{
    try{
        const {name, controlnum}=req.body;
        const user = await User.findById(req.userId);
        if(!user){
            res.status(404).json({message: 'Usuario no encontrado'})
        }

        user!.name=name;
        user!.controlnum=controlnum;

        await user!.save();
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