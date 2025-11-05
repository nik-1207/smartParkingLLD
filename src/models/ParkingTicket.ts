import { Vehicle } from './Vehicle.js';
import { ParkingSpot } from './ParkingSpot.js';

export class ParkingTicket {
  private readonly ticketId: string;
  private readonly vehicle: Vehicle;
  private readonly parkingSpot: ParkingSpot;
  private readonly entryTime: Date;
  private exitTime: Date | null;

  constructor(ticketId: string, vehicle: Vehicle, parkingSpot: ParkingSpot) {
    this.ticketId = ticketId;
    this.vehicle = vehicle;
    this.parkingSpot = parkingSpot;
    this.entryTime = new Date();
    this.exitTime = null;
  }

  getTicketId(): string {
    return this.ticketId;
  }

  getVehicle(): Vehicle {
    return this.vehicle;
  }

  getParkingSpot(): ParkingSpot {
    return this.parkingSpot;
  }

  getEntryTime(): Date {
    return this.entryTime;
  }

  getExitTime(): Date | null {
    return this.exitTime;
  }

  markExit(): void {
    this.exitTime = new Date();
  }

  getParkingDuration(): number {
    if (this.exitTime) {
      return this.exitTime.getTime() - this.entryTime.getTime();
    }
    return new Date().getTime() - this.entryTime.getTime();
  }

  isActive(): boolean {
    return this.exitTime === null;
  }
}
