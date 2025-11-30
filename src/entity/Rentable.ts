export default class Rentable {
  type: string = "generic";
  name: string;
  pricePerHour: number;

  constructor(name: string, pricePerHour: number) {
    this.name = name;
    this.pricePerHour = pricePerHour;
  }
}
