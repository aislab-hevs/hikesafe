<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import dayjs from 'dayjs'
import type { Coordinates, Pod } from '@/types/api-types'
import { PodTypeUtils } from '@/lib/pod/pod-type.ts'
import { PodStatusUtils } from '@/lib/mission/pod-status.ts'
import { computed } from 'vue'

interface PodDialogInfoProps {
  pod: Pod
  table?: boolean
}

interface InfoField {
  title: string
  value: string | number
}

const props = withDefaults(defineProps<PodDialogInfoProps>(), { table: false })

const { t, locale } = useI18n()

const infoFields = computed<InfoField[]>(() => [
  { title: t('missions.podId'), value: props.pod.id },
  { title: t('fieldNames.type'), value: t(PodTypeUtils.getTranslationKey(props.pod.type)) },
  { title: t('general.status'), value: t(PodStatusUtils.getTranslationKey(props.pod.status)) },
  { title: t('podDialog.created'), value: formatDateTime(props.pod.date) },
  { title: t('podDialog.modified'), value: formatDateTime(props.pod.modificationDate) },
  { title: t('podEditor.location'), value: formatCoordinates(props.pod.location) },
  { title: t('podDialog.images'), value: t('podDialog.numberOfImages', props.pod.images.length) },
])

/**
 * Formats a date string in ISO format to a localized date string containing the date and time.
 * @param date ISO date string
 */
function formatDateTime(date: string): string {
  return dayjs(date).locale(locale.value).format('L LT')
}

/**
 * Transforms lat, lng coordinates to hemisphere letter coordinates.
 * @param coordinates lat, lng coordinates.
 */
function formatCoordinates(coordinates: Coordinates): string {
  const latDirection = coordinates.lat >= 0 ? 'N' : 'S'
  const lngDirection = coordinates.lng >= 0 ? 'E' : 'W'

  const latString = `${Math.abs(coordinates.lat).toFixed(5)}° ${latDirection}`
  const lngString = `${Math.abs(coordinates.lng).toFixed(5)}° ${lngDirection}`

  return `${latString}, ${lngString}`
}
</script>

<template>
  <template v-if="table">
    <table>
      <tbody>
        <tr v-for="field in infoFields" :key="field.title">
          <td class="text-disabled pr-8">{{ field.title }}</td>
          <td>{{ field.value }}</td>
        </tr>
      </tbody>
    </table>
  </template>
  <template v-else>
    <div class="info-container d-flex flex-wrap">
      <div
        v-for="field in infoFields"
        :key="field.title"
        class="d-flex ga-2 flex-shrink-0 text-no-wrap"
      >
        <div class="text-disabled text-body-medium">{{ field.title }}</div>
        <div class="text-body-medium">{{ field.value }}</div>
      </div>
    </div>
  </template>
</template>

<style scoped>
.info-container {
  gap: 8px 24px;
}
</style>
