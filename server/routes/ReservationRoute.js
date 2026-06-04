import express from 'express';
import {
  insertReservation,
  getAllReservations,
  getReservationById,
  updateReservation,
  deleteReservation
} from '../controllers/ReservationCont.js';

const reservationRoute = express.Router();

reservationRoute.post('/reservation', insertReservation);
reservationRoute.get('/reservations', getAllReservations);
reservationRoute.get('/reservation/:id', getReservationById);
reservationRoute.put('/reservation/:id', updateReservation);
reservationRoute.delete('/reservation/:id', deleteReservation);

export default reservationRoute;
