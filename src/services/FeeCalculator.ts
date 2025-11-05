import { VehicleSize } from '../models/Vehicle.js';

export interface IFeeCalculator {
  calculateFee(vehicleSize: VehicleSize, durationMillis: number): number;
}

export class BasicFeeCalculator implements IFeeCalculator {
  private ratesPerHour: Map<VehicleSize, number> = new Map([
    [VehicleSize.Motorcycle, 10], 
    [VehicleSize.Car, 20],
    [VehicleSize.Bus, 50],
  ]);

  calculateFee(vehicleSize: VehicleSize, durationMillis: number): number {
    const rate = this.ratesPerHour.get(vehicleSize) || 0;
    const hours = Math.ceil(durationMillis / (1000 * 60 * 60)); 
    return rate * hours;
  }
}
