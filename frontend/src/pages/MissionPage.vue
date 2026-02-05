<script setup lang="ts">
import { computed, onUnmounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import MISSION_STATUS from '@/lib/mission/mission-status.ts'
import { useSegmentStore } from '@/stores/useSegmentStore.ts'
import { useMissionStore } from '@/stores/useMissionStore.ts'
import { useUserStore } from '@/stores/useUserStore.ts'
import H2Title from '@/components/general/titles/H2Title.vue'
import LoadingOverlay from '@/components/LoadingOverlay.vue'
import MissionDetailsView from '@/components/mission/status-page-components/MissionDetailsView.vue'
import MissionToDo from '@/components/mission/status-page-components/MissionToDo.vue'
import MissionToValidate from '@/components/mission/status-page-components/MissionToValidate.vue'

const vueRoute = useRoute()
const router = useRouter()

const loading = ref<boolean>(false)

const missionStore = useMissionStore()
const segmentStore = useSegmentStore()
const userStore = useUserStore()
userStore.loadUsers()

const { mission } = storeToRefs(missionStore)

const convertedId = parseInt(vueRoute.params.id as string, 10)
const id = isNaN(convertedId) ? 'new' : convertedId

const title = computed<string>(() =>
  mission.value?.id ? 'missions.updateMission' : 'missions.createNewMission',
)

async function loadData(): Promise<void> {
  const loadingTimeout = setTimeout(() => (loading.value = true), 125)
  try {
    await missionStore.loadMission(id as number, true)
  } finally {
    clearTimeout(loadingTimeout)
    loading.value = false
  }
}

if (typeof id === 'number') loadData()

function backToList(): void {
  router.push('/missions')
}

onUnmounted(() => {
  missionStore.$reset()
  missionStore.$dispose()
  segmentStore.$reset()
  segmentStore.$dispose()
})
</script>

<template>
  <LoadingOverlay :loading />
  <div class="ma-3 flex-grow-1 d-flex flex-column">
    <div class="d-flex justify-space-between mb-3 align-center">
      <H2Title>{{ $t(title) }}</H2Title>
      <v-btn color="secondary" @click="backToList">{{ $t('missions.backToList') }}</v-btn>
    </div>
    <MissionToDo v-if="!mission || mission?.status == MISSION_STATUS.ToDo" />
    <MissionToValidate v-else-if="mission?.status == MISSION_STATUS.ToValidate" />
    <MissionDetailsView v-else />
  </div>
</template>

<style scoped></style>
