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
