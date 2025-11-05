import type { Request, Response } from "express";
import { Motorcycle, Car, Bus } from "../models/Vehicle.js";
import { parkingService } from "../app.js";

export const vehicleCheckIn = async (req: Request, res: Response) => {
  const { licensePlate, vehicleType } = req.body;

  if (!licensePlate || !vehicleType) {
    return res
      .status(400)
      .json({ error: "licensePlate and vehicleType required" });
  }

  let vehicle;
  switch (vehicleType.toLowerCase()) {
    case "motorcycle":
      vehicle = new Motorcycle(licensePlate);
      break;
    case "car":
      vehicle = new Car(licensePlate);
      break;
    case "bus":
      vehicle = new Bus(licensePlate);
      break;
    default:
      return res.status(400).json({ error: "Invalid vehicleType" });
  }

  const ticket = parkingService.checkIn(vehicle);

  if (!ticket) {
    return res.status(503).json({ error: "No parking spots available" });
  }

  return res.status(200).json({
    ticketId: ticket.getTicketId(),
    spotId: ticket.getParkingSpot().getId(),
    entryTime: ticket.getEntryTime(),
  });
};

export const vehicleCheckout = async (req: Request, res: Response) => {
  const { ticketId } = req.body;

  if (!ticketId) {
    return res.status(400).json({ error: "ticketId required" });
  }

  const fee = parkingService.checkOut(ticketId);

  if (fee === null) {
    return res.status(400).json({ error: "Invalid or expired ticket" });
  }

  return res.status(200).json({ fee });
};
