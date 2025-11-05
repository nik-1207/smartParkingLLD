import { Vehicle, VehicleSize } from './Vehicle.js';

export enum ParkingSpotSize {
  Small,  
  Medium,  
  Large,   
}

export enum ParkingSpotStatus {
  Available,
  Occupied,
}

export class ParkingSpot {
  private readonly id: string;
  private readonly size: ParkingSpotSize;
  private status: ParkingSpotStatus;
  private currentVehicle: Vehicle | null;

  constructor(id: string, size: ParkingSpotSize) {
    this.id = id;
    this.size = size;
    this.status = ParkingSpotStatus.Available;
    this.currentVehicle = null;
  }

  getId(): string {
    return this.id;
  }

  getSize(): ParkingSpotSize {
    return this.size;
  }

  getStatus(): ParkingSpotStatus {
    return this.status;
  }

  isAvailable(): boolean {
    return this.status === ParkingSpotStatus.Available;
  }

  canFitVehicle(vehicle: Vehicle): boolean {
    const vehicleSize = vehicle.getSize();
    switch (vehicleSize) {
      case VehicleSize.Motorcycle:
        return true;
      case VehicleSize.Car:
        return this.size === ParkingSpotSize.Medium || this.size === ParkingSpotSize.Large;
      case VehicleSize.Bus:
        return this.size === ParkingSpotSize.Large;
      default:
        return false;
    }
  }

  assignVehicle(vehicle: Vehicle): boolean {
    if (this.isAvailable() && this.canFitVehicle(vehicle)) {
      this.currentVehicle = vehicle;
      this.status = ParkingSpotStatus.Occupied;
      return true;
    }
    return false;
  }

  freeSpot(): void {
    this.currentVehicle = null;
    this.status = ParkingSpotStatus.Available;
  }

  getCurrentVehicle(): Vehicle | null {
    return this.currentVehicle;
  }
}
