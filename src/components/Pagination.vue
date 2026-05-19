<script setup lang="ts">
defineProps<{
  currentPage: number
  hasNext: boolean
}>()
defineEmits<{ (e: 'change', page: number): void }>()
</script>

<template lang="pug">
  .pagination
    button.btn(
      :disabled="currentPage === 1" 
      @click="$emit('change', currentPage - 1)"
    ) Назад
    
    span.page-info Страница {{ currentPage }}
    
    button.btn(
      :disabled="!hasNext" 
      @click="$emit('change', currentPage + 1)"
    ) Вперед
</template>

<style scoped>
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-md);
  padding-top: var(--spacing-md);
}

.btn {
  padding: var(--spacing-sm) var(--spacing-md);
  background: var(--primary-color);
  color: white;
  border: none;
  border-radius: var(--border-radius);
  cursor: pointer;
}

.btn:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
