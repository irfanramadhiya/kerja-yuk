import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import NotificationsView from '../views/NotificationsView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/notifications',
    name: 'notifications',
    component: NotificationsView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
