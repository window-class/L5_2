import Vehicle from "../models/Vehicle.js";

export const insertVehicle = async (req, res) => {
    try {
        const newVehicle = new Vehicle(req.body);
        const { PlateNumber } = newVehicle;
        const vehicleExist = await Vehicle.findOne({ PlateNumber });
        if (vehicleExist) {
            return res.status(400).json({ msg: "Vehicle with this plate already exists" });
        }
        const savedVehicle = await newVehicle.save();
        res.status(201).json(savedVehicle);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getAllVehicles = async (req, res) => {
    try {
        const list = await Vehicle.find();
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getVehicleById = async (req, res) => {
    try {
        const { id } = req.params; // Using _id for DB lookup
        const found = await Vehicle.findById(id);
        if (!found) {
            return res.status(404).json({ msg: "Vehicle not found" });
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const deleteVehicle = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Vehicle.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ msg: "Nothing to delete" });
        }
        res.status(200).json({ msg: "Vehicle deleted successfully" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const updateVehicle = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Vehicle.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ msg: "Nothing to update" })
        }
        res.status(201).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}