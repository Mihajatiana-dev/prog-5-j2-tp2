import express from "express";
import rentalController from "./controller/RentalController";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/rentals", rentalController);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
