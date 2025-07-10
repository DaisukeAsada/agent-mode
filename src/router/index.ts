import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'UserList',
    component: () => import('@/views/UserList.vue'),
  },
  {
    path: '/users/new',
    name: 'UserCreate',
    component: () => import('@/views/UserForm.vue'),
  },
  {
    path: '/users/:userId',
    name: 'UserDetail',
    component: () => import('@/views/UserDetail.vue'),
    props: true,
  },
  {
    path: '/users/:userId/edit',
    name: 'UserEdit',
    component: () => import('@/views/UserForm.vue'),
    props: true,
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export { routes }

export default router
