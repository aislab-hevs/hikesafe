<script setup>
import { ref, watchEffect } from 'vue'

const props = defineProps({
  loading: { type: Boolean, default: false },
})

const open = ref(props.loading)

watchEffect(() => {
  open.value = props.loading
})
</script>

<template>
  <v-overlay v-model="open" class="spinner" persistent scroll-strategy="block">
    <v-progress-circular indeterminate size="50" color="primary" />
  </v-overlay>
</template>

<style scoped>
.spinner {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
