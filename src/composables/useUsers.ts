import { reactive, computed, watch, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUsersStore } from '@/stores/users'
import type { UserFilters } from '@/types'

const parsePage = (raw: unknown): number => {
  const n = Number(raw)
  return Number.isInteger(n) && n >= 1 ? n : 1
}

export function useUsers() {
  const router = useRouter()
  const route = useRoute()
  const store = useUsersStore()

  const filters = reactive<UserFilters>({
    search: typeof route.query.search === 'string' ? route.query.search : '',
    page: parsePage(route.query.page),
    limit: 3,
  })

  const filteredUsers = computed(() => {
    const query = filters.search.trim().toLowerCase()
    if (!query) return store.allUsers
    return store.allUsers.filter(
      (u) =>
        u.name.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query),
    )
  })

  const totalCount = computed(() => filteredUsers.value.length)

  const users = computed(() => {
    const start = (filters.page - 1) * filters.limit
    return filteredUsers.value.slice(start, start + filters.limit)
  })

  const hasNextPage = computed(() => filters.page * filters.limit < totalCount.value)

  watch(
    () => ({ search: filters.search, page: filters.page }),
    ({ search, page }) => {
      router.replace({
        query: {
          search: search || undefined,
          page: page > 1 ? page : undefined,
        },
      })
    },
  )

  store.load()

  let searchTimeout: ReturnType<typeof setTimeout> | undefined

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

  onUnmounted(() => {
    clearTimeout(searchTimeout)
    store.abort()
  })

  return {
    users,
    loading: computed(() => store.loading),
    error: computed(() => store.error),
    filters,
    totalCount,
    hasNextPage,
    updateSearch,
    changePage,
  }
}