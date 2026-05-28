<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const nombre = ref('')
const precio = ref('')

// 1. Simular guardar producto
const guardarProducto = () => {
  alert(`Simulación: Guardando ${nombre.value}`)
  router.push('/admin/productos')
}
</script>

<template>
  <div>
    <h2 class="titulo-admin">Agregar Nuevo Producto</h2>
    
    <div class="form-card">
      <form @submit.prevent="guardarProducto">
        <div class="form-group">
          <label>Nombre del Producto</label>
          <input type="text" v-model="nombre" required placeholder="Ej. Teclado Mecánico" />
        </div>
        
        <div class="form-group">
          <label>Precio ($)</label>
          <input type="number" v-model="precio" required placeholder="0.00" />
        </div>
        
        <div class="form-acciones">
          <button type="button" class="btn-cancelar" @click="$router.push('/admin/productos')">Cancelar</button>
          <button type="submit" class="btn-guardar">Guardar Producto</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.titulo-admin { color: #1f2937; border-bottom: 2px solid #fbcfe8; padding-bottom: 0.5rem; margin-top: 0; margin-bottom: 2rem;}
.form-card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.05); max-width: 500px; border: 1px solid #f0f0f0; }
.form-group { margin-bottom: 1.5rem; }
label { display: block; font-weight: bold; margin-bottom: 0.5rem; color: #4b5563; }
input { width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 6px; box-sizing: border-box; outline: none; transition: border-color 0.3s; }
input:focus { border-color: #e83e8c; }

.form-acciones { display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem; }
.btn-cancelar { background: white; border: 1px solid #d1d5db; padding: 0.8rem 1.5rem; border-radius: 6px; cursor: pointer; font-weight: bold; }
.btn-cancelar:hover { background: #f3f4f6; }
.btn-guardar { background-color: #e83e8c; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 6px; font-weight: bold; cursor: pointer; transition: background 0.3s; }
.btn-guardar:hover { background-color: #d2337d; }
</style>