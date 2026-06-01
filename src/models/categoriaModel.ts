import mongoose from "mongoose";

const categoriaSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    nombre: {
        type: String,
        required: true
    },
    color: {
        type: String,
        default: '#3b82f6'
    },
    icono: {
        type: String,
        default: ' '
    },
    por_defecto: {
        type: Boolean,
        default: false
    }
});

export default mongoose.model('Categoria', categoriaSchema);
