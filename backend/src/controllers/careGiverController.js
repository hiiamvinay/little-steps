const Caregiver = require("../models/careGiverModel");

exports.addCaregiver = async (req, res) => {
    try {
        const { name, email, specialty, location, availability, ageGroup, timing, pricing, plan } = req.body;

        if (!name || !email || !specialty || !location || !availability || !ageGroup || !timing || !pricing || !plan) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const lastCaregiver = await Caregiver.findOne().sort({ id: -1 }).select("id");
        const nextId = lastCaregiver ? lastCaregiver.id + 1 : 1;

        const caregiver = new Caregiver({
            id: nextId,
            name,
            email,
            specialty,
            location,
            availability,
            ageGroup,
            timing,
            pricing,
            plan
        });

        await caregiver.save();
        res.status(201).json(caregiver);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};



exports.getCaregivers = async (req, res) => {
    try {
        const caregivers = await Caregiver.find();
        res.status(200).json(caregivers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

exports.getCaregiverById = async (req, res) => {
    try {
        const caregiverId = Number(req.params.id);

        if (Number.isNaN(caregiverId)) {
            return res.status(400).json({ message: "Invalid caregiver id" });
        }

        const caregiver = await Caregiver.findOne({ id: caregiverId });
        if (!caregiver) {
            return res.status(404).json({ message: "Caregiver not found" });
        }
        res.status(200).json(caregiver);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}


exports.deleteCaregiver = async (req, res) => {
    try {
        const caregiverId = Number(req.params.id);

        if (Number.isNaN(caregiverId)) {
            return res.status(400).json({ message: "Invalid caregiver id" });
        }

        const caregiver = await Caregiver.findOneAndDelete({ id: caregiverId });
        if (!caregiver) {
            return res.status(404).json({ message: "Caregiver not found" });
        }
        res.status(200).json({ message: "Caregiver deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}   
