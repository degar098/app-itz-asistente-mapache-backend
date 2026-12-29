import { Request, Response } from "express";
import Categoria from "../models/categoriaModel.js";
import Tarea from "../models/tareaModel.js";

export const listarCategorias = async (req: Request, res: Response): Promise<any> => {
    try {
        const categorias = await Categoria.find({ user_id: req.userId }).sort({ nombre: 1 });
        res.status(200).json(categorias);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al obtener las categorías' });
    }
};

export const crearCategoria = async (req: Request, res: Response): Promise<any> => {
    try {
        const { nombre, color } = req.body;

        const categoria = new Categoria({ user_id: req.userId, nombre, color });
        await categoria.save();

        res.status(201).json(categoria);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al crear la categoría' });
    }
};

export const eliminarCategoria = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;

        const categoria = await Categoria.findOneAndDelete({ _id: id as string, user_id: req.userId });

        if (!categoria)
            return res.status(404).json({ message: 'Categoría no encontrada' });

        // Las tareas se conservan, solo quedan sin categoría
        const filtro: Record<string, any> = { user_id: req.userId, categorias_id: categoria._id };
        await Tarea.updateMany(
            filtro,
            { $unset: { categorias_id: 1 } }
        );

        res.status(200).json({ message: 'Categoría eliminada' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al eliminar la categoría' });
    }
};
