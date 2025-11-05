export enum VehicleSize {
  Motorcycle,
  Car,
  Bus,
}

export abstract class Vehicle {
  private readonly licensePlate: string;
  private readonly size: VehicleSize;

  constructor(licensePlate: string, size: VehicleSize) {
    this.licensePlate = licensePlate;
    this.size = size;
  }

  getLicensePlate(): string {
    return this.licensePlate;
  }

  getSize(): VehicleSize {
    return this.size;
  }
}

export class Motorcycle extends Vehicle {
  constructor(licensePlate: string) {
    super(licensePlate, VehicleSize.Motorcycle);
  }
}

export class Car extends Vehicle {
  constructor(licensePlate: string) {
    super(licensePlate, VehicleSize.Car);
  }
}

export class Bus extends Vehicle {
  constructor(licensePlate: string) {
    super(licensePlate, VehicleSize.Bus);
  }
}
