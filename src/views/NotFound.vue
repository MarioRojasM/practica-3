<script setup>
// 1. Sin dependencias adicionales
</script>

<template>
  <div class="error-container">
    <div class="error-content">
      <h1>404</h1>
      <h2>¡Ups! Página no encontrada</h2>
      <p>Parece que te perdiste. La ruta que buscas no existe en nuestra tienda.</p>
      
      <router-link to="/" class="btn-primary">Volver al Inicio</router-link>
    </div>
  </div>
</template>

<style scoped>
.error-container { display: flex; justify-content: center; align-items: center; min-height: 70vh; text-align: center; }
.error-content { background: white; padding: 4rem; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border-top: 5px solid #e83e8c; }
h1 { font-size: 6rem; color: #e83e8c; margin: 0; line-height: 1; }
h2 { color: #1f2937; margin-bottom: 1rem; }
p { color: #6b7280; margin-bottom: 2rem; font-size: 1.1rem; }
.btn-primary { background-color: #e83e8c; color: white; padding: 1rem 2rem; text-decoration: none; border-radius: 6px; font-weight: bold; transition: background 0.3s; display: inline-block; }
.btn-primary:hover { background-color: #d2337d; }
</style>