import { createRouter, createWebHistory } from 'vue-router'

import AdminLayout from '@/Layout/AdminLayout.vue'

import Home from '@/Views/Home/Home.vue'

const routes = [
  {
    path: '/',
    component: AdminLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: Home
      },
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
