import { useNavigate, useParams } from "react-router-dom";
import {
  FaGasPump,
  FaUsers,
  FaTachometerAlt,
  FaHorseHead,
} from "react-icons/fa";
import { useCars } from "../context/CarsContext";
import { featuredCars } from "../data/cars";
import CarFitAssistant from "./CarFitAssistant";

function CarDetails({
  favorites,
  compareCars,
  onToggleFavorite,
  onCompare,
  onOpenCar,
}) {
  const { carId } = useParams();
  const navigate = useNavigate();

  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const car = cars.find((item) => item.id === Number(carId));

  const goToCalculator = () => {
    navigate("/");

    setTimeout(() => {
      document
        .getElementById("calculator")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  if (loadingCars) {
    return (
      <section className="car-not-found">
        <h2>Loading car details...</h2>
        <p>DriveGenie is retrieving vehicle information from the database.</p>
      </section>
    );
  }

  if (carsError) {
    return (
      <section className="car-not-found">
        <h2>Car database unavailable</h2>
        <p>{carsError}</p>

        <button className="view-btn" onClick={refreshCars}>
          Try Again
        </button>
      </section>
    );
  }

  if (!car) {
    return (
      <section className="car-not-found">
        <h2>Car not found</h2>
        <p>The car you are looking for is unavailable.</p>

        <button className="view-btn" onClick={() => navigate("/")}>
          Back to Cars
        </button>
      </section>
    );
  }

  const isFavorite = favorites.some((item) => item.id === car.id);
  const isCompared = compareCars.some((item) => item.id === car.id);

  const similarCars = cars
    .filter((item) => item.id !== car.id && item.category === car.category)
    .slice(0, 3);

  return (
    <main className="car-details-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Browse Cars
      </button>

      <section className="car-details-hero">
        <div className="details-image-box">
          <img src={car.image} alt={car.name} />
          <span className="details-category">{car.category}</span>
        </div>

        <div className="details-content">
          <div className="details-title-row">
            <div>
              <p className="verified-badge">✔ Verified Dealer</p>
              <h1>{car.name}</h1>
              <p className="details-rating">⭐ {car.rating} / 5.0</p>
            </div>

            <button
              className="details-wishlist-btn"
              onClick={() => onToggleFavorite(car)}
              aria-label="Toggle wishlist"
            >
              {isFavorite ? "❤️" : "🤍"}
            </button>
          </div>

          <h2 className="details-price">{car.price}</h2>

          <p className="details-description">
            {car.description ||
              `Discover premium performance, refined luxury, and exceptional engineering with the ${car.name}.`}
          </p>

          <div className="spec-grid">
            <div className="spec-card">
              <FaGasPump />
              <span>Fuel Type</span>
              <strong>{car.fuel}</strong>
            </div>

            <div className="spec-card">
              <FaUsers />
              <span>Seating</span>
              <strong>{car.seats}</strong>
            </div>

            <div className="spec-card">
              <FaTachometerAlt />
              <span>Top Speed</span>
              <strong>{car.topSpeed}</strong>
            </div>

            <div className="spec-card">
              <FaHorseHead />
              <span>Power</span>
              <strong>{car.horsepower}</strong>
            </div>
          </div>

          <div className="details-actions">
            <button className="view-btn" onClick={goToCalculator}>
              Calculate EMI
            </button>

            <button className="share-btn" onClick={() => onCompare(car)}>
              {isCompared ? "✓ Selected for Compare" : "⚖ Compare Car"}
            </button>
          </div>
        </div>
      </section>

      <CarFitAssistant car={car} />

      {similarCars.length > 0 && (
        <section className="similar-cars-section">
          <div className="section-header">
            <h2>Similar Cars</h2>
            <p>Explore more premium {car.category.toLowerCase()} cars</p>
          </div>

          <div className="similar-cars-grid">
            {similarCars.map((similarCar) => (
              <button
                className="similar-car-card"
                key={similarCar.id}
                onClick={() => onOpenCar(similarCar)}
              >
                <img src={similarCar.image} alt={similarCar.name} />

                <div>
                  <h3>{similarCar.name}</h3>
                  <p>{similarCar.price}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default CarDetails;
