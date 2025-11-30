import Renter from "./Renter";
import Payment from "./Payment";

export default class Enterprise extends Renter {
  nif: string;
  stat: string;

  constructor(name: string, paymentMethod: Payment, nif: string, stat: string) {
    super(name, paymentMethod);
    this.nif = nif;
    this.stat = stat;
    this.type = "enterprise";
  }
}
