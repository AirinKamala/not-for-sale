import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/admin',
      name: 'admin',
      component: () => import('../views/AdminView.vue'),
      meta: { requiresAdmin: true }
    },
    { path: '/register', name: 'register', component: () => import('../views/RegisterView.vue') },
    { path: '/login', name: 'login', component: () => import('../views/LoginView.vue') },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  const needsAdmin = to.matched.some(record => record.meta.requiresAdmin)

  if (needsAdmin) {
    // Pastikan data profile diambil jika user login tapi profile kosong (akibat refresh)
    if (auth.user && !auth.profile) {
      await auth.fetchProfile(auth.user.id)
    }

    // Cek apakah benar admin
    if (auth.profile?.is_admin) {
      return true // Izinkan masuk ke /admin
    } else {
      alert("Hanya Admin yang boleh masuk!")
      return '/' // Lempar ke home
    }
  }

  // 2. Jika rute publik (Home, Login, dll), izinkan masuk tanpa syarat
  return true
})

export default router
