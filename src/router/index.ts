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
      path: '/liXiang',
      name: 'liXiang',
      component: () => import('../views/LiXiang.vue'),
    },
    {
      path: '/sheJi',
      name: 'sheJi',
      component: () => import('../views/SheJi.vue'),
    },
    {
      path: '/pifu',
      name: 'pifu',
      component: () => import('../views/Placeholder.vue'),
    },
    {
      path: '/hezhun',
      name: 'hezhun',
      component: () => import('../views/Hezhun.vue'),
    },
    {
      path: '/kaigong',
      name: 'kaigong',
      component: () => import('../views/Placeholder.vue'),
    },
    {
      path: '/zhongqi',
      name: 'zhongqi',
      component: () => import('../views/Placeholder.vue'),
    },
    {
      path: '/junshou',
      name: 'junshou',
      component: () => import('../views/Placeholder.vue'),
    },
    {
      path: '/jieXiang',
      name: 'jieXiang',
      component: () => import('../views/Placeholder.vue'),
    },
    {
      path: '/jingfei',
      name: 'jingfei',
      component: () => import('../views/Jingfei.vue'),
    },
    {
      path: '/zonghe',
      name: 'zonghe',
      component: () => import('../views/Placeholder.vue'),
    },
    {
      path: '/map',
      name: 'map',
      component: () => import('../views/MapView.vue'),
    }
  ],
});

export default router;
