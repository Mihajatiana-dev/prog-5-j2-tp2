import Rentable from "./Rentable";

export default class Car extends Rentable {
  brand: string;
  model: string;

  constructor(
    name: string,
    pricePerHour: number,
    brand: string,
    model: string
  ) {
    super(name, pricePerHour);
    this.type = "car";
    this.brand = brand;
    this.model = model;
  }
}
