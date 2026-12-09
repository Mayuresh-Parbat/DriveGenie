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

  const toggleFavorite = (car) => {
    const exists = favorites.some((item) => item.id === car.id);

    if (exists) {
      setFavorites(favorites.filter((item) => item.id !== car.id));
      return;
    }

    setFavorites([...favorites, car]);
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

        <Route path="/admin/cars" element={<AdminCarsPage />} />
      </Routes>

      <BackToTop show={showTop} />
      <Footer />
    </div>
  );
}

export default App;
