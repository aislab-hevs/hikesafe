<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import type { Pod, User } from '@/types/api-types'
import { MissionStatusUtils } from '@/lib/mission/mission-status.ts'
import POD_STATUS from '@/lib/mission/pod-status.ts'
import { useMissionStore } from '@/stores/useMissionStore.ts'
import {
  mdiAccount,
  mdiAlert,
  mdiAlertOctagon,
  mdiArrowLeftRight,
  mdiSwapHorizontalVariant,
} from '@mdi/js'
import { useUserStore } from '@/stores/useUserStore.ts'
import KpiCard from '@/components/general/kpi/KpiCard.vue'
import MissionStatusChip from '@/components/mission/status-icon-components/MissionStatusChip.vue'
import KpiProgressCard from '@/components/general/kpi/KpiProgressCard.vue'
import H2Title from '@/components/general/titles/H2Title.vue'

const missionStore = useMissionStore()
const userStore = useUserStore()
const { t } = useI18n()

const { mission } = storeToRefs(missionStore)

const color = computed<string>(() => MissionStatusUtils.getColor(mission.value!.status!))

const segmentCount = computed<number>(() => mission.value?.segments?.length ?? 0)
const missionLength = computed<string>(() => (missionStore.missionLength / 1000).toFixed(2))

const maxTechnicalLevel = computed<number>(() =>
  mission.value!.pods!.reduce((max: number, pod: Pod) => Math.max(max, pod.technicalLevel), 1),
)
const maxRiskLevel = computed<number>(() =>
  mission.value!.pods!.reduce((max: number, pod: Pod) => Math.max(max, pod.riskLevel), 1),
)

const creator = computed<string>(() => getUser(mission.value?.creatorId))
const volunteer = computed<string>(() => getUser(mission.value?.userId))

const validatedPods = computed<number>(
  () => (mission.value?.pods ?? []).filter((pod: Pod) => pod.status == POD_STATUS.validated).length,
)

function getUser(id: number | undefined) {
  if (!id) return t('general.unknownUser')

  const user: User | undefined = userStore.getUserById(id)
  if (!user) return t('general.unknownUser')

  return `${user.firstname} ${user.lastname}`
}
</script>

<template>
  <div class="d-flex flex-column ga-3">
    <v-row class="ma-1">
      <v-col>
        <H2Title>{{ mission?.name }}</H2Title>
      </v-col>
      <v-col class="text-center" cols="auto">
        <H2Title>{{ $t('missions.missionDetails') }}</H2Title>
      </v-col>
      <v-col class="text-right">
        <MissionStatusChip :status="mission!.status!" />
      </v-col>
    </v-row>
    <v-divider />
    <KpiCard :title="$t('missions.dueDate')" :content="mission!.dueDate!" :color />
    <div class="d-flex justify-space-between ga-3">
      <KpiCard
        :title="$t('missions.numberOfSelectedSegments')"
        :content="segmentCount.toString()"
        :icon="mdiSwapHorizontalVariant"
        :color
      />
      <KpiCard
        :title="$t('missions.totalSegmentDistance')"
        :content="missionLength"
        unit="km"
        :icon="mdiArrowLeftRight"
        :color
      />
    </div>
    <div class="d-flex justify-space-between ga-3">
      <KpiCard
        :title="$t('fieldNames.technicalLevel')"
        :content="maxTechnicalLevel.toString()"
        :icon="mdiAlertOctagon"
        :color
      />
      <KpiCard
        :title="$t('fieldNames.riskLevel')"
        :content="maxRiskLevel.toString()"
        :icon="mdiAlert"
        :color
      />
    </div>
    <div class="d-flex justify-space-between ga-3">
      <KpiCard :title="$t('missions.creator')" :content="creator" :icon="mdiAccount" :color />
      <KpiCard :title="$t('missions.volunteer')" :content="volunteer" :icon="mdiAccount" :color />
    </div>
    <KpiProgressCard
      :title="$t('missions.podProgress')"
      :itemName="$t('missions.podsValidated')"
      :current="validatedPods"
      :max="mission?.pods?.length ?? 0"
      :color
    />
  </div>
</template>

<style scoped></style>
