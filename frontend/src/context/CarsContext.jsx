import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { getCars } from "../services/carService";

const CarsContext = createContext(undefined);

function CarsProvider({ children }) {
  const [cars, setCars] = useState([]);
  const [loadingCars, setLoadingCars] = useState(true);
  const [carsError, setCarsError] = useState("");
   const refreshCars = useCallback(async () => {
    try {
      setLoadingCars(true);
      setCarsError("");

      const databaseCars = await getCars();
