<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const cerrarSesion = () => {
  auth.token = null
  auth.user = null
  localStorage.removeItem('token')
  router.push('/login')
}
</script>

<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="perfil">
        <div class="avatar">👤</div>
        <h3>Hola, {{ auth.user?.name }}</h3>
      </div>
      
      <nav class="menu-lateral">
        <router-link to="/admin" exact-active-class="activo">📊 Dashboard</router-link>
        <router-link to="/admin/productos" exact-active-class="activo">📦 Productos</router-link>
        <router-link to="/admin/nuevo" exact-active-class="activo">➕ Nuevo Producto</router-link>
      </nav>

      <button @click="cerrarSesion" class="btn-logout">Cerrar Sesión</button>
    </aside>

    <main class="admin-content">
      <router-view></router-view>
    </main>
  </div>
</template>

<style scoped>
.admin-layout { display: flex; min-height: 80vh; background: #f8f9fa; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 10px rgba(0,0,0,0.05); }

/* Sidebar */
.sidebar { width: 250px; background: #1f2937; color: white; display: flex; flex-direction: column; padding: 2rem 0; }
.perfil { text-align: center; padding-bottom: 2rem; border-bottom: 1px solid #374151; margin-bottom: 1rem; }
.avatar { font-size: 3rem; margin-bottom: 0.5rem; }
.perfil h3 { margin: 0; font-size: 1.1rem; color: #e5e7eb; }

.menu-lateral { display: flex; flex-direction: column; flex-grow: 1; }
.menu-lateral a { color: #9ca3af; text-decoration: none; padding: 1rem 2rem; transition: all 0.2s; font-weight: bold; }
.menu-lateral a:hover { background: #374151; color: white; }
.menu-lateral a.activo { background: #e83e8c; color: white; border-left: 4px solid #fbcfe8; }

.btn-logout { background: transparent; border: none; color: #f87171; padding: 1rem; cursor: pointer; font-weight: bold; border-top: 1px solid #374151; transition: background 0.2s; }
.btn-logout:hover { background: #fee2e2; color: #dc2626; }

/* Contenido Principal */
.admin-content { flex-grow: 1; padding: 2rem; background: #ffffff; }
</style>