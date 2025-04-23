<script setup>
import { color, message, open } from '@/composables/useSnackbar.js'
import { computed } from 'vue'

const icon = computed(() => {
  switch (color.value) {
    case 'warning':
      return 'warning'
    case 'error':
      return 'report'
    default:
      return 'info'
  }
})
</script>

<template>
  <v-snackbar
    class="d-flex flex-column justify-end"
    v-model="open"
    :timeout="3000"
    :color="color"
    location="bottom-right"
  >
    <div class="d-flex align-center">
      <v-icon :icon="icon" style="margin-right: 8px" />
      <span>{{ message }}</span>
    </div>
  </v-snackbar>
</template>

<style scoped></style>
