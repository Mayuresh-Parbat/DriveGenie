import { useState } from "react";
import {
  createCar,
  deleteCar,
  updateCar,
} from "../services/carService";
import { useCars } from "../context/CarsContext";

const emptyForm = {
  name: "",
  category: "SUV",
  price: "",
  priceInCrores: "",
  fuel: "Petrol",
  seatingCapacity: "5",
  topSpeed: "",
  horsepower: "",
  rating: "4.5",
  image: "",
  description: "",
};

function AdminCarsPage() {
  const { cars, loadingCars, carsError, refreshCars } = useCars();

  const [formData, setFormData] = useState(emptyForm);
  const [editingCarId, setEditingCarId] = useState(null);
  const [status, setStatus] = useState("");
  const [statusType, setStatusType] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [deletingCarId, setDeletingCarId] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  };
  
  const resetForm = () => {
    setFormData(emptyForm);
    setEditingCarId(null);
    setStatus("");
    setStatusType("");
  };

  const startEdit = (car) => {
    setEditingCarId(car.id);

    setFormData({
      name: car.name,
      category: car.category,
      price: car.price,
      priceInCrores: String(car.priceInCrores),
      fuel: car.fuel,
      seatingCapacity: String(car.seatingCapacity),
      topSpeed: car.topSpeed,
      horsepower: car.horsepower,
      rating: String(car.rating),
      image: car.image,
      description: car.description || "",
    });
    
    setStatus("");
    setStatusType("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const getPayload = () => {
    const seatingCapacity = Number(formData.seatingCapacity);

    return {
      name: formData.name.trim(),
      category: formData.category,
      price: formData.price.trim(),
      priceInCrores: Number(formData.priceInCrores),
      fuel: formData.fuel,
      seats: `${seatingCapacity} Seats`,
      seatingCapacity,
      topSpeed: formData.topSpeed.trim(),
      horsepower: formData.horsepower.trim(),
      rating: Number(formData.rating),
      image: formData.image.trim(),
      description: formData.description.trim(),
      isFeatured: true,
    };
  };
  
  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      setStatus("");
      setStatusType("");

      const carPayload = getPayload();

      if (editingCarId) {
        await updateCar(editingCarId, carPayload);

        setStatus("Car updated successfully across DriveGenie.");
      } else {
        await createCar(carPayload);

        setStatus("Car added successfully to the DriveGenie database.");
      }

      setStatusType("success");

      await refreshCars();

      setFormData(emptyForm);
      setEditingCarId(null);
    } catch (error) {
      setStatus(error.message || "Could not save the car.");
      setStatusType("error");
    } finally {
      setSubmitting(false);
    }
  };
  
    const handleDelete = async (car) => {
      const shouldDelete = window.confirm(
        `Delete "${car.name}" from the DriveGenie database?`
      );

      if (!shouldDelete) {
        return;
      }

      try {
        setDeletingCarId(car.id);
        setStatus("");
        setStatusType("");

        await deleteCar(car.id);
        await refreshCars();

        if (editingCarId === car.id) {
          resetForm();
        }

        setStatus(`${car.name} was deleted successfully.`);
        setStatusType("success");
      } catch (error) {
      setStatus(error.message || "Could not delete the car.");
      setStatusType("error");
    } finally {
      setDeletingCarId(null);
    }
  };
  
  return (
    <main className="admin-page">
      <div className="admin-heading">
        <div>
          <p className="fit-eyebrow">DEVELOPMENT ADMIN</p>
          <h1>Manage DriveGenie Cars</h1>
          <p>
            Add, edit, or remove inventory stored in MongoDB.
          </p>
        </div>

        <div className="admin-inventory-count">
          <strong>{loadingCars ? "..." : cars.length}</strong>
          <span>Cars in database</span>
        </div>
      </div>

      <section className="admin-form-card">
        <div className="admin-form-title">
          <div>
            <h2>{editingCarId ? "Edit Car" : "Add New Car"}</h2>
            <p>
              {editingCarId
                ? "Update the selected car and save your changes."
                : "New inventory will automatically appear throughout the website."}
            </p>
          </div>
          
          {editingCarId && (
            <button
              type="button"
              className="admin-cancel-btn"
              onClick={resetForm}
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form className="admin-car-form" onSubmit={handleSubmit}>
          <label>
            Car Name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Porsche Taycan Turbo S"
              required
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
                           <option value="SUV">SUV</option>
              <option value="Sedan">Sedan</option>
              <option value="Coupe">Coupe</option>
              <option value="Electric">Electric</option>
            </select>
          </label>

          <label>
            Display Price
            <input
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="e.g. ₹2.75 Cr"
              required
            />
          </label>

          <label>
            Price in Crores
            <input
              name="priceInCrores"
              type="number"
              min="0"
              step="0.1"
              value={formData.priceInCrores}
              onChange={handleChange}
              placeholder="e.g. 2.75"
              required
            />
          </label>
          
          <label>
            Fuel Type
            <select
              name="fuel"
              value={formData.fuel}
              onChange={handleChange}
            >
              <option value="Petrol">Petrol</option>
              <option value="Electric">Electric</option>
              <option value="Luxury">Luxury</option>
            </select>
          </label>

          <label>
            Seating Capacity
            <select
              name="seatingCapacity"
              value={formData.seatingCapacity}
              onChange={handleChange}
            >
              <option value="2">2 Seats</option>
              <option value="4">4 Seats</option>
              <option value="5">5 Seats</option>
              <option value="7">7 Seats</option>
            </select>
          </label>
          
          <label>
            Top Speed
            <input
              name="topSpeed"
              value={formData.topSpeed}
              onChange={handleChange}
              placeholder="e.g. 260 km/h"
              required
            />
          </label>

          <label>
            Horsepower
            <input
              name="horsepower"
              value={formData.horsepower}
              onChange={handleChange}
              placeholder="e.g. 750 HP"
              required
            />
          </label>

          <label>
            Rating
            <input
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={formData.rating}
              onChange={handleChange}
              required
            />
          </label>
          
          <button
            type="submit"
            className="recommend-btn admin-submit-btn"
            disabled={submitting}
          >
            {submitting
              ? "Saving..."
              : editingCarId
                ? "Save Car Changes"
                : "Add Car to Database"}
          </button>
        </form>

        {status && (
          <p className={`admin-status ${statusType}`}>
            {status}
          </p>
        )}
      </section>

      <section className="admin-list-section">
        <div className="admin-list-heading">
          <div>
            <h2>Current Inventory</h2>
            <p>Cars currently stored in your MongoDB database.</p>
          </div>
          
          <button
            type="button"
            className="admin-refresh-btn"
            onClick={refreshCars}
          >
            Refresh Inventory
          </button>
        </div>

        {loadingCars && (
          <div className="empty-state">
            <h3>Loading inventory...</h3>
          </div>
        )}

        {!loadingCars && carsError && (
          <div className="empty-state">
            <h3>Could not load inventory</h3>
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
          <div className="admin-car-list">
            {cars.map((car) => (
              <article className="admin-car-row" key={car.id}>
                <img src={car.image} alt={car.name} />

                <div className="admin-car-summary">
                  <p>{car.category} · {car.fuel}</p>
                  <h3>{car.name}</h3>
                  <span>
                    {car.price} · ⭐ {car.rating}
                  </span>
                </div>
                
                <div className="admin-car-actions">
                  <button
                    type="button"
                    className="admin-edit-btn"
                    onClick={() => startEdit(car)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="admin-delete-btn"
                    onClick={() => handleDelete(car)}
                    disabled={deletingCarId === car.id}
                  >
                    {deletingCarId === car.id ? "Deleting..." : "Delete"}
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

export default AdminCarsPage;
                



          





