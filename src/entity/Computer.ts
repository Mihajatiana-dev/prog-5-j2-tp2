import Rentable from "./Rentable";

export default class Computer extends Rentable {
  brand: string;
  ram: number;

  constructor(name: string, pricePerHour: number, brand: string, ram: number) {
    super(name, pricePerHour);
    this.type = "computer";
    this.brand = brand;
    this.ram = ram;
  }
}
