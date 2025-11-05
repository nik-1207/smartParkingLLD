import {
  ParkingSpot,
  ParkingSpotSize,
  ParkingSpotStatus,
} from "./ParkingSpot.js";
import { Vehicle, VehicleSize } from "./Vehicle.js";

export enum FloorStatus {
  Active,
  UnderMaintenance,
  Closed,
}
export class ParkingFloor {
  private readonly floorNumber: number;
  private parkingSpots: ParkingSpot[];
  private status: FloorStatus;

  constructor(
    floorNumber: number,
    spots: ParkingSpot[],
    status: FloorStatus = FloorStatus.Active
  ) {
    this.floorNumber = floorNumber;
    this.parkingSpots = spots;
    this.status = status;
  }

  getStatus(): FloorStatus {
    return this.status;
  }

  setStatus(newStatus: FloorStatus): void {
    this.status = newStatus;
  }

  isAvailable(): boolean {
    return this.status === FloorStatus.Active;
  }

  allocateSpot(vehicle: Vehicle): ParkingSpot | null {
    if (!this.isAvailable()) {
      return null; 
    }
    for (const spot of this.parkingSpots) {
      if (spot.isAvailable() && spot.canFitVehicle(vehicle)) {
        if (spot.assignVehicle(vehicle)) {
          return spot;
        }
      }
    }
    return null;
  }

  freeSpotById(spotId: string): boolean {
    const spot = this.parkingSpots.find((s) => s.getId() === spotId);
    if (spot && spot.getStatus() === ParkingSpotStatus.Occupied) {
      spot.freeSpot();
      return true;
    }
    return false;
  }

  getParkingSpots(): ParkingSpot[] {
    return this.parkingSpots;
  }
  getFloorNumber(): number {
    return this.floorNumber;
  }
  getAvailableSpotsCount(): number {
    return this.parkingSpots.filter((spot) => spot.isAvailable()).length;
  }
}
