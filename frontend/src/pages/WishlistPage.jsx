import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarsContext";

function WishlistPage({ favorites, onToggleFavorite, onViewDetails }) {
  const navigate = useNavigate();
  const { cars } = useCars();

  const wishlistCars = favorites
    .map((favorite) => cars.find((car) => car.id === favorite.id))
    .filter(Boolean);

  return (
    <main className="wishlist-page">
      <section className="wishlist-banner">
        <div className="wishlist-banner-content">
          <p className="auth-eyebrow">YOUR PRIVATE COLLECTION</p>

          <h1>
            Cars worth
            <span> keeping close.</span>
          </h1>

          <p>
            Your saved DriveGenie collection is ready whenever you want to
            compare, explore, or make your next move.
          </p>
          
          <button
            type="button"
            className="wishlist-explore-btn"
            onClick={() => navigate("/")}
          >
            Explore More Cars →
          </button>
        </div>

        <div className="wishlist-summary-card">
          <span className="summary-heart">♥</span>
          <p>Saved Cars</p>
          <strong>{wishlistCars.length}</strong>
          <small>Your curated garage</small>
        </div>
      </section>

      <section className="wishlist-content">
        <div className="wishlist-section-heading">
          <div>
            <p className="auth-eyebrow">SAVED VEHICLES</p>
            <h2>
              {wishlistCars.length === 0
                ? "Your collection is empty"
                : `${wishlistCars.length} car${
                    wishlistCars.length === 1 ? "" : "s"
                  } saved`}
            </h2>
          </div>
          
          {wishlistCars.length > 0 && (
            <button
              type="button"
              className="wishlist-clear-btn"
              onClick={() => {
                wishlistCars.forEach((car) => onToggleFavorite(car));
              }}
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {wishlistCars.length === 0 ? (
          <div className="wishlist-empty-state">
            <div className="wishlist-empty-icon">♡</div>
            <h2>Start building your dream garage.</h2>
            <p>
              Tap the heart on any car to save it here for later comparison.
            </p>
            
            <button
              type="button"
              className="wishlist-explore-btn"
              onClick={() => navigate("/")}
            >
              Browse Premium Cars
            </button>
          </div>
        ) : (
          <div className="wishlist-premium-grid">
            {wishlistCars.map((car) => (
              <article className="wishlist-premium-card" key={car.id}>
                <div className="wishlist-image-wrap">
                  <img src={car.image} alt={car.name} />

                  <button
                    type="button"
                    className="wishlist-remove-heart"
                    onClick={() => onToggleFavorite(car)}
                    aria-label={`Remove ${car.name} from wishlist`}
                  >
                    ♥
                  </button>
                  
                  <span className="wishlist-category">{car.category}</span>
                </div>

                <div className="wishlist-premium-card-content">
                  <div>
                    <h3>{car.name}</h3>
                    <p className="wishlist-price">{car.price}</p>
                  </div>

                  <div className="wishlist-specs">
                    <span>{car.fuel}</span>
                    <span>{car.seats}</span>
                    <span>{car.horsepower}</span>
                  </div>
                  
                  <button
                    type="button"
                    className="wishlist-details-btn"
                    onClick={() => onViewDetails(car)}
                  >
                    Explore Vehicle <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default WishlistPage;



