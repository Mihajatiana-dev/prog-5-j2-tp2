import { Request, Response, Router } from "express";
import RentalService from "../service/RentalService";
import {
  PaymentFactory,
  RenterFactory,
  RentableFactory,
} from "../entity/factory/EntityFactory";
import { DatabaseError, ValidationError } from "../errors/AppErrors";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  const rentals = RentalService.getAllRentals();
  res.json(rentals);
});

router.post("/rent", (req: Request, res: Response) => {
  const {
    renterType,
    renterData,
    paymentType,
    paymentData,
    itemType,
    itemData,
    startDate,
    endDate,
  } = req.body;

  try {
    const payment = PaymentFactory.create(paymentType, paymentData);
    const renter = RenterFactory.create(renterType, renterData, payment);
    const item = RentableFactory.create(itemType, itemData);

    const rental = RentalService.rent(
      renter,
      item,
      new Date(startDate),
      new Date(endDate)
    );

    res.json({
      success: true,
      rental: rental,
      message: `${renterType} "${renterData.name}" a loué ${itemType} "${itemData.name}"`,
    });
  } catch (err: any) {
    if (err instanceof ValidationError) {
      return res.status(400).json({ error: err.message });
    }
    if (err instanceof DatabaseError) {
      return res.status(500).json({ error: "Erreur interne du serveur" });
    }

    console.error("Unexpected error:", err);
    res.status(500).json({ error: "Erreur interne du serveur" });
  }
});

export default router;
