<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Pod } from '@/types/api-types'
import POD_STATUS, { PodStatusUtils } from '@/lib/mission/pod-status.ts'
import PodStatusIcon from '@/components/pod/PodStatusIcon.vue'

const model = defineModel<Pod>()
const status = ref<POD_STATUS>(model.value?.status ?? POD_STATUS.pending)

const { t } = useI18n()

const statusOrder: POD_STATUS[] = [
  POD_STATUS.pending,
  POD_STATUS.requestedChanges,
  POD_STATUS.rejected,
  POD_STATUS.validated,
]

const items = computed<{ value: POD_STATUS; title: string }[]>(() =>
  statusOrder.map((status: POD_STATUS) => ({
    value: status,
    title: t(PodStatusUtils.getTranslationKey(status)),
  })),
)

watch(
  () => model.value?.status,
  () => (status.value = model.value?.status ?? POD_STATUS.pending),
)

watch(status, () => {
  if (!model.value) return
  model.value.status = status.value
})
</script>

<template>
  <v-select v-model="status" :label="$t('general.status')" :items hide-details>
    <template #item="{ props, item }">
      <v-list-item v-bind="props">
        <template #title>
          <div class="d-flex align-center">
            <PodStatusIcon class="mr-2" :status="item.value" />
            <span>{{ item.title }}</span>
          </div>
        </template>
      </v-list-item>
    </template>

    <template #selection="{ item }">
      <div class="d-flex align-center">
        <PodStatusIcon class="mr-2" :status="item.value" />
        <span>{{ item.title }}</span>
      </div>
    </template>
  </v-select>
</template>

<style scoped></style>
