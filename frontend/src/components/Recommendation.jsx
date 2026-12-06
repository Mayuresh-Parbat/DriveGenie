import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarsContext";

function Recommendation() {
  const navigate = useNavigate();
  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const [budget, setBudget] = useState("");
  const [fuelType, setFuelType] = useState("");
  const [recommendedCars, setRecommendedCars] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const recommendCars = () => {
    const matches = cars.filter((car) => {
      const budgetMatch =
        !budget || Number(car.priceInCrores) <= Number(budget);

      const fuelMatch =
        !fuelType ||
        car.fuel.toLowerCase() === fuelType.toLowerCase();

      return budgetMatch && fuelMatch;
    });

    setRecommendedCars(matches);
    setHasSearched(true);
  };

  return (
    <section className="recommendation" id="recommendation">
      <div className="recommendation-header">
        <h2>🤖 Smart Car Recommendation</h2>
        <p>Find suitable DriveGenie cars based on your preferences.</p>
      </div>

      {loadingCars && (
        <div className="empty-state">
          <h3>Loading recommendations...</h3>
          <p>DriveGenie is retrieving cars from the database.</p>
        </div>
      )}
