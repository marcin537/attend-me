import { defineStore } from 'pinia'
import * as api from '../api/attendmeApi'

type Role = 'teacher' | 'student' | 'admin'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: sessionStorage.getItem('token') as string | null,
    user: null as null | {
      userId?: number
      loginName?: string
      roles: Role[]
    },
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
  },

  actions: {

    async login(loginName: string, password: string) {
  // ważne: czyścimy poprzednie logowanie zanim wyślemy request
  this.logout()

  const tokenResult = await api.userLogin(loginName.trim(), password.trim())

  this.token = tokenResult.token
  sessionStorage.setItem('token', this.token ?? '')

  await this.ensureUserLoaded()
    },

    async ensureUserLoaded() {
      if (!this.token) return
      if (this.user) return

      try {
        const u = await api.userGet(undefined)

        const rawRoles = u.roles ?? []
        const rolesArray = Array.isArray(rawRoles) ? rawRoles : [rawRoles]

        this.user = {
          userId: u.userId,
          loginName: u.loginName,
          roles: rolesArray as Role[],
        }
      } catch (e) {
        // token jest zły / wygasł / backend odmówił
        this.logout()
        throw e
      }
    },

    logout() {
      this.token = null
      this.user = null
      sessionStorage.removeItem('token')
      // na później: localStorage.removeItem('deviceToken')
    },
  },
})