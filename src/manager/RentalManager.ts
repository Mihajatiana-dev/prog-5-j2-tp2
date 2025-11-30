import fs from "fs";
import path from "path";
import Rental from "../entity/Rental";

const rentalsFile = path.join(process.cwd(), "src", "data", "rentals.json");

export default class RentalManager {
  static getAll(): Rental[] {
    try {
      if (!fs.existsSync(rentalsFile)) {
        return [];
      }

      const data = fs.readFileSync(rentalsFile, "utf-8");
      if (!data.trim()) return [];

      return JSON.parse(data);
    } catch (error) {
      console.error("Error reading rentals:", error);
      throw new Error("DATABASE_READ_ERROR");
    }
  }

  static save(rental: Rental): void {
    try {
      const rentals = this.getAll();
      rentals.push(rental);

      const dataDir = path.dirname(rentalsFile);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }

      fs.writeFileSync(rentalsFile, JSON.stringify(rentals, null, 2));
    } catch (error) {
      console.error("Error saving rental:", error);
      throw new Error("DATABASE_SAVE_ERROR");
    }
  }
}
