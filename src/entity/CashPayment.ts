import Payment from "./Payment";

export default class CashPayment implements Payment {
  type: string = "cash";
  amount: number;
  constructor(amount: number) {
    this.amount = amount;
  }
  pay(price: number): void {
    if (this.amount < price) {
      throw new Error("Insufficient amount");
    }
    this.amount -= price;
    console.log(`Paid ${price}. New amount: ${this.amount}`);
  }
}
