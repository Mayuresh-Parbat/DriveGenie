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
