<script setup>
import { color, message, open } from '@/composables/useSnackbar.js'
import { computed } from 'vue'
import { mdiAlert, mdiAlertOctagon, mdiInformation } from '@mdi/js'

const icon = computed(() => {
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
