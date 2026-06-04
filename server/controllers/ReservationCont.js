import Reservation from "../models/Reservation.js";

export const insertReservation = async (req, res) => {
    try {
        const newReservation = new Reservation(req.body);
        const { ReservationId } = newReservation;
        const reservationExist = await Reservation.findOne({ ReservationId });
        if (reservationExist) {
            return res.status(400).json({ msg: "Reservation with this ID already exists" });
        }
        const savedReservation = await newReservation.save();
        res.status(201).json(savedReservation);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getAllReservations = async (req, res) => {
    try {
        const list = await Reservation.find()
            .populate('NationalId', 'NationalId FullName') // Populate Customer details
            .populate('PlateNumber', 'PlateNumber Brand Model'); // Populate Vehicle details
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const getReservationById = async (req, res) => {
    try {
        const { id } = req.params;
        const found = await Reservation.findById(id);
        if (!found) {
            return res.status(404).json({ msg: "Reservation not found" });
        }
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const deleteReservation = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Reservation.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ msg: "Nothing to delete" });
        }
        res.status(200).json({ msg: "Reservation deleted successfully" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}

export const updateReservation = async (req, res) => {
    try {
        const { id } = req.params;
        const updated = await Reservation.findByIdAndUpdate(id, req.body, { new: true });
        if (!updated) {
            return res.status(404).json({ msg: "Nothing to update" })
        }
        res.status(201).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
}
