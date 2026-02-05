<script setup lang="ts">
import { mdiCheckCircle, mdiCloseCircle } from '@mdi/js'

interface PodFeatureProps {
  name: string
  available?: boolean
}

withDefaults(defineProps<PodFeatureProps>(), { available: false })
</script>

<template>
  <div class="d-flex align-center">
    <v-icon v-if="available" :icon="mdiCheckCircle" color="success" />
    <v-icon v-else :icon="mdiCloseCircle" color="error" />
    <span class="ml-3 py-1 px-0">{{ name }}</span>
  </div>
</template>

<style scoped></style>
