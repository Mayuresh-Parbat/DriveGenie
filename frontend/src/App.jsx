import { useEffect, useState } from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import BackToTop from "./components/BackToTop";
import Footer from "./components/Footer";
import CarDetails from "./components/CarDetails";
import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import AdminCarsPage from "./pages/AdminCarsPage";
import useLocalStorage from "./hooks/useLocalStorage";
import { useCars } from "./context/CarsContext";
import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import WishlistPage from "./pages/WishlistPage";
import FavoriteFlyer from "./components/FavoriteFlyer";
function App() {
  const navigate = useNavigate();
const { cars, loadingCars, carsError } = useCars();

  const [theme, setTheme] = useLocalStorage("drivegenie-theme", "dark");

  const [compareCars, setCompareCars] = useLocalStorage(
    "drivegenie-compare-cars",
    []
  );

  const [favorites, setFavorites] = useLocalStorage(
    "drivegenie-favorites",
    []
  );

  const [favoriteFlyer, setFavoriteFlyer] = useState(null);

  const [recentCars, setRecentCars] = useLocalStorage(
    "drivegenie-recent-cars",
    []
  );

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getFreshCarData = (savedCars) => {
  if (loadingCars || carsError) {
    return savedCars;
  }

  return savedCars
    .map((savedCar) =>
      cars.find((car) => car.id === savedCar.id)
    )
    .filter(Boolean);
};

  const freshFavorites = getFreshCarData(favorites);
  const freshCompareCars = getFreshCarData(compareCars);
  const freshRecentCars = getFreshCarData(recentCars);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

const toggleFavorite = (car, event) => {
  const isAlreadyFavorite = favorites.some((item) => item.id === car.id);

  if (!isAlreadyFavorite && event?.currentTarget) {
    const sourceBox = event.currentTarget.getBoundingClientRect();
    const targetBox = document
      .getElementById("wishlist-nav-button")
      ?.getBoundingClientRect();

    if (targetBox) {
      setFavoriteFlyer({
        startX: sourceBox.left + sourceBox.width / 2,
        startY: sourceBox.top + sourceBox.height / 2,
        endX: targetBox.left + targetBox.width / 2,
        endY: targetBox.top + targetBox.height / 2,
      });
    }
  }

  setFavorites((currentFavorites) => {
    const alreadySaved = currentFavorites.some((item) => item.id === car.id);

    if (alreadySaved) {
      return currentFavorites.filter((item) => item.id !== car.id);
    }

    return [...currentFavorites, car];
  });
};

  const addToRecent = (car) => {
    const exists = recentCars.some((item) => item.id === car.id);

        if (exists) {
          setRecentCars([
            car,
            ...recentCars.filter((item) => item.id !== car.id),
          ]);
          return;
        }

        setRecentCars([car, ...recentCars].slice(0, 6));
      };

      const handleViewDetails = (car) => {
        addToRecent(car);
        navigate(`/cars/${car.id}`);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };

      const handleCompare = (car) => {
        const exists = compareCars.some((item) => item.id === car.id);

    if (exists) {
      setCompareCars(compareCars.filter((item) => item.id !== car.id));
      return;
    }

    if (compareCars.length >= 2) {
      alert("You can compare only 2 cars");
      return;
    }

    setCompareCars([...compareCars, car]);
  };

  return (
    <div className={`app ${theme}`}>
      {favoriteFlyer && (
  <FavoriteFlyer
    flyer={favoriteFlyer}
    onComplete={() => setFavoriteFlyer(null)}
  />
)}
      <Navbar
        theme={theme}
        favoritesCount={freshFavorites.length}
        onToggleTheme={toggleTheme}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              favorites={freshFavorites}
              compareCars={freshCompareCars}
              recentCars={freshRecentCars}
              onToggleFavorite={toggleFavorite}
              onCompare={handleCompare}
              onViewDetails={handleViewDetails}
              onClearFavorites={() => setFavorites([])}
            />
          }
        />

        <Route
          path="/cars/category/:categoryName"
          element={
            <CategoryPage
              favorites={freshFavorites}
              compareCars={freshCompareCars}
              onToggleFavorite={toggleFavorite}
              onCompare={handleCompare}
              onViewDetails={handleViewDetails}
            />
          }
        />


        <Route
          path="/cars/:carId"
          element={
            <CarDetails
              favorites={freshFavorites}
              compareCars={freshCompareCars}
              onToggleFavorite={toggleFavorite}
              onCompare={handleCompare}
              onOpenCar={handleViewDetails}
            />
          }
        />
        <Route path="/signup" element={<SignUpPage />} />

<Route path="/signin" element={<SignInPage />} />

<Route
  path="/wishlist"
  element={
    <WishlistPage
      favorites={freshFavorites}
      onToggleFavorite={toggleFavorite}
      onViewDetails={handleViewDetails}
    />
  }
/>
 
