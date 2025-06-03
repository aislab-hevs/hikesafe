<script setup>
import { computed, onBeforeMount, ref, watch } from 'vue'
import { mdiContentSave, mdiDelete } from '@mdi/js'
import dayjs from 'dayjs'
import DatePicker from '@/components/general/DatePicker.vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import { useSegmentStore } from '@/stores/useSegmentStore.js'
import { useRouter } from 'vue-router'

const props = defineProps({
  showOnlySelected: { type: Boolean, default: false },
  mission: { type: Object },
})
const emit = defineEmits(['update:showOnlySelected'])

const name = ref('')
const volunteerOptions = ref([])
const volunteer = ref()
const date = ref(dayjs())
const reference = ref(false)

// Store is used, because multiple components need access to the segments.
const segmentStore = useSegmentStore()
const router = useRouter()

// The length of each segment is already calculated, they only need to be summed up
const segmentLength = computed(() => {
  const meters = segmentStore.selectedSegments.reduce((total, segment) => total + segment.length, 0)
  return (meters / 1000).toFixed(2)
})

// The required fields are name, volunteer and date
const formValid = computed(() => name.value && volunteer.value && date.value)

onBeforeMount(async () => {
  const users = await HikeSafeService.getAllUsers()
  volunteerOptions.value = users.map((user) => ({
    title: `${user.firstname} ${user.lastname} (${user.email})`,
    value: user.id,
  }))
})

// Load mission data
const unwatch = watch(
  () => props.mission,
  () => {
    if (!props.mission) return
    name.value = props.mission.name
    volunteer.value = props.mission.userId
    reference.value = props.mission.reference
    date.value = dayjs(props.mission.dueDate)
    unwatch()
  },
)

async function handleSave() {
  const mission = {
    name: name.value,
    userId: volunteer.value,
    due_date: date.value.format('YYYY-MM-DD'),
    reference: reference.value,
    segments: segmentStore.selectedSegments,
  }

  if (props.mission) await HikeSafeService.updateMissionById(props.mission.id, mission)
  else await HikeSafeService.createMission(mission)

  router.push('/missions')
}

async function handleDelete() {
  await HikeSafeService.deleteMission(props.mission.id)
  router.push('/missions')
}
</script>

<template>
  <v-card class="pa-3 d-flex flex-column ga-3">
    <template v-if="segmentStore.selectedSegments.length">
      <div class="d-flex flex-column ga-3">
        <div class="d-flex justify-space-between align-center">
          <h2>Selection Info</h2>
          <v-checkbox
            label="Show selected segments only"
            hide-details
            density="compact"
            color="primary"
            @update:modelValue="(value) => emit('update:showOnlySelected', value)"
          />
        </div>
        <div>Number of selected segments: {{ segmentStore.selectedSegments.length }}</div>
        <div>Total distance of selected segments: {{ segmentLength }}km</div>
      </div>
      <v-divider />
      <div class="d-flex flex-column ga-3">
        <div class="d-flex justify-space-between align-center">
          <h2>Mission Settings</h2>
          <v-checkbox
            v-model="reference"
            label="Reference Mission"
            hide-details
            density="compact"
            color="primary"
          />
        </div>
        <div class="d-flex ga-3 flex-column">
          <v-text-field
            v-model="name"
            variant="outlined"
            density="comfortable"
            label="Mission Name"
            hide-details="auto"
            name="mission-name"
            maxlength="50"
          />
          <v-select
            v-model="volunteer"
            variant="outlined"
            density="comfortable"
            label="Volunteer"
            hide-details="auto"
            name="volunteer"
            :items="volunteerOptions"
          />
        </div>
        <DatePicker v-model="date" label="Due date" name="due-date" />
        <div class="d-flex ga-3">
          <v-btn
            color="primary"
            :prepend-icon="mdiContentSave"
            @click="handleSave"
            :disabled="!formValid"
            class="flex-grow-1"
          >
            {{ mission ? 'Update Mission' : 'Create New Mission' }}
          </v-btn>
          <v-btn
            v-if="mission"
            color="error"
            :prepend-icon="mdiDelete"
            @click="handleDelete"
            class="flex-grow-1"
          >
            Delete Mission
          </v-btn>
        </div>
      </div>
    </template>
    <div v-else class="d-flex flex-column flex-grow-1 justify-center align-center">
      <h2>Start by selecting some segments</h2>
      <div>Click on a segment to add/remove it</div>
    </div>
  </v-card>
</template>

<style scoped></style>
