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

function AdminCarsPage() {
  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const [formData, setFormData] = useState(emptyForm);
  const [editingCarId, setEditingCarId] = useState(null);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deletingCarId, setDeletingCarId] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };
