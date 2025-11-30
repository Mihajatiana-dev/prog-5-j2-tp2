import Rentable from "./Rentable";

export default class House extends Rentable {
  address: string;
  rooms: number;

  constructor(
    name: string,
    pricePerHour: number,
    address: string,
    rooms: number
  ) {
    super(name, pricePerHour);
    this.type = "house";
    this.address = address;
    this.rooms = rooms;
  }
}
