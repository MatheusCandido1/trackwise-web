import { createApp } from 'vue'
import App from './App.vue'
import './style.css' // Import your CSS here
import VueApexCharts from 'vue3-apexcharts'
import Router from './Router'

const app = createApp(App)

app.use(VueApexCharts)
app.use(Router)

app.mount('#app')
