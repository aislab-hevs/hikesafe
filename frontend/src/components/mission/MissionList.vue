<script setup>
import { computed, onBeforeMount, reactive, ref } from 'vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import MissionStatusIcon from '@/components/mission/MissionStatusIcon.vue'
import MISSION_STATUS from '@/lib/mission/mission-status.js'
import { useRouter } from 'vue-router'
import useAppbar from '@/composables/useAppbar.js'

const props = defineProps({
  offsetHeight: { type: Number, default: 0 },
})

const router = useRouter()
const { appbarRef } = useAppbar()

const tableRef = ref()
const loading = ref(true)
const missions = reactive([])
const users = ref({})

const filterRef = ref()
const hideValidated = ref(false)
const nameFilter = ref('')

const maxHeight = computed(() => {
  const footer =
    tableRef.value?.$el.getElementsByClassName('v-data-table-footer')[0].offsetHeight || '0'
  // -49px are the margins and paddings
  return `calc(100vh - 49px
    - ${footer}px
    - ${appbarRef.value.height}px
    - ${props.offsetHeight}px
    - ${filterRef.value.$el.offsetHeight}px)`
})

onBeforeMount(async () => {
  const db_users = await HikeSafeService.getAllUsers()
  const db_missions = await HikeSafeService.getAllMissions()
  missions.push(...db_missions)
  db_users.forEach((user) => {
    users.value[user.id] = `${user.firstname} ${user.lastname}`
  })
  loading.value = false
})

function openMission(_, row) {
  const { id } = row.item
  router.push(`/missions/${id}`)
}

// Missions can be filtered by name and/or by the validation status.
const filteredMissions = computed(() => {
  let filtered = missions

  if (hideValidated.value) {
    filtered = filtered.filter((mission) => mission.status !== MISSION_STATUS.Validated)
  }

  if (nameFilter.value) {
    filtered = filtered.filter((mission) =>
      mission.name.toLowerCase().replace(' ', '').includes(nameFilter.value),
    )
  }

  return filtered
})

// Headers for the Vuetify data table
const headers = [
  { title: 'Due Date', key: 'dueDate' },
  { title: 'Name', key: 'name' },
  { title: 'Volunteer', key: 'userId' },
  { title: 'Status', key: 'status' },
  { title: 'Creator', key: 'creatorId' },
]

// Pagination options
const itemsPerPageOptions = [
  { value: 10, title: '10' },
  { value: 25, title: '25' },
  { value: 50, title: '50' },
  { value: -1, title: 'All' },
]
</script>

<template>
  <v-card ref="filterRef" class="pa-3 mb-3" style="border-radius: 5px">
    <h4>Filters</h4>
    <div class="d-flex ga-3 align-center">
      <v-checkbox
        v-model="hideValidated"
        color="primary"
        density="comfortable"
        hide-details
        label="Hide validated Missions"
      />
      <v-text-field
        v-model="nameFilter"
        style="max-width: 50ch; max-height: 40px"
        density="compact"
        variant="outlined"
        label="Mission Name"
        hide-details
      />
    </div>
  </v-card>
  <v-card v-if="filterRef" style="border-radius: 5px">
    <v-data-table
      :loading
      :headers
      :items="filteredMissions"
      :itemsPerPageOptions
      :hover="!loading"
      @click:row="openMission"
      :height="maxHeight"
      fixed-header
      fixed-footer
      ref="tableRef"
      must-sort
      :sort-by="[{ key: 'dueDate', order: 'asc' }]"
    >
      <template v-slot:loading>
        <div class="d-flex" v-for="column in 10" :key="column">
          <v-skeleton-loader v-for="row in 5" :key="row" type="text" class="flex-grow-1" />
        </div>
      </template>
      <template #item.status="{ value }">
        <MissionStatusIcon :status="value" />
      </template>
      <template #item.userId="{ value }">
        {{ users[value] ?? 'Unknown User' }}
      </template>
      <template #item.creatorId="{ value }">
        {{ users[value] ?? 'Unknown User' }}
      </template>
    </v-data-table>
  </v-card>
</template>

<style scoped>
:deep(.v-data-table__th) {
  font-weight: bold !important;
  color: rgb(var(--v-theme-primary));
}

:deep(.v-data-table__th):hover {
  color: rgb(var(--v-theme-secondary)) !important;
}
</style>
