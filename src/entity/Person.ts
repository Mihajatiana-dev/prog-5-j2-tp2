import Renter from "./Renter";
import Payment from "./Payment";

export default class Person extends Renter {
  age: number;
  gender: string;

  constructor(
    name: string,
    paymentMethod: Payment,
    age: number,
    gender: string
  ) {
    super(name, paymentMethod);
    this.age = age;
    this.gender = gender;
    this.type = "person";
  }
}
