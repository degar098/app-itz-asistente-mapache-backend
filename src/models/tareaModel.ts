import mongoose from "mongoose";

const tareaSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    categorias_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Categoria'
    },
    titulo: {
        type: String,
        required: true
    },
    estatus: {
        type: String,
        enum: ['pendiente', 'completado'],
        default: 'pendiente'
    },
    indice: {
        type: Number,
        default: 0
    },
    completado: {
        type: Date
    },
    imageUrl: {
        type: String
    }
}, { timestamps: { createdAt: 'creado', updatedAt: false } });

export default mongoose.model('Tarea', tareaSchema);
