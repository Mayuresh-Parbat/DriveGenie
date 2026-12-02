import { useState } from "react";
import { FaGasPump, FaUsers } from "react-icons/fa";
import { useCars } from "../context/CarsContext";

const categories = ["All", "SUV", "Sedan", "Coupe", "Electric"];

function FeaturedCars({
  favorites,
  compareCars,
  onToggleFavorite,
  onCompare,
  onViewDetails,
}) {
  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [budget, setBudget] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const getNumericPrice = (car) => {
    if (car.priceInCrores) {
      return Number(car.priceInCrores);
    }

    return Number.parseFloat(car.price.replace(/[₹Cr\s]/g, ""));
  };

  const filteredCars = cars
    .filter((car) => {
      const searchMatch = car.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch =
        category === "All" || car.category === category;

      const fuelMatch = fuelType === "All" || car.fuel === fuelType;

      const budgetMatch =
        budget === "All" || getNumericPrice(car) <= Number(budget);

      return searchMatch && categoryMatch && fuelMatch && budgetMatch;
    })
    .sort((firstCar, secondCar) => {
      if (sortBy === "low-to-high") {
        return getNumericPrice(firstCar) - getNumericPrice(secondCar);
      }

      if (sortBy === "high-to-low") {
        return getNumericPrice(secondCar) - getNumericPrice(firstCar);
      }

      return 0;
    });

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setFuelType("All");
    setBudget("All");
    setSortBy("default");
  };

  const copyDetails = (car) => {
    navigator.clipboard.writeText(
      `Car: ${car.name}
Category: ${car.category}
Price: ${car.price}
Fuel: ${car.fuel}
Seats: ${car.seats}`
    );

    alert("Car details copied!");
  };
