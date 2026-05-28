import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router' // Conecta el archivo de rutas que creamos en el paso anterior

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')