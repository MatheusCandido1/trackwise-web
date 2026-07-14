import { createApp } from 'vue'
import App from './App.vue'
import Router from './Router'
import './style.css'
import { DefaultApolloClient } from '@vue/apollo-composable'
import { apolloClient } from './apollo'

import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'

const app = createApp(App)

app.use(Router)

app.provide(DefaultApolloClient, apolloClient)

app.mount('#app')