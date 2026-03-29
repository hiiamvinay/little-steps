const mongoose = require("mongoose");

const caregiverSchema = new mongoose.Schema({ 

    id: {
        type: Number,
        required: true,
        unique: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    specialty: {
        type: String,
        required: true  
    },
    location: {
        type: String,
        required: true
    },
    availability: {
        type: String,
        required: true
    },
    ageGroup: {
        type: String,
        required: true
    },
    timing: {
        type: String,
        required: true
    },
    pricing: {
        type: String,
        required: true
    },
    plan: {
        type: String,
        required: true
    }       
    
}, { timestamps: true });


const Caregiver = mongoose.model("Caregiver", caregiverSchema);

module.exports = Caregiver;

 

