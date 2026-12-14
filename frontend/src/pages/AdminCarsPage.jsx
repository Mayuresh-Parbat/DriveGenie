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
  
  const resetForm = () => {
    setFormData(emptyForm);
    setEditingCarId(null);
    setStatus("");
    setStatusType("");
  };

  const startEdit = (car) => {
    setEditingCarId(car.id);

    setFormData({
      name: car.name,
      category: car.category,
      price: car.price,
      priceInCrores: String(car.priceInCrores),
      fuel: car.fuel,
      seatingCapacity: String(car.seatingCapacity),
      topSpeed: car.topSpeed,
      horsepower: car.horsepower,
      rating: String(car.rating),
      image: car.image,
      description: car.description || "",
    });

