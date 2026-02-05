<script setup lang="ts">
import { storeToRefs } from 'pinia'
import type { PodFeature, PodLevel } from '@/lib/pod/pod-choices.ts'
import { usePodEditorStore } from '@/stores/usePodEditorStore.ts'
import PodLevelField from '@/components/pod/fields/PodLevelField.vue'
import H2Title from '@/components/general/titles/H2Title.vue'
import PodFeatureCheckbox from '@/components/pod/fields/PodFeatureCheckbox.vue'

export interface PodEditorSectionProps {
  title?: string
  levels?: PodLevel[]
  features?: PodFeature[]
}

defineProps<PodEditorSectionProps>()

const podEditorStore = usePodEditorStore()
const { tempPod } = storeToRefs(podEditorStore)
</script>

<template>
  <div class="d-flex flex-column ga-3">
    <H2Title v-if="title">{{ title }}</H2Title>
    <div v-if="tempPod && levels" class="category-section">
      <PodLevelField v-for="level in levels" :key="level" v-model="tempPod" :level-name="level" />
    </div>
    <div v-if="tempPod && features" class="category-section">
      <PodFeatureCheckbox
        v-for="feature in features"
        :key="feature"
        v-model="tempPod"
        :feature-name="feature"
      />
    </div>
  </div>
</template>

<style scoped>
.category-section {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
</style>
