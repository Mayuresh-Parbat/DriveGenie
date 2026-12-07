import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarsContext";

function TrendingCars() {
  const navigate = useNavigate();
  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const trendingCars = [...cars]
    .sort((firstCar, secondCar) => secondCar.rating - firstCar.rating)
    .slice(0, 3);

  return (
