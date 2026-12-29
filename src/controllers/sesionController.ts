import { Request, Response } from "express";
import SesionPomodoro from "../models/sesionPomodoroModel.js";
import Tarea from "../models/tareaModel.js";

export const iniciarSesion = async (req: Request, res: Response): Promise<any> => {
    try {
        const { type, duracion_minutos, tareas_id } = req.body;

        // 404 y no 403, para no confirmar que la tarea existe
        if (tareas_id && !(await Tarea.exists({ _id: tareas_id, user_id: req.userId })))
            return res.status(404).json({ message: 'Tarea no encontrada' });

        const sesion = new SesionPomodoro({
            user_id: req.userId,
            type,
            duracion_minutos,
            tareas_id
        });

        await sesion.save();
        res.status(201).json(sesion);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al iniciar la sesión' });
    }
};

export const actualizarSesion = async (req: Request, res: Response): Promise<any> => {
    try {
        const { id } = req.params;
        const { estatus } = req.body;

        const actualizacion: Record<string, any> = { estatus };
        if (estatus === 'completado' || estatus === 'cancelado') {
            actualizacion['termina'] = new Date();
        }

        const sesion = await SesionPomodoro.findOneAndUpdate(
            { _id: id, user_id: req.userId },
            actualizacion,
            { returnDocument: 'after' }
        );

        if (!sesion)
            return res.status(404).json({ message: 'Sesión no encontrada' });

        res.status(200).json(sesion);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al actualizar la sesión' });
    }
};

export const historialSesiones = async (req: Request, res: Response): Promise<any> => {
    try {
        const { from, to, type } = req.query as Record<string, string>;

        const filtro: Record<string, any> = { user_id: req.userId };
        if (type) filtro['type'] = type;
        if (from || to) {
            filtro['inicia'] = {};
            if (from) filtro['inicia']['$gte'] = new Date(from);
            if (to) filtro['inicia']['$lte'] = new Date(to);
        }

        const sesiones = await SesionPomodoro.find(filtro)
            .sort({ inicia: -1 });

        res.status(200).json(sesiones);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Error al obtener el historial' });
    }
};
