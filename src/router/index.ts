import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BirthView from '../views/BirthView.vue'
import EventView from '../views/EventView.vue'
import EndingView from '../views/EndingView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/birth',
      name: 'birth',
      component: BirthView,
    },
    {
      path: '/event',
      name: 'event',
      component: EventView,
    },
    {
      path: '/ending',
      name: 'ending',
      component: EndingView,
    },
  ],
})

export default router
