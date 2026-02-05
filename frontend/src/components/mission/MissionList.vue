<script setup lang="ts">
import { computed, onBeforeUnmount, useTemplateRef } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { VCard, VDataTable } from 'vuetify/components'
import type { Mission } from '@/types/api-types'
import MISSION_STATUS from '@/lib/mission/mission-status.ts'
import { useMissionListStore } from '@/stores/useMissionListStore.ts'
import { useUserStore } from '@/stores/useUserStore.ts'
import H4Title from '@/components/general/titles/H4Title.vue'
import MissionStatusChip from '@/components/mission/status-icon-components/MissionStatusChip.vue'
import MissionStatusButtonGroup from '@/components/mission/status-icon-components/MissionStatusButtonGroup.vue'

interface MissionListProps {
  offsetHeight?: number
}

interface Header {
  title: string
  key: string
}

interface ItemsPerPageOption {
  value: number
  title: string
}

const props = withDefaults(defineProps<MissionListProps>(), { offsetHeight: 0 })

const { t } = useI18n()
const missionListStore = useMissionListStore()
const userStore = useUserStore()

missionListStore.loadMissions()
userStore.loadUsers()

const { loading, filteredMissions, nameFilter, statusFilter } = storeToRefs(missionListStore)

const tableRef = useTemplateRef<InstanceType<typeof VDataTable>>('tableRef')
const filterRef = useTemplateRef<InstanceType<typeof VCard>>('filterRef')

const maxHeight = computed<string>(() => {
  const footer: number =
    tableRef.value?.$el.getElementsByClassName('v-data-table-footer')[0].offsetHeight ?? 0
  // -49px are the margins and paddings, -64px is the appbar
  return `calc(100vh - 49px
    - ${footer}px
    - 64px
    - ${props.offsetHeight}px
    - ${filterRef.value!.$el.offsetHeight}px)`
})

function onRowClicked(_: any, row: { item: Mission }): void {
  missionListStore.openMission(row.item.id!)
}

function getUser(id: number): string {
  return userStore.getFormattedUserById(id) ?? t('general.unknownUser')
}

onBeforeUnmount(() => {
  missionListStore.$reset()
  missionListStore.$dispose()
})

// Headers for the Vuetify data table
const headers = computed<Header[]>(() => [
  { title: t('missions.dueDate'), key: 'dueDate' },
  { title: t('general.name'), key: 'name' },
  { title: t('missions.volunteer'), key: 'userId' },
  { title: t('general.status'), key: 'status', align: 'center' },
  { title: t('missions.creator'), key: 'creatorId' },
])

// Pagination options
const itemsPerPageOptions = computed<ItemsPerPageOption[]>(() => [
  { value: 10, title: '10' },
  { value: 25, title: '25' },
  { value: 50, title: '50' },
  { value: -1, title: t('general.all') },
])
</script>

<template>
  <div>
    <v-card ref="filterRef" class="pa-3 mb-3" style="border-radius: 5px">
      <H4Title>{{ $t('general.filter') }}</H4Title>
      <div class="d-flex align-center ga-3 mt-1">
        <MissionStatusButtonGroup v-model="statusFilter" />
        <v-text-field
          v-model="nameFilter"
          class="name-filter"
          name="name-filter"
          :label="$t('missions.missionName')"
          hide-details
        />
      </div>
    </v-card>
    <v-card v-if="filterRef" class="flex-grow-1">
      <v-data-table
        ref="tableRef"
        class="h-100"
        :loading
        :headers
        :items="filteredMissions"
        :itemsPerPageOptions
        :hover="!loading"
        :height="maxHeight"
        fixed-header
        fixed-footer
        must-sort
        :header-props="{ class: 'text-primary font-weight-bold' }"
        :sort-by="[{ key: 'dueDate', order: 'asc' }]"
        @click:row="onRowClicked"
      >
        <template v-slot:loading>
          <div class="d-flex" v-for="column in 10" :key="column">
            <v-skeleton-loader v-for="row in 5" :key="row" type="text" class="flex-grow-1" />
          </div>
        </template>
        <template #item.status="{ value }">
          <MissionStatusChip :status="value as MISSION_STATUS" />
        </template>
        <template #item.userId="{ value }">
          {{ getUser(value) }}
        </template>
        <template #item.creatorId="{ value }">
          {{ getUser(value) }}
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<style scoped>
.name-filter {
  max-width: 50ch;
  max-height: 40px;
}

:deep(th):hover {
  color: rgb(var(--v-theme-secondary)) !important;
}
</style>
