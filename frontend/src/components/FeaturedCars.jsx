import { useEffect, useState } from "react";
import { FaGasPump, FaUsers } from "react-icons/fa";
import { getCars } from "../services/carService";

const categories = ["All", "SUV", "Sedan", "Coupe", "Electric"];

function FeaturedCars({
  favorites,
  compareCars,
  onToggleFavorite,
  onCompare,
  onViewDetails,
}) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [fuelType, setFuelType] = useState("All");
  const [budget, setBudget] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  const loadCars = async () => {
    try {
      setLoading(true);
      setServerError("");

      const databaseCars = await getCars();

      setCars(databaseCars);
    } catch (error) {
      setServerError(
        "DriveGenie could not connect to the car database. Please make sure the backend server is running."
      );
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCars();
  }, []);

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

