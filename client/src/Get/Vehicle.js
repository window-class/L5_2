import mongoose from "mongoose";

const vehicleSchema = new mongoose.Schema({
    PlateNumber: { type: String, required: true, unique: true },
    Brand: { type: String, required: true },
    Model: { type: String, required: true },
    Year: { type: Number, required: true },
    VehicleType: { type: String, required: true },
    PurchasePrice: { type: Number, required: true },
    Status: { type: String, required: true, default: 'Available' }
});

export default mongoose.model("Vehicle", vehicleSchema);