<script setup lang="ts">
const searchQuery = defineModel<string>()
</script>

<template lang="pug">
  .filter-wrapper
    input.search-input(
      v-model="searchQuery" 
      placeholder="Поиск по имени или email..."
    )
</template>

<style scoped>
.filter-wrapper {
  width: 100%;
}

.search-input {
  width: 100%;
  padding: var(--spacing-md);
  border: 1px solid #ddd;
  border-radius: var(--border-radius);
  font-size: 16px;
  box-sizing: border-box;
}

.search-input:focus {
  outline: 2px solid var(--primary-color);
  border-color: transparent;
}
</style>
