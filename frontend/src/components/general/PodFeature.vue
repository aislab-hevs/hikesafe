<script setup>
import { mdiCheckCircle, mdiCloseCircle } from '@mdi/js'

defineProps({
  name: { type: String, required: true },
  available: { type: Boolean, default: false },
})
</script>

<template>
  <div class="d-flex align-center">
    <v-icon v-if="available" :icon="mdiCheckCircle" color="success" />
    <v-icon v-else :icon="mdiCloseCircle" color="error" />
    <span style="margin-left: 0.75rem; padding: 4px 0">{{ name }}</span>
  </div>
</template>

<style scoped></style>
