<script setup lang="ts">
import { onBeforeMount } from 'vue'
import POD_STATUS, { PodStatusUtils } from '@/lib/mission/pod-status.ts'
import { usePodListStore } from '@/stores/usePodListStore.ts'
import PodListFilterButton from '@/components/pod/list/filter-buttons/PodListFilterButton.vue'

const statusOrder: POD_STATUS[] = [
  POD_STATUS.pending,
  POD_STATUS.requestedChanges,
  POD_STATUS.rejected,
  POD_STATUS.validated,
]

const podListStore = usePodListStore()
const model = defineModel<POD_STATUS[]>({ default: () => [] })

onBeforeMount(() => (model.value = [...(podListStore.query.filters?.status ?? [])]))

function selectAll(): void {
  model.value = [...statusOrder]
}

function clearSelection(): void {
  model.value = []
}
</script>

<template>
  <PodListFilterButton
    :name="$t('general.status')"
    :selected-items="model.length"
    show-select-all
    show-reset
    @selectAll="selectAll()"
    @reset="clearSelection()"
  >
    <div class="checkbox-container">
      <v-checkbox
        v-for="status in statusOrder"
        v-model="model"
        :key="status"
        :value="status"
        :color="PodStatusUtils.getColor(status)"
        :label="$t(PodStatusUtils.getTranslationKey(status))"
      >
        <template #append>
          <v-icon
            :icon="PodStatusUtils.getIcon(status)"
            :color="model.includes(status) ? PodStatusUtils.getColor(status) : ''"
          />
        </template>
      </v-checkbox>
    </div>
  </PodListFilterButton>
</template>

<style scoped>
.checkbox-container {
  max-height: 25vh;
  overflow: auto;
}
</style>
