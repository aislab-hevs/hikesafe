<script setup lang="ts">
import { onUnmounted, ref, useTemplateRef } from 'vue'
import type { Pod } from '@/types/api-types'
import { usePodListStore } from '@/stores/usePodListStore.ts'
import H2Title from '@/components/general/titles/H2Title.vue'
import PodList from '@/components/pod/list/PodList.vue'
import PodListFilter from '@/components/pod/list/PodListFilter.vue'
import PodEditor from '@/components/pod/editor/PodEditor.vue'

const podListStore = usePodListStore()

const titleRef = useTemplateRef<HTMLDivElement>('title')

const selectedPod = ref<Pod | null>(null)
const podSelectorOpen = ref<boolean>(false)

function onPodSelected(pod: Pod): void {
  selectedPod.value = pod
  podSelectorOpen.value = true
}

onUnmounted(() => {
  podListStore.$reset()
  podListStore.$dispose()
})
</script>

<template>
  <div class="ma-3 h-100">
    <div ref="title" class="d-flex justify-space-between align-center mb-3">
      <H2Title>{{ $t('podList.podList') }}</H2Title>
      <PodListFilter />
    </div>
    <PodList
      v-if="titleRef"
      :offset-height="titleRef!.offsetHeight"
      @pod-selected="onPodSelected"
    />
    <PodEditor v-model="podSelectorOpen" :pod="selectedPod" @save="podListStore.onPodUpdated" />
  </div>
</template>

<style scoped></style>
