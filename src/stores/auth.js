import { defineStore } from 'pinia'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
  },
  actions: {
    async fetchUser() {
      // Simulación temporal para que el router funcione antes de conectar axios
      this.user = { name: 'Admin Test' } 
    }
  }
})