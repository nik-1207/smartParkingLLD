import { ParkingFloor, FloorStatus } from './ParkingFloor.js';
import { Vehicle } from './Vehicle.js';
import { ParkingSpot } from './ParkingSpot.js';

export class ParkingLot {
  private floors: ParkingFloor[];

  constructor(floors: ParkingFloor[]) {
    this.floors = floors;
  }

  addFloor(floor: ParkingFloor): void {
    this.floors.push(floor);
  }

  allocateSpot(vehicle: Vehicle): ParkingSpot | null {
    for (const floor of this.floors) {
      if (floor.getStatus() === FloorStatus.Active) {
        const spot = floor.allocateSpot(vehicle);
        if (spot) {
          return spot;
        }
      }
    }
    return null; 
  }

  freeSpot(floorNumber: number, spotId: string): boolean {
    const floor = this.floors.find(f => f.getFloorNumber() === floorNumber);
    if (floor && floor.getStatus() === FloorStatus.Active) {
      return floor.freeSpotById(spotId);
    }
    return false;
  }

  getTotalAvailableSpots(): number {
    return this.floors.reduce(
      (total, floor) =>
        floor.getStatus() === FloorStatus.Active
          ? total + floor.getAvailableSpotsCount()
          : total,
      0
    );
  }

  getFloors(): ParkingFloor[] {
    return this.floors;
  }
}
