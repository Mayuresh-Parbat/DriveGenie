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
    
    return {
      ...category,
      count: carsInCategory.length,
      image: carsInCategory[0]?.image,
    };
  });

  return (
    <section className="category-explorer">
      <div className="section-header">
        <h2>Browse by Body Type</h2>
        <p>Start with the car style that matches your lifestyle.</p>
      </div>

      {loadingCars && (
        <div className="empty-state">
          <h3>Loading categories...</h3>
          <p>DriveGenie is retrieving available cars from the database.</p>
        </div>
      )}

      {!loadingCars && carsError && (
        <div className="empty-state">
          <h3>Categories unavailable</h3>
          <p>{carsError}</p>

          <button
            type="button"
            className="reset-filter-btn"
            onClick={refreshCars}
          >
            Try Again
          </button>
        </div>
      )}
      
      {!loadingCars && !carsError && (
        <div className="category-explorer-grid">
          {categories.map((category) => (
            <button
              type="button"
              key={category.title}
              className="category-explorer-card"
              onClick={() =>
                navigate(
                  `/cars/category/${encodeURIComponent(category.title)}`
                )
              }
            >
              {category.image ? (
                <img src={category.image} alt={category.title} />
              ) : (
                <div className="category-image-placeholder">
                  No cars available
                </div>
              )}
              
              <div className="category-explorer-overlay">
                <p>{category.count} cars available</p>
                <h3>{category.title}</h3>
                <span>{category.description}</span>
                <strong>
                  Explore {category.title} <span>→</span>
                </strong>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default CategoryExplorer;
