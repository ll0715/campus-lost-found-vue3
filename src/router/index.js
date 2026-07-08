import { createRouter, createWebHistory } from 'vue-router'
import { getToken } from '../utils/token'

const routes = [
  { path: '/', redirect: '/index' },
  {
    path: '/login',
    component: () => import('../pages/Login.vue')
  },
  {
    path: '/index',
    component: () => import('../pages/Index.vue'),
    meta: { requireAuth: true }
  },
  {
    path: '/lostList',
    component: () => import('../pages/LostList.vue'),
    meta: { requireAuth: true }
  },
  {
    path: '/foundList',
    component: () => import('../pages/FoundList.vue'),
    meta: { requireAuth: true }
  },
  {
    path: '/publishLost',
    component: () => import('../pages/PublishLost.vue'),
    meta: { requireAuth: true }
  },
  {
    path: '/publishFound',
    component: () => import('../pages/PublishFound.vue'),
    meta: { requireAuth: true }
  },
  {
    path: '/my',
    component: () => import('../pages/MyCenter.vue'),
    meta: { requireAuth: true }
  },
  {
    path: '/admin/user',
    component: () => import('../pages/admin/UserManage.vue'),
    meta: { requireAuth: true, role: 'admin' }
  },
  {
    path: '/admin/audit',
    component: () => import('../pages/admin/InfoAudit.vue'),
    meta: { requireAuth: true, role: 'admin' }
  },
  {
    path: '/admin/notice',
    component: () => import('../pages/admin/NoticeManage.vue'),
    meta: { requireAuth: true, role: 'admin' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = getToken()
  if (to.meta.requireAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router