import Rentable from "../entity/Rentable";
import Rental from "../entity/Rental";
import Renter from "../entity/Renter";
import { AppError, DatabaseError, ValidationError } from "../errors/AppErrors";
import RentalManager from "../manager/RentalManager";

export default class RentalService {
  static rent(
    renter: Renter,
    rentalItem: Rentable,
    startDate: Date,
    endDate: Date
  ): Rental {
    try {
      if (startDate >= endDate) {
        throw new ValidationError("The end date must be after the start date");
      }

      const rental = renter.rent(rentalItem, startDate, endDate);
      RentalManager.save(rental);
      return rental;
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      if (
        error instanceof Error &&
        (error.message.includes("Insufficient balance") ||
          error.message.includes("Insufficient amount"))
      ) {
        throw new ValidationError(
          "Solde insuffisant pour effectuer la location"
        );
      }

      console.error("Error in rental service:", error);
      throw new DatabaseError("Erreur lors de la Error during rental");
    }
  }

  static getAllRentals(): Rental[] {
    try {
      return RentalManager.getAll();
    } catch (error) {
      console.error("Error getting rentals:", error);
      throw new DatabaseError("Error retrieving rentals");
    }
  }
}
