import Rental from "./Rental";
import Rentable from "./Rentable";
import Payment from "./Payment";

export default abstract class Renter {
  type: string = "generic";
  name: string;
  paymentMethod: Payment;

  constructor(name: string, paymentMethod: Payment) {
    this.name = name;
    this.paymentMethod = paymentMethod;
  }

  rent(rentalItem: Rentable, startDate: Date, endDate: Date): Rental {
    const durationHours =
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60);

    if (durationHours <= 0) {
      throw new Error("End date must be after start date");
    }

    const totalPrice = rentalItem.pricePerHour * durationHours;

    this.paymentMethod.pay(totalPrice);

    const newRent = new Rental(rentalItem, this, startDate, endDate);

    console.log(`Your rent of ${rentalItem.name} is successful`);

    return newRent;
  }
}
