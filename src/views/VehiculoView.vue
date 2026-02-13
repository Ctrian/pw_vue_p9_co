<template>
  <div>
    <form @submit.prevent="">
      <label for="">Token</label>
      <input type="text" v-model="token" />

      <label for="">Marca</label>
      <input type="text" v-model="marca" />

      <label for="">Modelo</label>
      <input type="text" v-model="modelo" />

      <label for="">Chasis</label>
      <input type="text" v-model="chasis" />

      <label for="">Fecha Fabricacion</label>
      <input type="date" v-model="fecha_fabricacion" />

      <label for="">Fecha Matricula</label>
      <input type="date" v-model="fecha_matricula" />

      <button type="submit">Guardar</button>
    </form>
  </div>

  <div>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Marca</th>
          <th>Chasis</th>
          <th>Fecha Fabricacion</th>
          <th>Accion</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="vehiculo in vehiculos" :key="vehiculo.id"></tr>
        <!-- <td>{{ vehiculo.id }}</td>
        <td>{{ vehiculo.marca }}</td>
        <td>{{ vehiculo.chasis }}</td>
        <td>{{ vehiculo.fechaFabricacion }}</td> -->
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "VehiculoView",
  data() {
    return {
      vehiculos: [],
      token: "",
      marca: "",
      modelo: "",
      chasis: "",
      fecha_fabricacion: "",
      fecha_matricula: "",
    };
  },
};
</script>

<style>
form {
  display: flex;
  flex-direction: column;
  max-width: 350px;
  margin: 20px auto;
  padding: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fafafa;
}
form label {
  margin-top: 10px;
  font-weight: 500;
}
form input {
  padding: 6px 8px;
  margin-top: 4px;
  border: 1px solid #bbb;
  border-radius: 4px;
}
form button {
  margin-top: 16px;
  padding: 8px 0;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s;
}
form button:hover {
  background: #1565c0;
}

table {
  width: 90%;
  margin: 30px auto;
  border-collapse: collapse;
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}
th,
td {
  border: 1px solid #ddd;
  padding: 8px 12px;
  text-align: left;
}
th {
  background: #f0f0f0;
  font-weight: 600;
}
tr:nth-child(even) {
  background: #f9f9f9;
}
</style>