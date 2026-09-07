<script setup lang="ts">
import { computed } from 'vue'
import type { Pod } from '@/types/api-types'

interface PodDialogPodIndicatorProps {
  pod: Pod
  allPods: Pod[]
}

const props = defineProps<PodDialogPodIndicatorProps>()

const currentPodIndex = computed<number>(() =>
  props.allPods.findIndex((p) => p.id === props.pod.id),
)
</script>

<template>
  <div class="d-flex ga-1">
    <div>{{ currentPodIndex + 1 }}</div>
    <div>/</div>
    <div>{{ allPods.length }}</div>
  </div>
</template>

<style scoped></style>
