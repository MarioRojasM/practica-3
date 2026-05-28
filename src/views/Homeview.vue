<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const ultimosProductos = ref([])

onMounted(async () => {
  try {
    // Hacemos la petición a tu API de Laravel que está corriendo en localhost:8000
    const respuesta = await axios.get('http://localhost:8000/api/productos')
    
    // Tomamos solo los primeros 3 productos para el resumen
    ultimosProductos.value = respuesta.data.slice(0, 3)
  } catch (error) {
    console.error("Error cargando productos:", error)
  }
})
</script>

<template>
  <div class="home">
    <section class="hero">
      <h1>Bienvenido a nuestra Tienda</h1>
      <p>Descubre los mejores productos con la mejor calidad.</p>
      <router-link to="/catalogo" class="btn-primary">Ver Catálogo Completo</router-link>
    </section>

    <section class="productos-recientes">
      <h2>Novedades</h2>
      <div class="grid-productos">
        <div v-for="producto in ultimosProductos" :key="producto.id" class="card">
          <h3>{{ producto.nombre }}</h3>
          <p class="precio">${{ producto.precio }}</p>
          <router-link :to="`/catalogo/${producto.id}`" class="btn-outline">Ver Detalle</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home { font-family: sans-serif; padding: 2rem; max-width: 1000px; margin: 0 auto; }
.hero { text-align: center; padding: 4rem 2rem; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); margin-bottom: 3rem; border-top: 5px solid #e83e8c;}
.hero h1 { color: #333; font-size: 2.5rem; margin-bottom: 1rem; }
.hero p { color: #666; font-size: 1.2rem; margin-bottom: 2rem; }

/* Botones principales */
.btn-primary { background-color: #e83e8c; color: white; padding: 0.8rem 1.5rem; text-decoration: none; border-radius: 6px; font-weight: bold; transition: background 0.3s; }
.btn-primary:hover { background-color: #d2337d; }

.productos-recientes h2 { text-align: center; color: #333; margin-bottom: 2rem; }
.grid-productos { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; }

/* Tarjetas de productos */
.card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); text-align: center; border: 1px solid #f0f0f0;}
.card h3 { color: #1f2937; margin-top: 0;}
.precio { font-size: 1.5rem; font-weight: bold; color: #e83e8c; margin: 1rem 0; }

/* Botones secundarios */
.btn-outline { display: inline-block; border: 2px solid #e83e8c; color: #e83e8c; padding: 0.5rem 1rem; text-decoration: none; border-radius: 4px; font-weight: bold; transition: all 0.3s; }
.btn-outline:hover { background-color: #e83e8c; color: white; }
</style>