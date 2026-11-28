import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/user'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { title: '闲置首页' } },
  { path: '/login', name: 'login', component: () => import('../views/LoginView.vue'), meta: { guestOnly: true } },
  { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue'), meta: { guestOnly: true } },
  { path: '/square', name: 'square', component: () => import('../views/SquareView.vue'), meta: { title: '闲置广场' } },
  { path: '/categories', name: 'categories', component: () => import('../views/CategoryView.vue'), meta: { title: '商品分类' } },
  { path: '/product/:id', name: 'product', component: () => import('../views/DetailView.vue'), meta: { title: '商品详情' } },
  { path: '/publish', name: 'publish', component: () => import('../views/PublishView.vue'), meta: { title: '发布闲置', requiresAuth: true } },
  { path: '/my-products', name: 'my-products', component: () => import('../views/MyProductsView.vue'), meta: { title: '我的闲置', requiresAuth: true } },
  { path: '/favorites', name: 'favorites', component: () => import('../views/FavoritesView.vue'), meta: { title: '我的收藏', requiresAuth: true } },
  { path: '/orders', name: 'orders', component: () => import('../views/OrdersView.vue'), meta: { title: '订单', requiresAuth: true } },
  { path: '/profile', name: 'profile', component: () => import('../views/ProfileView.vue'), meta: { title: '个人中心', requiresAuth: true } },
  { path: '/404', name: 'not-found', component: () => import('../views/NotFound.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/404' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

router.beforeEach((to) => {
  const store = useUserStore()
  const guardEnabled = import.meta.env.VITE_AUTH_GUARD === 'true'

  document.title = to.meta.title ? `${to.meta.title} · 青蓝二手` : '青蓝二手 · 校园闲置交易平台'

  if (!guardEnabled) return true

  if (to.meta.requiresAuth && !store.isLogged) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }

  if (to.meta.guestOnly && store.isLogged) {
    return { path: '/' }
  }

  return true
})

export default router
