<script setup>
import { mdiCheckCircleOutline, mdiCloseCircleOutline } from '@mdi/js'

defineProps({ verified: { type: Boolean, required: true } })
</script>

<template>
  <v-icon v-if="verified" :icon="mdiCheckCircleOutline" color="success" />
  <v-icon v-else :icon="mdiCloseCircleOutline" color="error" />
</template>

<style scoped></style>
