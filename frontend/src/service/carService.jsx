const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, options);

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || "Could not communicate with the DriveGenie server."
    );
  }

  return data;
}

export async function getCars() {
  const data = await request("/cars");
  return data.cars;
}

export async function getCarById(carId) {
  const data = await request(`/cars/${carId}`);
  return data.car;
}

export async function createCar(carData) {
  const data = await request("/cars", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(carData),
  });

  return data.car;
}

export async function updateCar(carId, carData) {
  const data = await request(`/cars/${carId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(carData),
  });

  return data.car;
}

export async function deleteCar(carId) {
  return request(`/cars/${carId}`, {
    method: "DELETE",
  });
}
