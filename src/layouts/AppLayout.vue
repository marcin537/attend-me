<script setup lang="ts">
import { useAuthStore } from '../stores/auth'
const auth = useAuthStore()

function logout() {
  auth.logout()
  location.hash = '#/login'
}
</script>

<template>
  <div class="min-vh-100 bg-light">
    <nav class="navbar navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#/app">AttendMe</a>

        <div class="d-flex align-items-center gap-2">
          <span class="text-white-50" v-if="auth.user">
            {{ auth.user.loginName }}
          </span>
          <button class="btn btn-outline-light btn-sm" @click="logout">Wyloguj</button>
        </div>
      </div>
    </nav>

    <main class="container py-3">
      <router-view />
    </main>
  </div>
</template>