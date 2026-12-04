import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaGasPump, FaUsers } from "react-icons/fa";
import { useCars } from "../context/CarsContext";

function CategoryPage({
  favorites,
  compareCars,
  onToggleFavorite,
  onCompare,
  onViewDetails,
}) {
  const { categoryName } = useParams();
  const navigate = useNavigate();

  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const [sortBy, setSortBy] = useState("recommended");

  const category = decodeURIComponent(categoryName || "");

  const categoryCars = useMemo(() => {
    return cars.filter((car) => car.category === category);
  }, [cars, category]);

  const sortedCars = useMemo(() => {
    const carsToSort = [...categoryCars];

    if (sortBy === "low-to-high") {
      return carsToSort.sort(
        (firstCar, secondCar) =>
          firstCar.priceInCrores - secondCar.priceInCrores
      );
    }

    if (sortBy === "high-to-low") {
      return carsToSort.sort(
        (firstCar, secondCar) =>
          secondCar.priceInCrores - firstCar.priceInCrores
      );
    }

    if (sortBy === "rating") {
      return carsToSort.sort(
        (firstCar, secondCar) => secondCar.rating - firstCar.rating
      );
    }

    return carsToSort.sort(
      (firstCar, secondCar) => secondCar.rating - firstCar.rating
    );
  }, [categoryCars, sortBy]);
  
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

  return (
    <main className="featured">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <div className="section-header">
        <h2>{category} Cars</h2>
        <p>
          Explore premium {category.toLowerCase()} cars from the DriveGenie
          database.
        </p>
      </div>
