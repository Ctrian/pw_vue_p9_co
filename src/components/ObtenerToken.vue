<template>
  <form @submit.prevent="obtenerToken">
    <label for="">Token</label>
    <input type="text" id="token" name="token" v-model="token" />

    <label for="">Marca</label>
    <input type="text" id="marca" name="marca" v-model="marca" />

    <label for="">Chasis</label>
    <input type="text" id="chasis" name="chasis" v-model="chasis" />

    <label for="">Fecha de fabricación</label>
    <input type="date" id="fecha_fabricacion" name="fecha_fabricacion" v-model="fecha_fabricacion" />

    <label for="">Fecha de matricula</label>
    <input type="date" id="fecha_matricula" name="fecha_matricula" v-model="fecha_matricula" />

    <button type="submit">Guardar</button>
  </form>
</template>

<script>
import { obtenerTokenFachada } from "../clients/vehiculoClient.js";

export default {
  data() {
    return {
      token: '',
      marca: '',
      chasis: '',
      fecha_fabricacion: '',
      fecha_matricula: ''
    };
  },
  methods: {
    async obtenerToken() {
      try {
        const response = await obtenerTokenFachada(this.token, this.marca, this.chasis, this.fecha_fabricacion, this.fecha_matricula);
        console.log(response);
      } catch (error) {
        console.error("Error al obtener el token:", error);
      }
    }
  },
};
</script>

<style>
</style>