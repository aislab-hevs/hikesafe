<script setup>
import { computed, onBeforeMount, reactive, ref } from 'vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import MissionStatusIcon from '@/components/mission/MissionStatusIcon.vue'
import MISSION_STATUS from '@/lib/mission/mission-status.js'

const missions = reactive([])
const users = ref({})

const hideValidated = ref(false)
const nameFilter = ref('')

onBeforeMount(async () => {
  const db_users = await HikeSafeService.getAllUsers()
  const db_missions = await HikeSafeService.getAllMissions()
  missions.push(...db_missions)
  db_users.forEach((user) => {
    users.value[user.id] = `${user.firstname} ${user.lastname}`
  })
})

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

const headers = [
  { title: 'Due Date', key: 'dueDate' },
  { title: 'Name', key: 'name' },
  { title: 'Volunteer', key: 'userId' },
  { title: 'Status', key: 'status' },
  { title: 'Creator', key: 'creatorId' },
]
</script>

<template>
  <v-card class="pa-3 mb-3" style="border-radius: 5px">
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
  <v-card style="border-radius: 5px">
    <v-data-table :headers :items="filteredMissions" hover>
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

<style scoped></style>
