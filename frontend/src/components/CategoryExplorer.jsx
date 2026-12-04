import { useNavigate } from "react-router-dom";
import { useCars } from "../context/CarsContext";

const categoryDetails = {
  SUV: {
    title: "SUV",
    description: "Versatile comfort, space, and confidence.",
  },
  Sedan: {
    title: "Sedan",
    description: "Refined design for everyday luxury.",
  },
  Coupe: {
    title: "Coupe",
    description: "Performance-focused driving experiences.",
  },
  Electric: {
    title: "Electric",
    description: "Advanced technology with electric performance.",
  },
};

function CategoryExplorer() {
  const navigate = useNavigate();
  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const categories = Object.values(categoryDetails).map((category) => {
    const carsInCategory = cars.filter(
      (car) => car.category === category.title
    );
