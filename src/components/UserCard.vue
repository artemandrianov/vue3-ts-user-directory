<script setup lang="ts">
import type { User } from '@/types'

defineProps<{ user: User }>()
</script>

<template lang="pug">
  article.user-card
    h3.user-name {{ user.name }}
    .user-info
      span.label Email:
      a(:href="'mailto:' + user.email") {{ user.email }}
    .user-info
      span.label Компания:
      span {{ user.company.name }}
</template>

<style scoped>
.user-card {
  background: var(--card-bg);
  padding: var(--spacing-md);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  box-sizing: border-box;
}

.user-name {
  margin: 0 0 var(--spacing-sm) 0;
  color: var(--primary-color);
}

.user-info {
  display: flex;
  justify-content: space-between;
  font-size: 0.9rem;
}

.label {
  font-weight: bold;
  opacity: 0.7;
}
</style>
