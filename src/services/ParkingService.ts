import { ParkingLot } from "../models/ParkingLot.js";
import { ParkingTicket } from "../models/ParkingTicket.js";
import { Vehicle } from "../models/Vehicle.js";
import type { IFeeCalculator } from "./FeeCalculator.js";
import { v4 as uuidv4 } from "uuid"; 
import type { Server as SocketIOServer } from "socket.io";

export class ParkingService {
  private parkingLot: ParkingLot;
  private feeCalculator: IFeeCalculator;
  private activeTickets: Map<string, ParkingTicket>;
  private io: SocketIOServer;

  constructor(
    parkingLot: ParkingLot,
    feeCalculator: IFeeCalculator,
    io: SocketIOServer
  ) {
    this.parkingLot = parkingLot;
    this.feeCalculator = feeCalculator;
    this.activeTickets = new Map();
    this.io = io;
  }

  private emitWithLog(event: string, payload: unknown): void {
    console.log(`Emitting event '${event}':`, payload);
    this.io.emit(event, payload);
  }

  private emitAvailabilityUpdate() {
    const totalAvailable = this.parkingLot.getTotalAvailableSpots();
    const floors = this.parkingLot.getFloors().map((floor) => ({
      floorNumber: floor.getFloorNumber(),
      availableSpots: floor.getAvailableSpotsCount(),
    }));

    this.emitWithLog("availabilityUpdate", {
      totalAvailable,
      floors,
      timestamp: new Date().toISOString(),
    });
  }

  checkIn(vehicle: Vehicle): ParkingTicket | null {
    const spot = this.parkingLot.allocateSpot(vehicle);
    if (!spot) return null;

    const ticketId = uuidv4();
    const ticket = new ParkingTicket(ticketId, vehicle, spot);
    this.activeTickets.set(ticketId, ticket);

    this.emitWithLog("spotAllocated", {
      floor: spot.getId().split("-")[0],
      spotId: spot.getId(),
      status: "occupied",
    });

    this.emitAvailabilityUpdate();

    return ticket;
  }

  checkOut(ticketId: string): number | null {
    const ticket = this.activeTickets.get(ticketId);
    if (!ticket || !ticket.isActive()) return null;

    ticket.markExit();

    const spot = ticket.getParkingSpot();
    const floorNumber = Number(spot.getId().split("-")[0]);
    this.parkingLot.freeSpot(floorNumber, spot.getId());

    this.emitWithLog("spotFreed", {
      floor: floorNumber.toString(),
      spotId: spot.getId(),
      status: "available",
    });

    this.emitAvailabilityUpdate();

    const duration = ticket.getParkingDuration();
    const vehicleSize = ticket.getVehicle().getSize();

    const fee = this.feeCalculator.calculateFee(vehicleSize, duration);
    this.activeTickets.delete(ticketId);

    return fee;
  }

  getActiveTicketsCount(): number {
    return this.activeTickets.size;
  }

  getTicket(ticketId: string): ParkingTicket | undefined {
    return this.activeTickets.get(ticketId);
  }

  startAvailabilityBroadcast(interval: number = 5000): void {
    setInterval(() => {
      this.emitAvailabilityUpdate();
    }, interval);
  }
}
