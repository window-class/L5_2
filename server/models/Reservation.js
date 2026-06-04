import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
    ReservationId: { type: String, required: true, unique: true },
    NationalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true }, // FK from Customer
    PlateNumber: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true }, // FK from Vehicle
    ReservDate: { type: Date, default: Date.now },
    StartDate: { type: Date, required: true },
    EndDate: { type: Date, required: true },
    ReservStatus: { type: String, required: true },
    RentalDate: { type: Date },
    ReturnDate: { type: Date },
    RentalFee: { type: Number, required: true },
    RentalStatus: { type: String, required: true }
});

export default mongoose.model("Reservation", reservationSchema);