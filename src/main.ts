import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import { createRouter, createWebHashHistory } from 'vue-router'
import { routes } from './router'

import { createPinia } from 'pinia'
import { useAuthStore } from './stores/auth'

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

const pinia = createPinia()

router.beforeEach(async (to) => {
  const auth = useAuthStore(pinia)

  const requiresAuth = !!to.meta.requiresAuth
  if (!requiresAuth) return true

  if (!auth.isLoggedIn) return '/login'

  // jeśli token jest, ale nie mamy jeszcze usera (np. po odświeżeniu strony) -> dociągnij
  try {
    await auth.ensureUserLoaded()
  } catch {
    return '/login'
  }

  // sprawdzanie roli (opcjonalnie)
  const allowedRoles = (to.meta.roles as string[] | undefined) ?? null
  if (allowedRoles && auth.user) {
    const ok = auth.user.roles.some((r) => allowedRoles.includes(r))
    if (!ok) return '/app'
  }

  return true
})

createApp(App).use(pinia).use(router).mount('#app')