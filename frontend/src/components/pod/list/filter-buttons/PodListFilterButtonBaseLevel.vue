<script setup lang="ts">
import { onBeforeMount, ref } from 'vue'
import { usePodListStore } from '@/stores/usePodListStore.ts'
import PodListFilterButton from '@/components/pod/list/filter-buttons/PodListFilterButton.vue'

interface PodListFilterButtonBaseLevelProps {
  level: 'technicalLevel' | 'riskLevel'
}

const podListStore = usePodListStore()

const props = defineProps<PodListFilterButtonBaseLevelProps>()
const model = defineModel<[number, number]>({ default: () => [1, 5] })

const value = ref<[number, number]>([1, 5])

onBeforeMount(() => {
  value.value = [...(podListStore.query.filters?.levels[props.level] ?? [1, 5])]
})

function updateModel(newValue: [number, number]): void {
  model.value = [...newValue]
}

function clearSelection(): void {
  value.value = [1, 5]
  model.value = [1, 5]
}
</script>

<template>
  <PodListFilterButton
    :name="$t(`fieldNames.${level}`)"
    :selected-items="value[0] != 1 || value[1] != 5 ? 1 : 0"
    show-reset
    @reset="clearSelection()"
  >
    <v-range-slider
      v-model="value"
      hide-details
      :min="1"
      :max="5"
      :step="1"
      show-ticks="always"
      @end="updateModel"
    >
      <template #prepend>
        <div class="mr-2">1</div>
      </template>
      <template #append>
        <div class="ml-2">5</div>
      </template>
    </v-range-slider>
  </PodListFilterButton>
</template>

<style scoped></style>
