<script lang="ts" setup>
import { ref, watch } from 'vue'
import type { Pod } from '@/types/api-types'

const model = defineModel<Pod>()
const description = ref<string>(model.value?.description ?? '')

watch(
  () => model.value?.description,
  () => (description.value = model.value?.description ?? ''),
)

watch(description, () => {
  if (!model.value) return
  model.value.description = description.value
})
</script>

<template>
  <v-textarea
    v-model="description"
    :label="$t('podEditor.podDescription')"
    no-resize
    :counter="250"
    maxlength="250"
    persistent-counter
  />
</template>

<style scoped></style>
