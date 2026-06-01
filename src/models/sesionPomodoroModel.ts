import mongoose from "mongoose";

const sesionPomodoroSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    tareas_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Tarea'
    },
    type: {
        type: String,
        enum: ['trabajo', 'descanso corto', 'descanso largo'],
        required: true
    },
    duracion_minutos: {
        type: Number,
        required: true
    },
    estatus: {
        type: String,
        enum: ['activo', 'completado', 'cancelado', 'pausado'],
        default: 'activo'
    },
    inicia: {
        type: Date,
        default: Date.now
    },
    termina: {
        type: Date
    }
});

export default mongoose.model('SesionPomodoro', sesionPomodoroSchema);
