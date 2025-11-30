import Renter from "./Renter";
import Payment from "./Payment";

export default class Association extends Renter {
  membersCount: number;

  constructor(name: string, paymentMethod: Payment, membersCount: number) {
    super(name, paymentMethod);
    this.membersCount = membersCount;
    this.type = "association";
  }
}
