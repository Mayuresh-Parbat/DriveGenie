const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint) {
  const response = await fetch(`${API_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error("Could not load data from the DriveGenie server.");
  }

  return response.json();
}
export async function getCars() {
  const data = await request("/cars");
  return data.cars;
}

export async function getCarById(carId) {
  const data = await request(`/cars/${carId}`);
  return data.car;
}
