import Rentable from "./Rentable";

export default class Bike extends Rentable {
  brand: string;

  constructor(name: string, pricePerHour: number, brand: string) {
    super(name, pricePerHour);
    this.type = "bike";
    this.brand = brand;
  }
}
