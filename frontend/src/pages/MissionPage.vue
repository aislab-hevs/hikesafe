<script setup>
import MissionMap from '@/components/mission/MissionMap.vue'
import MissionForm from '@/components/mission/MissionForm.vue'
import { onBeforeMount, ref } from 'vue'
import { useSegmentStore } from '@/stores/useSegmentStore.js'
import { useRoute, useRouter } from 'vue-router'
import HikeSafeService from '@/service/HikeSafeService.js'
import LoadingOverlay from '@/components/LoadingOverlay.vue'

const vueRoute = useRoute()
const router = useRouter()

const title = ref('Create New')
const showOnlySelected = ref(false)
const mission = ref()
const loading = ref(false)

const segmentStore = useSegmentStore()

onBeforeMount(async () => {
  const convertedId = parseInt(vueRoute.params.id, 10)
  const id = isNaN(convertedId) ? 'new' : convertedId

  segmentStore.clearSelectedSegments()
  if (typeof id === 'number') {
    title.value = 'Update'
    const loadingTimeout = setTimeout(() => (loading.value = true), 125)
    try {
      mission.value = await HikeSafeService.getMissionById(id, true)
      segmentStore.loadSelectedSegments(mission.value)
    } finally {
      clearTimeout(loadingTimeout)
      loading.value = false
    }
  }
})

function backToList() {
  router.push('/missions')
}
</script>

<template>
  <LoadingOverlay :loading />
  <div class="ma-3 flex-grow-1 d-flex flex-column">
    <div class="d-flex justify-space-between mb-3">
      <h2>{{ title }} Mission</h2>
      <v-btn color="secondary" @click="backToList">Back to list</v-btn>
    </div>
    <div class="content d-flex flex-grow-1 ga-3">
      <v-card class="pa-3 flex-grow-1" style="width: 100%">
        <MissionMap :show-selected-only="showOnlySelected" :mission />
      </v-card>
      <MissionForm v-model:show-only-selected="showOnlySelected" :mission />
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
