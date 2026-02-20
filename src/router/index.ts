import type { RouteRecordRaw } from 'vue-router'

import AuthLayout from '../layouts/AuthLayout.vue'
import AppLayout from '../layouts/AppLayout.vue'

import LoginView from '../views/LoginView.vue'
import AppHomeView from '../views/AppHomeView.vue'
import TeacherSessionsView from '../views/teacher/TeacherSessionsView.vue'
import StudentSessionsView from '../views/student/StudentSessionsView.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: AuthLayout,
    children: [{ path: '', component: LoginView }],
  },

  {
    path: '/app',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      { path: '', component: AppHomeView },
      {
        path: 'teacher/sessions',
        component: TeacherSessionsView,
        meta: { requiresAuth: true, roles: ['teacher', 'admin'] },
      },
      {
        path: 'student/sessions',
        component: StudentSessionsView,
        meta: { requiresAuth: true, roles: ['student'] },
      },
    ],
  },

  { path: '/', redirect: '/login' },
]