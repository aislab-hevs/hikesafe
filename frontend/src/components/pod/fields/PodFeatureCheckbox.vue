<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Pod } from '@/types/api-types'
import type { PodFeature } from '@/lib/pod/pod-choices.ts'

interface PodFeatureCheckboxProps {
  featureName: PodFeature
}

const model = defineModel<Pod>()
const props = defineProps<PodFeatureCheckboxProps>()

const feature = ref<boolean>(model.value?.[props.featureName] ?? false)

watch(
  () => model.value?.[props.featureName],
  () => (feature.value = model.value?.[props.featureName] ?? false),
)

watch(feature, () => {
  if (!model.value) return
  model.value[props.featureName] = feature.value
})
</script>

<template>
  <v-checkbox v-model="feature" :label="$t(`podChoices.title.${featureName}`)" />
</template>

<style scoped></style>
