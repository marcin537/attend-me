<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const login = ref('')
const pass = ref('')
const error = ref<string | null>(null)
const loading = ref(false)

async function onSubmit() {
  error.value = null
  loading.value = true
  try {
    await auth.login(login.value, pass.value)
    location.hash = '#/app'
  } catch (e: any) {
    error.value = 'Nie udało się zalogować (sprawdź dane / endpoint w swaggerze).'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <form class="d-grid gap-2" @submit.prevent="onSubmit">
    <div class="form-text">
      Wykładowca: <code>pk</code> / <code>123#Asd</code><br />
      Student: <code>stu12345</code> / <code>12345</code>
    </div>

    <div v-if="error" class="alert alert-danger py-2">{{ error }}</div>

    <div>
      <label class="form-label">Login</label>
      <input class="form-control" v-model="login" />
    </div>

    <div>
      <label class="form-label">Hasło</label>
      <input class="form-control" type="password" v-model="pass" />
    </div>

    <button class="btn btn-primary" :disabled="loading">
      {{ loading ? 'Logowanie...' : 'Zaloguj' }}
    </button>
  </form>
</template>