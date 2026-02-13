<template>
  <form @submit.prevent="">
    <label for="">Token</label>
    <input type="text" id="token" name="token" />

    <label for="">Marca</label>
    <input type="text" id="marca" name="marca" />

    <label for="">Chasis</label>
    <input type="text" id="chasis" name="chasis" />

    <label for="">Fecha de fabricación</label>
    <input type="date" id="fecha_fabricacion" name="fecha_fabricacion" />

    <label for="">Fecha de matricula</label>
    <input type="date" id="fecha_matricula" name="fecha_matricula" />

    <button type="submit">Guardar</button>
  </form>
</template>

<script>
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
  methods: {},
};
</script>

<style>
</style>