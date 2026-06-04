import mongoose from 'mongoose';

const vehicleSchema = new mongoose.Schema(
  {
    PlateNumber: { type: String, required: true, unique: true }, // PK
    Brand: { type: String, required: true },
    Model: { type: String, required: true },
    Year: { type: Number, required: true },
    VehicleType: { type: String, required: true },
    PurchasePrice: { type: Number, required: true },
    Status: {
      type: String,
      enum: ['Available', 'Reserved', 'Rented', 'Maintenance'],
      default: 'Available'
    }
  },
  { timestamps: true }
);

const Vehicle = mongoose.model('Vehicle', vehicleSchema);
export default Vehicle;
