<script setup>
import MissionMap from '@/components/mission/MissionMap.vue'
import MissionForm from '@/components/mission/MissionForm.vue'
import { onBeforeMount, ref } from 'vue'
import { useSegmentStore } from '@/stores/useSegmentStore.js'

const showOnlySelected = ref(false)
const segmentStore = useSegmentStore()

onBeforeMount(() => segmentStore.clearSelectedSegments())
</script>

<template>
  <div class="pa-3 flex-grow-1 d-flex flex-column pt-2">
    <h2 class="mb-1">Create New Mission</h2>
    <div class="content d-flex flex-grow-1 ga-3">
      <v-card class="pa-3 flex-grow-1" style="width: 100%">
        <MissionMap :show-selected-only="showOnlySelected" />
      </v-card>
      <MissionForm v-model:show-only-selected="showOnlySelected" />
    </div>
  </div>
</template>

<style scoped>
.content {
  width: 100%;
}

.content > div {
  width: 50%;
}
</style>
