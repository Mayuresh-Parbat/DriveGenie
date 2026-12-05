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
      
      {!loadingCars && !carsError && (
        <div className="filter-panel">
          <div className="filter-controls">
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              className="filter-select"
            >
              <option value="recommended">Sort by: Recommended</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
              <option value="rating">Rating: High to Low</option>
            </select>
            
            <button
              type="button"
              className="reset-filter-btn"
              onClick={() => setSortBy("recommended")}
            >
              Reset Sort
            </button>
          </div>

          <p className="result-count">
            Showing {sortedCars.length} {category} cars
          </p>
        </div>
      )}

      {loadingCars && (
        <div className="empty-state">
          <h3>Loading {category} cars...</h3>
          <p>DriveGenie is retrieving vehicles from the database.</p>
        </div>
      )}

      {!loadingCars && carsError && (
        <div className="empty-state">
          <h3>Car database unavailable</h3>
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

      {!loadingCars && !carsError && sortedCars.length === 0 && (
        <div className="empty-state">
          <h3>No {category} cars are available yet</h3>
          <p>
            New inventory added to the database will automatically appear here.
          </p>

          <button
            type="button"
            className="reset-filter-btn"
            onClick={() => navigate("/")}
          >
            Browse All Cars
          </button>
        </div>
      )}
      
      {!loadingCars && !carsError && sortedCars.length > 0 && (
        <div className="car-grid">
          {sortedCars.map((car) => {
            const isFavorite = favorites.some(
              (item) => item.id === car.id
            );

            const isCompared = compareCars.some(
              (item) => item.id === car.id
            );

            return (
              <div className="car-card" key={car.id}>
                <div className="car-image-wrapper">
                  <div className="new-badge">NEW</div>

                  <img src={car.image} alt={car.name} />

                  <button
                    className="wishlist-btn"
                    onClick={() => onToggleFavorite(car)}
                    aria-label={`Toggle ${car.name} wishlist`}
                  >
                    {isFavorite ? "❤️" : "🤍"}
                  </button>
                </div>

                <div className="car-info">
                  <p className="car-category">{car.category}</p>

                  <h3>{car.name}</h3>
                  <h2>{car.price}</h2>
                  
                  <div className="car-details">
                    <span>
                      <FaGasPump />
                      {car.fuel}
                    </span>

                    <span>
                      <FaUsers />
                      {car.seats}
                    </span>
                  </div>

                  <button
                    className="view-btn"
                    onClick={() => onViewDetails(car)}
                  >
                    View Details
                  </button>
                  
                  <button
                    className="share-btn"
                    onClick={() => copyDetails(car)}
                  >
                    📋 Copy Details
                  </button>

                  <button
                    className="compare-btn"
                    onClick={() => onCompare(car)}
                  >
                    {isCompared ? "✓ Selected" : "⚖ Compare"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default CategoryPage;
                  



