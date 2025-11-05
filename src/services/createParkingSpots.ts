import { ParkingSpot, ParkingSpotSize } from "../models/ParkingSpot.js";

export function createParkingSpotsForFloor(
  floorNumber: number,
  spotsCount: number
): ParkingSpot[] {
  const spots: ParkingSpot[] = [];
  for (let i = 1; i <= spotsCount; i++) {
    const id = `${floorNumber}-${i}`;
    let size: ParkingSpotSize;
    if (i <= 5) {
      size = ParkingSpotSize.Small;
    } else if (i <= 15) {
      size = ParkingSpotSize.Medium;
    } else {
      size = ParkingSpotSize.Large;
    }
    spots.push(new ParkingSpot(id, size));
  }
  return spots;
}
