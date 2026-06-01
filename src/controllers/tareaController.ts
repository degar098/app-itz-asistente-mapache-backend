import { Request, Response } from "express";
import Tarea from "../models/tareaModel.js";
import cloudinary from 'cloudinary';
export const crearTarea = async (req: Request, res: Response): Promise<any> => {
    try {
        const { titulo, categorias_id, indice } = req.body;

        let imageUrl: string | undefined;

        if (req.file) {
            imageUrl = await uploadImage(req.file as Express.Multer.File);
        }

        const tarea = new Tarea({
            user_id: req.userId,
            titulo,
            categorias_id,
            indice,
            imageUrl
        });

        await tarea.save();
        res.status(201).json(tarea);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al crear la tarea' });
    }
};

export const listarTareas = async (req: Request, res: Response): Promise<any> => {
    try {
        const { estatus, categorias_id, pagina = '1', limite = '20' } = req.query as Record<string, string>;

        const filtro: Record<string, any> = { user_id: req.userId };
        if (estatus) filtro['estatus'] = estatus;
        if (categorias_id) filtro['categorias_id'] = categorias_id;

        const skip = (parseInt(pagina) - 1) * parseInt(limite);
        const tareas = await Tarea.find(filtro)
            .sort({ indice: 1 })
            .skip(skip)
            .limit(parseInt(limite));

        res.status(200).json(tareas);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al obtener las tareas' });
    }
};

export const actualizarTarea = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;
        const { estatus, titulo, indice } = req.body;

        const actualizacion: Record<string, any> = {};
        if (estatus) actualizacion['estatus'] = estatus;
        if (titulo) actualizacion['titulo'] = titulo;
        if (indice !== undefined) actualizacion['indice'] = indice;
        if (estatus === 'completado') actualizacion['completado'] = new Date();

        const tarea = await Tarea.findOneAndUpdate(
            { _id: id, user_id: req.userId },
            actualizacion,
            { new: true }
        );

        if (!tarea)
            return res.status(404).json({ message: 'Tarea no encontrada' });

        res.status(200).json(tarea);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al actualizar la tarea' });
    }
};

export const eliminarTarea = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;

        const tarea = await Tarea.findOneAndDelete({ _id: id, user_id: req.userId });

        if (!tarea)
            return res.status(404).json({ message: 'Tarea no encontrada' });

        res.status(200).json({ message: 'Tarea eliminada' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al eliminar la tarea' });
    }
};

const uploadImage = async (file: Express.Multer.File) => {
    const base64Image = Buffer.from(file.buffer).toString("base64");
    const dataUri = "data:" + file.mimetype + ";base64," + base64Image;

    const uploadResponse = await cloudinary.v2.uploader.upload(dataUri);

    return uploadResponse.secure_url;
};