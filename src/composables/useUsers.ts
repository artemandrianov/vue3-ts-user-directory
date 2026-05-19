import { ref, reactive, computed, watch, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { fetchUsers } from '@/api/users'
import type { User, UserFilters } from '@/types'

export function useUsers() {
  const router = useRouter()
  const route = useRoute()

  const allUsers = ref<User[]>([])
  const users = ref<User[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const totalCount = ref(0)

  const filters = reactive<UserFilters>({
    search: (route.query.search as string) || '',
    page: Number(route.query.page) || 1,
    limit: 3,
  })

  const hasNextPage = computed(() => filters.page * filters.limit < totalCount.value)

  const applyFilters = () => {
    const query = filters.search.trim().toLowerCase()

    const filtered = query
      ? allUsers.value.filter(
          (u) =>
            u.name.toLowerCase().includes(query) ||
            u.email.toLowerCase().includes(query),
        )
      : allUsers.value

    totalCount.value = filtered.length

    const start = (filters.page - 1) * filters.limit
    users.value = filtered.slice(start, start + filters.limit)
  }

  let controller = new AbortController()

  const loadData = async () => {
    controller.abort()
    controller = new AbortController()

    loading.value = true
    error.value = null

    try {
      allUsers.value = await fetchUsers()
      applyFilters()
    } catch (e) {
      if (e instanceof DOMException && e.name === 'AbortError') return
      error.value = 'Не удалось загрузить список пользователей'
      console.error(e)
    } finally {
      loading.value = false
    }
  }

  watch(
    filters,
    () => {
      router.replace({
        query: {
          search: filters.search || undefined,
          page: filters.page > 1 ? filters.page : undefined,
        },
      })

      if (allUsers.value.length) {
        applyFilters()
      } else {
        loadData()
      }
    },
    { immediate: true },
  )

  onUnmounted(() => controller.abort())

  let searchTimeout: ReturnType<typeof setTimeout>

  const updateSearch = (val: string) => {
    clearTimeout(searchTimeout)
    searchTimeout = setTimeout(() => {
      filters.search = val
      filters.page = 1
    }, 300)
  }

  const changePage = (newPage: number) => {
    filters.page = newPage
  }

  return {
    users,
    loading,
    error,
    filters,
    totalCount,
    hasNextPage,
    updateSearch,
    changePage,
  }
}