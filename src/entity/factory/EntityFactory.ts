import CashPayment from "../CashPayment";
import Account from "../Account";
import Person from "../Person";
import Association from "../Association";
import Enterprise from "../Enterprise";
import Bike from "../Bike";
import Car from "../Car";
import Computer from "../Computer";
import House from "../House";
import Money from "../Money";
import Rentable from "../Rentable";
import Renter from "../Renter";
import Payment from "../Payment";

export class PaymentFactory {
  static create(type: string, data: any): Payment {
    switch (type) {
      case "cash":
        return new CashPayment(data.amount);
      case "account":
        return new Account(data.agency, data.owner, data.balance, data.feeRate);
      default:
        throw new Error(`Type de paiement inconnu: ${type}`);
    }
  }
}

export class RenterFactory {
  static create(type: string, data: any, payment: Payment): Renter {
    switch (type) {
      case "person":
        return new Person(data.name, payment, data.age, data.gender);
      case "association":
        return new Association(data.name, payment, data.membersCount);
      case "enterprise":
        return new Enterprise(data.name, payment, data.nif, data.stat);
      default:
        throw new Error(`Type de locataire inconnu: ${type}`);
    }
  }
}

export class RentableFactory {
  static create(type: string, data: any): Rentable {
    switch (type) {
      case "bike":
        return new Bike(data.name, data.pricePerHour, data.brand);
      case "car":
        return new Car(data.name, data.pricePerHour, data.brand, data.model);
      case "computer":
        return new Computer(data.name, data.pricePerHour, data.brand, data.ram);
      case "house":
        return new House(
          data.name,
          data.pricePerHour,
          data.address,
          data.rooms
        );
      case "money":
        return new Money(data.name, data.pricePerHour, data.currency);
      default:
        throw new Error(`Type d'objet inconnu: ${type}`);
    }
  }
}
