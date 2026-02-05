<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import dayjs, { Dayjs } from 'dayjs'
import { mdiArrowLeftRight, mdiContentSave, mdiDelete, mdiSwapHorizontalVariant } from '@mdi/js'
import type { Mission, User } from '@/types/api-types'
import useConfirm from '@/composables/useConfirm.ts'
import { useMissionStore } from '@/stores/useMissionStore.ts'
import { useSegmentStore } from '@/stores/useSegmentStore.ts'
import { useUserStore } from '@/stores/useUserStore.ts'
import DatePicker from '@/components/general/DatePicker.vue'
import H2Title from '@/components/general/titles/H2Title.vue'
import KpiCard from '@/components/general/kpi/KpiCard.vue'

interface MissionFormProps {
  showOnlySelected: boolean
}

interface MissionFormEmits {
  'update:showOnlySelected': [boolean]
}

withDefaults(defineProps<MissionFormProps>(), { showOnlySelected: false })
defineEmits<MissionFormEmits>()

const name = ref<string>('')
const volunteer = ref<number | null>(null)
const date = ref<Dayjs>(dayjs())
const reference = ref<boolean>(false)

const missionStore = useMissionStore()
const segmentStore = useSegmentStore()
const userStore = useUserStore()
const router = useRouter()

const { openDialog } = useConfirm()

const { mission } = storeToRefs(missionStore)
const { users, loading } = storeToRefs(userStore)

// The required fields are name, volunteer and date
const formValid = computed<boolean>(() => !!(name.value && volunteer.value && date.value))

const volunteerOptions = computed<{ title: string; value: number }[]>(() =>
  users.value.map((user: User) => ({
    title: `${user.firstname} ${user.lastname} (${user.email})`,
    value: user.id,
  })),
)

// Load mission data
watch(
  mission,
  () => {
    if (!mission.value) return
    name.value = mission.value.name
    volunteer.value = mission.value.userId || null
    reference.value = mission.value.reference
    date.value = dayjs(mission.value.dueDate)
  },
  { immediate: true },
)

async function handleSave(): Promise<void> {
  const missionData: Mission = {
    name: name.value,
    userId: volunteer.value!,
    dueDate: date.value.format('YYYY-MM-DD'),
    reference: reference.value,
    segments: segmentStore.selectedSegments,
  }

  if (mission.value?.id) await missionStore.updateMission(missionData)
  else await missionStore.createMission(missionData)

  await router.push('/missions')
}

function handleDelete(): void {
  openDialog('missions.deleteMission', 'missions.deleteMissionContent', missionStore.deleteMission)
}
</script>

<template>
  <v-card class="pa-3 d-flex flex-column ga-3">
    <template v-if="segmentStore.selectedSegments.length">
      <div class="d-flex flex-column ga-2">
        <div class="d-flex justify-space-between align-center">
          <H2Title>{{ $t('missions.selectionInfo') }}</H2Title>
          <v-checkbox
            :label="$t('missions.showSelectedSegmentsOnly')"
            @update:modelValue="(value: any) => $emit('update:showOnlySelected', value as boolean)"
          />
        </div>
        <div class="d-flex ga-3">
          <KpiCard
            :title="$t('missions.numberOfSelectedSegments')"
            :content="segmentStore.selectedSegments.length.toString()"
            :icon="mdiSwapHorizontalVariant"
          />
          <KpiCard
            :title="$t('missions.totalSegmentDistance')"
            :content="segmentStore.totalSegmentsLength"
            unit="km"
            :icon="mdiArrowLeftRight"
          />
        </div>
      </div>
      <v-divider />
      <div class="d-flex flex-column ga-3 h-100">
        <div class="d-flex justify-space-between align-center">
          <H2Title>{{ $t('missions.missionSettings') }}</H2Title>
          <v-checkbox v-model="reference" :label="$t('missions.referenceMission')" />
        </div>
        <div class="d-flex ga-3 flex-column">
          <v-text-field
            v-model="name"
            density="comfortable"
            :label="$t('missions.missionName')"
            hide-details="auto"
            name="mission-name"
            maxlength="50"
          />
          <v-select
            v-model="volunteer"
            density="comfortable"
            :label="$t('missions.volunteer')"
            hide-details="auto"
            name="volunteer"
            :items="volunteerOptions"
            :loading
          />
        </div>
        <DatePicker v-model="date" :label="$t('missions.dueDate')" name="due-date" />
        <v-divider class="mt-auto" />
        <div class="d-flex ga-3">
          <v-btn
            class="flex-1-1-0"
            color="primary"
            :prepend-icon="mdiContentSave"
            :disabled="!formValid"
            @click="handleSave"
          >
            {{ $t(mission?.id ? 'missions.updateMission' : 'missions.createNewMission') }}
          </v-btn>
          <v-btn
            v-if="mission?.id"
            class="flex-1-1-0"
            color="error"
            :prepend-icon="mdiDelete"
            @click="handleDelete()"
          >
            {{ $t('missions.deleteMission') }}
          </v-btn>
        </div>
      </div>
    </template>
    <div v-else class="d-flex flex-column flex-grow-1 justify-center align-center">
      <H2Title>{{ $t('missions.noSegmentSelectedTitle') }}</H2Title>
      <div>{{ $t('missions.noSegmentSelectedBody') }}</div>
    </div>
  </v-card>
</template>

<style scoped></style>
