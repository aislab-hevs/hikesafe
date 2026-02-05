<script setup lang="ts">
import { onBeforeMount } from 'vue'
import POD_TYPE, { PodTypeUtils } from '@/lib/pod/pod-type.ts'
import { usePodListStore } from '@/stores/usePodListStore.ts'
import PodListFilterButton from '@/components/pod/list/filter-buttons/PodListFilterButton.vue'

const podListStore = usePodListStore()
const model = defineModel<POD_TYPE[]>({ default: () => [] })

onBeforeMount(() => (model.value = [...(podListStore.query.filters?.types ?? [])]))

function selectAll(): void {
  model.value = Object.values(POD_TYPE)
}

function clearSelection(): void {
  model.value = []
}
</script>

<template>
  <PodListFilterButton
    :name="$t('podEditor.podType')"
    :selected-items="model.length"
    show-select-all
    show-reset
    @selectAll="selectAll()"
    @reset="clearSelection()"
  >
    <div class="checkbox-container">
      <v-checkbox
        v-for="type in Object.values(POD_TYPE)"
        v-model="model"
        :key="type"
        :value="type"
        :label="$t(PodTypeUtils.getTranslationKey(type))"
      />
    </div>
  </PodListFilterButton>
</template>

<style scoped>
.checkbox-container {
  max-height: 25vh;
  overflow: auto;
}
</style>
