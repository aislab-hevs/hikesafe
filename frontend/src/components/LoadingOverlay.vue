<script setup lang="ts">
import { ref, watchEffect } from 'vue'

interface LoadingOverlayProps {
  loading: boolean
}

const props = withDefaults(defineProps<LoadingOverlayProps>(), { loading: false })

const open = ref<boolean>(props.loading)

watchEffect(() => (open.value = props.loading))
</script>

<template>
  <v-overlay
    v-model="open"
    class="d-flex align-center justify-center"
    persistent
    scroll-strategy="block"
  >
    <v-progress-circular indeterminate size="50" color="primary" />
  </v-overlay>
</template>

<style scoped></style>
