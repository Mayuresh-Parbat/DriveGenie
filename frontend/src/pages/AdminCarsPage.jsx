import { useState } from "react";
import {
  createCar,
  deleteCar,
  updateCar,
} from "../services/carService";
import { useCars } from "../context/CarsContext";

const emptyForm = {
  name: "",
  category: "SUV",
  price: "",
  priceInCrores: "",
  fuel: "Petrol",
  seatingCapacity: "5",
  topSpeed: "",
  horsepower: "",
  rating: "4.5",
  image: "",
  description: "",
};
