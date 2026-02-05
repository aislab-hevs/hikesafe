<script setup lang="ts">
import { computed } from 'vue'
import { mdiAlert, mdiAlertOctagon, mdiInformation } from '@mdi/js'
import { color, message, open } from '@/composables/useSnackbar.ts'

const icon = computed<string>(() => {
  switch (color.value) {
    case 'warning':
      return mdiAlert
    case 'error':
      return mdiAlertOctagon
    default:
      return mdiInformation
  }
})
</script>

<template>
  <v-snackbar
    v-model="open"
    class="d-flex flex-column justify-end"
    :timeout="3000"
    :color
    location="bottom right"
  >
    <div class="d-flex align-center">
      <v-icon class="mr-2" :icon />
      <span>{{ message }}</span>
    </div>
  </v-snackbar>
</template>

<style scoped></style>
