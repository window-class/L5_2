import express from 'express';
import {
  insertVehicle,
  getAllVehicles,
  getVehicleById,
  updateVehicle,
  deleteVehicle
} from '../controllers/VehicleCont.js';

const vehicleRoute = express.Router();

vehicleRoute.post('/vehicle', insertVehicle);
vehicleRoute.get('/vehicles', getAllVehicles);
vehicleRoute.get('/vehicle/:id', getVehicleById);
vehicleRoute.put('/vehicle/:id', updateVehicle);
vehicleRoute.delete('/vehicle/:id', deleteVehicle);

export default vehicleRoute;
