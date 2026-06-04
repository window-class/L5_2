import Reservation from "../models/Reservation.js";

export const insertReservation = async (req, res) => {
    try {
        const newRes = new Reservation(req.body);
        const resExist = await Reservation.findOne({ ReservationId: newRes.ReservationId });
        if (resExist) return res.status(400).json({ msg: "Reservation ID already exists" });
        const saved = await newRes.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getAllReservations = async (req, res) => {
    try {
        const list = await Reservation.find();
        res.status(200).json(list);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const getReservationById = async (req, res) => {
    try {
        const found = await Reservation.findById(req.params.id);
        if (!found) return res.status(404).json({ msg: "Reservation not found" });
        res.status(200).json(found);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const updateReservation = async (req, res) => {
    try {
        const updated = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(201).json(updated);
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};

export const deleteReservation = async (req, res) => {
    try {
        await Reservation.findByIdAndDelete(req.params.id);
        res.status(200).json({ msg: "Reservation deleted" });
    } catch (error) {
        res.status(500).json({ errMsg: error.message });
    }
};