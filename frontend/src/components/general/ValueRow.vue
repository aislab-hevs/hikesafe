<script setup>
defineProps({
  topBorder: { type: Boolean, default: false },
  bottomBorder: { type: Boolean, default: true },
})
</script>

<template>
  <div
    class="d-flex align-center justify-space-between value-row"
    :class="{ 'top-border': topBorder, 'bottom-border': bottomBorder }"
  >
    <slot />
  </div>
</template>

<style scoped>
.value-row {
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.top-border {
  border-top: solid 1px;
  border-top-color: rgba(var(--v-theme-surface-variant), 0.5);
}

.bottom-border {
  border-bottom: solid 1px;
  border-bottom-color: rgba(var(--v-theme-surface-variant), 0.5);
}
</style>
