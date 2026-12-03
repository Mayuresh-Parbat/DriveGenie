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
      
      setCars(databaseCars);
    } catch (error) {
      setCars([]);
      setCarsError(
        "DriveGenie could not connect to the car database. Please make sure the backend server is running."
      );
    } finally {
      setLoadingCars(false);
    }
  }, []);
  
  useEffect(() => {
    refreshCars();
  }, [refreshCars]);

  return (
    <CarsContext.Provider
      value={{
        cars,
        loadingCars,
        carsError,
        refreshCars,
      }}
    >
      
  useEffect(() => {
    refreshCars();
  }, [refreshCars]);

  return (
    <CarsContext.Provider
      value={{
        cars,
        loadingCars,
        carsError,
        refreshCars,
      }}
    >
           {children}
    </CarsContext.Provider>
  );
}

function useCars() {
  const context = useContext(CarsContext);
      
  if (!context) {
    throw new Error("useCars must be used inside CarsProvider.");
  }

  return context;
}

export { CarsProvider, useCars };

