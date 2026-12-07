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
      
      {!loadingCars && carsError && (
        <div className="empty-state">
          <h3>Recommendations unavailable</h3>
          <p>{carsError}</p>

          <button
            type="button"
            className="reset-filter-btn"
            onClick={refreshCars}
          >
            Try Again
          </button>
        </div>
      )}

      {!loadingCars && !carsError && (
        <>
          <div className="recommendation-box">
            <div className="recommendation-grid">
              <div className="input-group">
                <label>Maximum Budget (Cr)</label>

                <select
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                >
                  <option value="">Select Budget</option>
                  <option value="2">Up to ₹2 Cr</option>
                  <option value="5">Up to ₹5 Cr</option>
                  <option value="10">Up to ₹10 Cr</option>
                </select>
              </div>
              
              <div className="input-group">
                <label>Fuel Type</label>

                <select
                  value={fuelType}
                  onChange={(event) => setFuelType(event.target.value)}
                >
                  <option value="">Any</option>
                  <option value="Petrol">Petrol</option>
                  <option value="Electric">Electric</option>
                  <option value="Luxury">Luxury</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              className="recommend-btn"
              onClick={recommendCars}
            >
              Find My Cars
            </button>
          </div>

          {hasSearched && recommendedCars.length === 0 && (
            <div className="empty-state">
              <h3>No matching cars found</h3>
              <p>Try selecting a higher budget or another fuel type.</p>
            </div>
          )}
          
          {recommendedCars.length > 0 && (
            <div className="recommend-grid">
              {recommendedCars.map((car) => (
                <article className="recommend-card" key={car.id}>
                  <img src={car.image} alt={car.name} />

                  <div className="recommend-info">
                    <p className="car-category">{car.category}</p>
                    <h3>{car.name}</h3>
                    <h2>{car.price}</h2>
                    <p>{car.fuel}</p>

                    <button
                      type="button"
                      className="view-btn"
                      onClick={() => navigate(`/cars/${car.id}`)}
                    >
                      View Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default Recommendation;
          


