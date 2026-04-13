import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/project',
      name: 'project',
      component: () => import('../views/ProjectManagement.vue'),
    },
    {
      path: '/fund',
      name: 'fund',
      component: () => import('../views/FundManagement.vue'),
    },
    {
      path: '/stats',
      name: 'stats',
      component: () => import('../views/Statistics.vue'),
    },
    {
      path: '/settings',
      name: 'settings',
      component: () => import('../views/Settings.vue'),
    },
    {
      path: '/notice',
      name: 'notice',
      component: () => import('../views/Notifications.vue'),
    },
    {
      path: '/workflow',
      name: 'workflow',
      component: () => import('../views/Workflow.vue'),
    },
    {
      path: '/map',
      name: 'map',
      component: () => import('../views/MapView.vue'),
    }
  ],
});

export default router;
