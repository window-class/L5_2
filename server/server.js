import express from "express";
import cors from 'cors';
import mongoose from "mongoose";
import dotenv from 'dotenv';

import vehicleRoute from "./routes/VehicleRoute.js";
import reservationRoute from "./routes/ReservationRoute.js";
import customerRoute from "./routes/CustomerRoute.js";

import reportRoute from "./routes/report.js";

import authRoutes from './routes/auth.js'; 

const app = express();

app.use(express.json());
app.use(cors());
dotenv.config();

app.use("/api", vehicleRoute);
app.use("/api", reservationRoute);
app.use("/api", customerRoute);
app.use("/api", reportRoute);

app.use('/api/auth', authRoutes); 

const PORT = process.env.PORT || 8080;
const MONGO = process.env.MONGO;

mongoose.connect(MONGO)
    .then(() => {
        console.log("Database connected on path:", MONGO);
        app.listen(PORT, () => {
            console.log("Server runs on: ", PORT);
        })
    })
    .catch((error) => {
        console.log("Failed to connect or server crashed:", error);
    });