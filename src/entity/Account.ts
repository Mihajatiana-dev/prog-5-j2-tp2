import Payment from "./Payment";

export default class Account implements Payment {
  type: string = "account";
  agency: string;
  owner: string;
  balance: number;
  feeRate: number;

  constructor(agency: string, owner: string, balance: number, feeRate: number) {
    this.agency = agency;
    this.owner = owner;
    this.balance = balance;
    this.feeRate = feeRate;
  }

  pay(price: number): void {
    const total = price * (1 + this.feeRate);
    if (this.balance < total) {
      throw new Error("Insufficient balance");
    }
    this.balance -= total;
    console.log(`Paid ${price}. New balance: ${this.balance}`);
  }
}
