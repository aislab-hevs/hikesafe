<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import {
  mdiArrowDownBold,
  mdiArrowLeftRight,
  mdiArrowUpBold,
  mdiClock,
  mdiFlag,
  mdiInformation,
} from '@mdi/js'
import type { Route } from '@/types/api-types'
import RouteChoices from '@/lib/route-choices.ts'
import H4Title from '@/components/general/titles/H4Title.vue'

interface RouteDetailsCardProps {
  route: Route | null
}

interface Feature {
  key: string
  value: number | string
  icon: string
  suffix?: string
}

const props = defineProps<RouteDetailsCardProps>()
const { t } = useI18n()

const features = computed<Feature[]>(() => {
  const distance = props.route ? (props.route.distance / 1000).toFixed(2) : 0
  const duration = props.route ? (props.route.duration / 60).toFixed(1) : 0

  return [
    {
      key: 'type',
      value: t(RouteChoices.Types.at(props.route?.type ?? 0)!.key),
      icon: mdiFlag,
    },
    { key: 'distance', value: distance, icon: mdiArrowLeftRight, suffix: 'km' },
    { key: 'duration', value: duration, icon: mdiClock, suffix: 'h' },
    { key: 'heightGain', value: props.route?.heightGain ?? 0, icon: mdiArrowUpBold, suffix: 'm' },
    { key: 'heightLoss', value: props.route?.heightLoss ?? 0, icon: mdiArrowDownBold, suffix: 'm' },
  ]
})
</script>

<template>
  <v-card class="pa-3">
    <div class="d-flex ga-2 align-center">
      <v-icon :icon="mdiInformation" color="primary" />
      <H4Title>{{ $t('routeOverview.routeDetails') }}</H4Title>
    </div>
    <v-table>
      <tbody>
        <tr v-for="feature in features" class="value-row" :key="feature.key">
          <td class="d-flex align-center">
            <v-icon class="mr-2" color="secondary" :icon="feature.icon" />
            <div>{{ $t(`fieldNames.${feature.key}`) }}</div>
          </td>
          <td class="w-50">
            <v-skeleton-loader :loading="!route" type="text">
              <span>{{ feature.value }}</span>
              <span v-if="feature.suffix" class="ml-1">{{ feature.suffix }}</span>
            </v-skeleton-loader>
          </td>
        </tr>
      </tbody>
    </v-table>
  </v-card>
</template>

<style scoped>
td {
  padding: 0;
}
</style>
