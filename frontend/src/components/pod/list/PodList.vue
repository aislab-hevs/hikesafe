<script setup lang="ts">
import { computed, toRaw, useTemplateRef } from 'vue'
import { VDataTable } from 'vuetify/components'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import dayjs from 'dayjs'
import { mdiAlert, mdiAlertOctagon } from '@mdi/js'
import type { Pod, PodQuery } from '@/types/api-types'
import { dangerColors } from '@/lib/danger-colors.ts'
import Formatter from '@/lib/formatter.ts'
import type POD_STATUS from '@/lib/mission/pod-status.ts'
import POD_TYPE, { PodTypeUtils } from '@/lib/pod/pod-type.ts'
import { usePodListStore } from '@/stores/usePodListStore.ts'
import { useUserStore } from '@/stores/useUserStore.ts'
import PodStatusChip from '@/components/pod/PodStatusChip.vue'

interface PodListProps {
  offsetHeight: number
}

interface PodListEmits {
  podSelected: [Pod]
}

interface VDataTableOptions {
  page: number
  itemsPerPage: number
  sortBy: { key: string; order: 'asc' | 'desc' }[]
}

const props = defineProps<PodListProps>()
defineEmits<PodListEmits>()

const { t } = useI18n()

const userStore = useUserStore()
userStore.loadUsers()
const podListStore = usePodListStore()
const { pods, total, loading, query } = storeToRefs(podListStore)

const tableRef = useTemplateRef<InstanceType<typeof VDataTable>>('table')

const height = computed<string>(() => {
  const footer: number =
    tableRef.value?.$el.getElementsByClassName('v-data-table-footer')[0].offsetHeight ?? 0
  return `calc(100vh - 101px - ${props.offsetHeight}px - ${footer}px)`
})

function onOptionsUpdated(options: VDataTableOptions) {
  const newQuery: PodQuery = {
    page: options.page,
    itemsPerPage: options.itemsPerPage,
    filters: structuredClone(toRaw(query.value.filters)),
  }
  if (options.sortBy.length) {
    newQuery.orderBy = {
      key: Formatter.snakeCaseString(options.sortBy[0]!.key),
      order: options.sortBy[0]!.order,
    }
  }
  query.value = newQuery
}

const headers = computed<{ title: string; key: string }[]>(() => [
  { title: 'ID', key: 'id', width: '0' },
  { title: t('podEditor.podType'), key: 'type', width: '10%' },
  { title: t('podEditor.podDescription'), key: 'description', width: '40%' },
  { title: t('fieldNames.technicalLevel'), key: 'technicalLevel', align: 'center' },
  { title: t('fieldNames.riskLevel'), key: 'riskLevel', align: 'center' },
  { title: t('general.username'), key: 'userId' },
  { title: t('general.date'), key: 'date' },
  { title: t('general.status'), key: 'status', align: 'center' },
])

const itemsPerPageOptions = computed<{ value: number; title: string }[]>(() => [
  { value: 25, title: '25' },
  { value: 50, title: '50' },
  { value: 100, title: '100' },
])
</script>

<template>
  <v-card>
    <v-data-table-server
      ref="table"
      :items="pods"
      :headers
      :loading
      :items-length="total"
      :height
      :items-per-page="25"
      :itemsPerPageOptions
      :hover="!loading"
      fixed-header
      @update:options="onOptionsUpdated"
      @click:row="(_: any, data: { item: Pod }) => $emit('podSelected', data.item)"
    >
      <template v-slot:loading>
        <v-skeleton-loader type="table-row@25" />
      </template>
      <template #item.type="{ value }">
        <div>{{ $t(PodTypeUtils.getTranslationKey(value as POD_TYPE)) }}</div>
      </template>
      <template #item.technicalLevel="{ value }">
        <div class="d-flex ga-3 align-center justify-center">
          <div
            class="font-weight-bold text-title-large"
            :style="{ color: dangerColors[value - 1] }"
          >
            {{ value }}
          </div>
          <v-avatar :color="dangerColors[value - 1]" rounded variant="tonal">
            <v-icon :icon="mdiAlertOctagon" />
          </v-avatar>
        </div>
      </template>
      <template #item.riskLevel="{ value }">
        <div class="d-flex ga-3 align-center justify-center">
          <div
            class="font-weight-bold text-title-large"
            :style="{ color: dangerColors[value - 1] }"
          >
            {{ value }}
          </div>
          <v-avatar :color="dangerColors[value - 1]" rounded variant="tonal">
            <v-icon :icon="mdiAlert" />
          </v-avatar>
        </div>
      </template>
      <template #item.userId="{ value }">
        <div>{{ userStore.getFormattedUserById(value) ?? $t('general.unknownUser') }}</div>
      </template>
      <template #item.date="{ value }">
        <div>{{ dayjs(value).format('YYYY-MM-DD HH:mm') }}</div>
      </template>
      <template #item.status="{ value }">
        <PodStatusChip :status="value as POD_STATUS" />
      </template>
    </v-data-table-server>
  </v-card>
</template>

<style scoped></style>
