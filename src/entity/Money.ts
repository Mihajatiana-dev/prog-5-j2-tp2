import Rentable from "./Rentable";

export default class Money extends Rentable {
  currency: string;

  constructor(name: string, pricePerHour: number, currency: string) {
    super(name, pricePerHour);
    this.type = "money";
    this.currency = currency;
  }
}
