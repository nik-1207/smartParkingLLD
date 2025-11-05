import express from "express";
import dotenv from 'dotenv';
import http from "http";
import { ParkingLot } from "./models/ParkingLot.js";
import { BasicFeeCalculator } from "./services/FeeCalculator.js";
import { ParkingService } from "./services/ParkingService.js";
import { ParkingFloor, FloorStatus } from "./models/ParkingFloor.js";
import parkingRoutes from './routes/parkingRoutes.js';
import { initializeSocket } from "./config/socket.js";  
import { createParkingSpotsForFloor } from "./services/createParkingSpots.js";

dotenv.config();

const app = express();
const server = http.createServer(app);
app.use(express.json());

const io = initializeSocket(server);

app.use((req, res, next) => {
  const apiKey = req.header('x-api-key');
  if (!apiKey || apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
});


const floor1Spots = createParkingSpotsForFloor(1, 20);
const floor2Spots = createParkingSpotsForFloor(2, 25);
const floor1 = new ParkingFloor(1, floor1Spots, FloorStatus.Active);
const floor2 = new ParkingFloor(2, floor2Spots, FloorStatus.Active);
const parkingLot = new ParkingLot([floor1, floor2]);

const feeCalculator = new BasicFeeCalculator();
export const parkingService = new ParkingService(parkingLot, feeCalculator, io);

app.use('/api/parking', parkingRoutes);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
