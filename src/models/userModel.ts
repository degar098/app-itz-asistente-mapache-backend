import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    auth0Id:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true
    },
    name: {
        type: String
    },
    controlnum:{
        type: String
    }
});

export default mongoose.model('User', userSchema);