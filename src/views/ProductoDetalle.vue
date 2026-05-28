<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

// Recibimos el ID que viene en la URL (ej. /catalogo/3)
const props = defineProps(['id'])
const router = useRouter()

const producto = ref(null)

onMounted(async () => {
  try {
    // Hacemos la petición a Laravel pidiendo solo este producto específico
    const respuesta = await axios.get(`http://localhost:8000/api/productos/${props.id}`)
    producto.value = respuesta.data
  } catch (error) {
    console.error("Error al cargar el producto:", error)
  }
})

// Función para el botón de regresar
const volver = () => {
  router.back()
}
</script>

<template>
  <div class="detalle-container" v-if="producto">
    <div class="card-detalle">
      <h2>{{ producto.nombre }}</h2>
      <p class="precio">${{ producto.precio }}</p>
      <p class="descripcion">{{ producto.descripcion }}</p>
      
      <div class="stock-info" :class="{ 'bajo-stock': producto.stock < 10 }">
        Stock disponible: {{ producto.stock }} unidades
      </div>

      <button @click="volver" class="btn-outline">⬅ Volver al catálogo</button>
    </div>
  </div>
  
  <div v-else class="cargando">
    <p>Cargando información del producto...</p>
  </div>
</template>

<style scoped>
.detalle-container { display: flex; justify-content: center; padding: 2rem; }
.card-detalle { background: white; padding: 3rem; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); max-width: 600px; width: 100%; text-align: center; border-top: 5px solid #e83e8c;}
h2 { color: #1f2937; font-size: 2rem; margin-top: 0; }
.precio { font-size: 2.5rem; font-weight: 900; color: #e83e8c; margin: 1rem 0; }
.descripcion { color: #4b5563; font-size: 1.1rem; line-height: 1.6; margin-bottom: 2rem; }
.stock-info { background: #f3f4f6; padding: 1rem; border-radius: 8px; font-weight: bold; margin-bottom: 2rem; }
.bajo-stock { background: #fee2e2; color: #dc2626; } /* Rojo si hay poco stock */
.btn-outline { background: transparent; border: 2px solid #e83e8c; color: #e83e8c; padding: 0.8rem 1.5rem; border-radius: 6px; font-weight: bold; cursor: pointer; transition: all 0.3s; font-size: 1rem;}
.btn-outline:hover { background-color: #e83e8c; color: white; }
.cargando { text-align: center; padding: 4rem; color: #6b7280; font-size: 1.2rem; }
</style>