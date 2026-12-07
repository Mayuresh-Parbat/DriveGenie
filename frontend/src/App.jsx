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
  const { cars } = useCars();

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
    return savedCars.map((savedCar) => {
      const latestCar = cars.find((car) => car.id === savedCar.id);

      return latestCar || savedCar;
    });
  };
