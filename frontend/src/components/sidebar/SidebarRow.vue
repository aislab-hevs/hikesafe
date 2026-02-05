<script setup lang="ts">
interface SidebarRowProps {
  icon: string
  path: string
}

defineProps<SidebarRowProps>()
</script>

<template>
  <v-list-item class="sidebar-item" active-class="active" link :to="path" :prepend-icon="icon">
    <template #title>
      <slot>Title</slot>
    </template>
  </v-list-item>
</template>

<style scoped>
.sidebar-item {
  transition:
    border-left-width 100ms ease-in-out,
    border-left-color 250ms ease-in-out;
  border-left-width: 0;
  border-left-style: solid;
  border-left-color: rgb(var(--v-theme-primary-darken-1));
}

.sidebar-item:hover {
  border-left-width: 4px;
  border-left-color: rgb(var(--v-theme-primary-darken-1));
}

.sidebar-item.active {
  border-left-width: 4px;
  border-left-color: rgb(var(--v-theme-primary));
}

.sidebar-item.active:deep(i) {
  transition: color 250ms ease-in-out;
  color: rgb(var(--v-theme-primary));
}

.sidebar-item:not(.active):hover:deep(i) {
  color: rgb(var(--v-theme-primary-darken-1));
  opacity: 1;
}
</style>
