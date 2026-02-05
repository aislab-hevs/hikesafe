<script setup lang="ts">
import { mdiCheckCircleOutline, mdiCloseCircleOutline } from '@mdi/js'

interface VerifiedIconProps {
  verified?: boolean
}

withDefaults(defineProps<VerifiedIconProps>(), { verified: true })
</script>

<template>
  <v-icon v-if="verified" :icon="mdiCheckCircleOutline" color="success" />
  <v-icon v-else :icon="mdiCloseCircleOutline" color="error" />
</template>

<style scoped></style>
