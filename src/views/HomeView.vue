<script setup lang="ts">
import { useUsers } from '@/composables/useUsers'
import UserFilters from '@/components/UserFilters.vue'
import UserCard from '@/components/UserCard.vue'
import Pagination from '@/components/Pagination.vue'

const {
  users,
  loading,
  error,
  filters,
  hasNextPage,
  updateSearch,
  changePage,
} = useUsers()
</script>

<template lang="pug">
  main.container
    h1.title Список сотрудников

    UserFilters(
      :model-value="filters.search"
      @update:model-value="updateSearch"
    )

    .content-area
      p(v-if="error").error {{ error }}
      p(v-else-if="loading").loading Загрузка...

      .user-grid(v-else-if="users.length")
        UserCard(
          v-for="user in users"
          :key="user.id"
          :user="user"
        )

      .empty(v-else) Ничего не найдено

    Pagination(
      v-if="!loading && !error"
      :current-page="filters.page"
      :has-next="hasNextPage"
      @change="changePage"
    )
</template>

<style scoped>
.container {
  margin: 0 auto;
  height: var(--app-height);
  box-sizing: border-box;
}

.title {
  text-align: center;
  margin: 0;
  color: var(--text-color);
}

.content-area {
  flex: 1;
  overflow-y: auto;
  min-height: 0;
}

.user-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: var(--spacing-md);
}

.error {
  color: red;
  text-align: center;
}

.loading,
.empty {
  text-align: center;
  margin-top: var(--spacing-lg);
  color: var(--text-color);
  opacity: 0.7;
}
</style>