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

