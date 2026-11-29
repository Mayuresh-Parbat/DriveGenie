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
