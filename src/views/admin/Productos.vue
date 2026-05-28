<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

// 1. Variable reactiva para guardar los productos
const productos = ref([])

// 2. Traer productos de la API al cargar el componente
onMounted(async () => {
  try {
    const respuesta = await axios.get('http://localhost:8000/api/productos')
    productos.value = respuesta.data
  } catch (error) {
    console.error("Error al cargar productos:", error)
  }
})
</script>

<template>
  <div>
    <div class="header-acciones">
      <h2 class="titulo-admin">Gestión de Productos</h2>
      <router-link to="/admin/nuevo" class="btn-primary">➕ Nuevo Producto</router-link>
    </div>

    <div class="tabla-contenedor">
      <table class="tabla-admin">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="producto in productos" :key="producto.id">
            <td>#{{ producto.id }}</td>
            <td>{{ producto.nombre }}</td>
            <td>${{ producto.precio }}</td>
            <td>
              <span class="badge" :class="{'badge-rojo': producto.stock < 10}">
                {{ producto.stock }}
              </span>
            </td>
            <td>
              <button class="btn-small">Editar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.header-acciones { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.titulo-admin { color: #1f2937; margin: 0; }
.btn-primary { background-color: #e83e8c; color: white; padding: 0.6rem 1.2rem; text-decoration: none; border-radius: 6px; font-weight: bold; transition: background 0.3s; }
.btn-primary:hover { background-color: #d2337d; }

.tabla-contenedor { background: white; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); overflow: hidden; border: 1px solid #f0f0f0; }
.tabla-admin { width: 100%; border-collapse: collapse; text-align: left; }
.tabla-admin th { background-color: #f9fafb; padding: 1rem; color: #4b5563; border-bottom: 2px solid #e5e7eb; }
.tabla-admin td { padding: 1rem; border-bottom: 1px solid #e5e7eb; color: #1f2937; }
.btn-small { background: white; border: 1px solid #d1d5db; padding: 0.3rem 0.8rem; border-radius: 4px; cursor: pointer; transition: all 0.2s; }
.btn-small:hover { border-color: #e83e8c; color: #e83e8c; }
.badge { background: #d1fae5; color: #065f46; padding: 0.2rem 0.6rem; border-radius: 20px; font-size: 0.85rem; font-weight: bold; }
.badge-rojo { background: #fee2e2; color: #991b1b; }
</style>