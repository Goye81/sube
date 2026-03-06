import { createRouter, createWebHistory } from 'vue-router';
import Sube from '../views/Sube.vue';
// import Home from '../views/Home.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: Sube,
  },
  // {
  //   path: '/sube',
  //   name: 'sube',
  //   component: Sube,
  // },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;
