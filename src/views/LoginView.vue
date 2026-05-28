<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const correo = ref('')
const password = ref('')

const iniciarSesion = () => {
  // Simulamos un login exitoso guardando un token falso
  auth.token = 'token-secreto-123'
  auth.user = { name: 'Mario' }
  localStorage.setItem('token', auth.token)

  // Magia del Paso 4.8: Redirección post-login
  const rutaDestino = route.query.redirect || '/admin'
  router.push(rutaDestino)
}
</script>

<template>
  <div class="login-container">
    <div class="card-login">
      <h2>Iniciar Sesión</h2>
      <form @submit.prevent="iniciarSesion">
        <div class="form-group">
          <label>Correo Electrónico</label>
          <input type="email" v-model="correo" required placeholder="admin@tienda.com" />
        </div>
        
        <div class="form-group">
          <label>Contraseña</label>
          <input type="password" v-model="password" required placeholder="••••••••" />
        </div>

        <button type="submit" class="btn-primary">Entrar al Panel</button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.login-container { display: flex; justify-content: center; align-items: center; min-height: 60vh; }
.card-login { background: white; padding: 2.5rem; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); width: 100%; max-width: 400px; border-top: 5px solid #e83e8c; }
h2 { text-align: center; color: #1f2937; margin-top: 0; margin-bottom: 2rem; }
.form-group { margin-bottom: 1.5rem; }
label { display: block; font-weight: bold; margin-bottom: 0.5rem; color: #4b5563; }
input { width: 100%; padding: 0.8rem; border: 2px solid #e2e8f0; border-radius: 6px; box-sizing: border-box; outline: none; transition: border-color 0.3s; }
input:focus { border-color: #e83e8c; }
.btn-primary { width: 100%; background-color: #e83e8c; color: white; border: none; padding: 1rem; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 1rem; transition: background 0.3s; }
.btn-primary:hover { background-color: #d2337d; }
</style>