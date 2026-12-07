import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarsContext";

function TrendingCars() {
  const navigate = useNavigate();
  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const trendingCars = [...cars]
    .sort((firstCar, secondCar) => secondCar.rating - firstCar.rating)
    .slice(0, 3);

  return (
        <section className="trending">
      <div className="section-header">
        <h2>🔥 Trending This Week</h2>
        <p>Top-rated luxury cars on DriveGenie.</p>
      </div>

      {loadingCars && (
        <div className="empty-state">
          <h3>Loading trending cars...</h3>
          <p>DriveGenie is retrieving the latest inventory.</p>
        </div>
      )}

      {!loadingCars && carsError && (
        <div className="empty-state">
          <h3>Trending cars unavailable</h3>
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
        <div className="trending-grid">
          {trendingCars.map((car, index) => (
            <button
              type="button"
              className="trending-card"
              key={car.id}
              onClick={() => navigate(`/cars/${car.id}`)}
            >
              <div className="trending-badge">#{index + 1}</div>

              <img src={car.image} alt={car.name} />

              <div className="trending-info">
                <p className="car-category">{car.category}</p>
                <h3>{car.name}</h3>
                <h2>{car.price}</h2>
                <p>⭐ {car.rating} / 5.0</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default TrendingCars;

