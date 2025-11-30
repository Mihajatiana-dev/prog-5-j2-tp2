import Rentable from "./Rentable";
import Renter from "./Renter";

export default class Rental {
  rentalItem: Rentable;
  renter: Renter;
  startDate: Date;
  endDate: Date;

  constructor(
    rentalItem: Rentable,
    renter: Renter,
    startDate: Date,
    endDate: Date
  ) {
    this.rentalItem = rentalItem;
    this.renter = renter;
    this.startDate = startDate;
    this.endDate = endDate;
  }
}
