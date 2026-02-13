import axios from "axios";

const API_URL = "http://localhost:8081/vehiculos/guardar";

const guardarVehiculo = async (vehiculo) => {
  const resultaodo = await axios.post(API_URL, vehiculo);
  return resultaodo.data;
};

export async function guardar(vehiculo) {
  return await guardarVehiculo(vehiculo);
}
