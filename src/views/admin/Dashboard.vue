<script setup>
// 1. No requerimos lógica compleja aquí por ahora
</script>

<template>
  <div>
    <h2 class="titulo-admin">Dashboard</h2>
    <p>Bienvenido al panel de control de tu tienda.</p>

    <div class="grid-stats">
      <div class="stat-card">
        <h3>Ventas del Mes</h3>
        <p class="numero">$12,450</p>
      </div>
      <div class="stat-card">
        <h3>Órdenes Pendientes</h3>
        <p class="numero">14</p>
      </div>
      <div class="stat-card">
        <h3>Visitas Hoy</h3>
        <p class="numero">128</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.titulo-admin { color: #1f2937; border-bottom: 2px solid #fbcfe8; padding-bottom: 0.5rem; margin-top: 0;}
.grid-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; margin-top: 2rem; }
.stat-card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); text-align: center; border: 1px solid #f0f0f0; border-top: 4px solid #e83e8c;}
.stat-card h3 { margin: 0; color: #6b7280; font-size: 1rem; }
.numero { font-size: 2.5rem; font-weight: bold; color: #e83e8c; margin: 1rem 0 0 0; }
</style>