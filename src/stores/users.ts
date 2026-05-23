import { ref } from 'vue'
import { defineStore } from 'pinia'
import { fetchUsers } from '@/api/users'
import type { User } from '@/types'

export const useUsersStore = defineStore('users', () => {
  const allUsers = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  let abortController: AbortController | null = null

  const load = async () => {
    abortController?.abort()
    abortController = new AbortController()

    loading.value = true
    error.value = null

    try {
      allUsers.value = await fetchUsers(abortController.signal)
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return
      error.value = 'Не удалось загрузить список пользователей'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  const abort = () => {
    abortController?.abort()
  }

  return { allUsers, loading, error, load, abort }
})