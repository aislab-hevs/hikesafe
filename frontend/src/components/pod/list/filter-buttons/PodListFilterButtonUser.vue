<script setup lang="ts">
import { computed, onBeforeMount } from 'vue'
import { storeToRefs } from 'pinia'
import { usePodListStore } from '@/stores/usePodListStore.ts'
import { useUserStore } from '@/stores/useUserStore.ts'
import PodListFilterButton from '@/components/pod/list/filter-buttons/PodListFilterButton.vue'

interface PodListFilterItem {
  id: number
  name: string
}

const podListStore = usePodListStore()
const userStore = useUserStore()
const { users } = storeToRefs(userStore)

const model = defineModel<number[]>({ default: () => [] })

onBeforeMount(() => {
  model.value = [...(podListStore.query.filters?.users ?? [])]
})

const listItems = computed<PodListFilterItem[]>(() =>
  users.value.map((user) => ({ id: user.id, name: `${user.firstname} ${user.lastname}` })),
)

function selectAll(): void {
  model.value = users.value.map((user) => user.id)
}

function clearSelection(): void {
  model.value = []
}
</script>

<template>
  <PodListFilterButton
    :name="$t('general.users')"
    :selected-items="model.length"
    show-select-all
    show-reset
    @selectAll="selectAll()"
    @reset="clearSelection()"
  >
    <div class="checkbox-container">
      <v-checkbox
        v-for="user in listItems"
        v-model="model"
        :key="user.id"
        :value="user.id"
        :label="user.name"
      />
    </div>
  </PodListFilterButton>
</template>

<style scoped>
.checkbox-container {
  max-height: 25vh;
}
</style>
