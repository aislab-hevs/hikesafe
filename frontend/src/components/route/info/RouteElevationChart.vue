<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from 'vue'
import { useTheme } from 'vuetify/framework'
import { mdiImageFilterHdr } from '@mdi/js'
import L from 'leaflet'
import VChart from 'vue-echarts'
import { type ComposeOption } from 'echarts/core'
import { type LineSeriesOption } from 'echarts/charts'
import { type GridComponentOption, type TooltipComponentOption } from 'echarts/components'
import type { Coordinates, Route } from '@/types/api-types'
import GeoAdminService, { type ElevationProfile } from '@/service/GeoAdminService.ts'
import H4Title from '@/components/general/titles/H4Title.vue'

type EChartsOption = ComposeOption<GridComponentOption | TooltipComponentOption | LineSeriesOption>

interface RouteElevationChartProps {
  route: Route | null
}

interface HighlightEvent {
  batch: {
    batch: any
    dataIndex: number
    escapeConnect: boolean
    notBlur: boolean
    seriesIndex: number
  }[]
  escapeConnect: boolean
  type: string
}

interface TooltipData {
  value: [number, number]
}

interface ClosestPoint {
  index: number
  distance: number
}

const highlightedLocation = defineModel<Coordinates | null>('highlightedLocation', {
  default: null,
})
const props = defineProps<RouteElevationChartProps>()
const theme = useTheme()

const mouseOnChart = ref<boolean>(false)
const elevationData = ref<ElevationProfile[]>([])
const chartRef = useTemplateRef<InstanceType<typeof VChart>>('chartRef')

watch(
  [() => props.route],
  () => {
    if (!props.route) return
    GeoAdminService.getElevationProfile(props.route).then(
      (data: ElevationProfile[]) => (elevationData.value = data),
    )
  },
  { immediate: true },
)

const option = computed<EChartsOption>(() => {
  const lineColor: string = theme.current.value.colors.secondary.toString()
  const textColor: string = theme.current.value.colors['on-background'].toString()
  const backgroundColor: string = theme.current.value.colors.background.toString()

  const borderColor = (theme.current.value.variables['border-color'] ?? '').toString()
  const opacity = Math.floor(
    (theme.current.value.variables['border-opacity'] as number) * 255,
  ).toString(16)

  const gridColor = borderColor + opacity

  return {
    color: textColor,
    tooltip: {
      trigger: 'axis',
      backgroundColor: backgroundColor,
      borderColor: gridColor,
      textStyle: { color: textColor },
    },
    grid: { left: 0, right: 0, top: 0, bottom: 0 },
    xAxis: {
      type: 'value',
      min: 0,
      max: elevationData.value.length ?? 1,
      axisLabel: { show: false },
      axisLine: { lineStyle: { color: gridColor } },
      splitLine: { lineStyle: { color: gridColor } },
    },
    yAxis: {
      type: 'value',
      min: 'dataMin',
      axisLabel: { color: textColor, formatter: (value) => `${value} m` },
      axisLine: { lineStyle: { color: gridColor } },
      splitLine: { lineStyle: { color: gridColor } },
    },
    series: [
      {
        color: lineColor,
        data: (elevationData.value ?? []).map((value, index) => [index, value.elevation]),
        type: 'line',
        symbol: 'none',
        areaStyle: { color: `${lineColor}60` },
      },
    ],
  }
})

watch(highlightedLocation, handleHighlightLocation)

function handleHighlightLocation(): void {
  if (mouseOnChart.value) return
  if (!highlightedLocation.value) {
    closeTooltip()
    return
  }

  const nearestIndex = findClosesPointIndex(highlightedLocation.value)
  if (nearestIndex) openTooltip(nearestIndex)
}

function findClosesPointIndex(coordinates: Coordinates): number | null {
  const target = L.latLng(coordinates)

  const nearest = elevationData.value.reduce((best: ClosestPoint | null, point, index) => {
    const latLng = L.latLng(point.location)
    const distance = target.distanceTo(latLng)
    return !best || distance < best.distance ? { index, distance } : best
  }, null)

  return nearest?.index ?? null
}

function openTooltip(index: number) {
  chartRef.value?.chart?.dispatchAction({
    type: 'showTip',
    seriesIndex: 0,
    dataIndex: index,
  })
}

function closeTooltip(): void {
  chartRef.value?.chart?.dispatchAction({ type: 'hideTip' })
  chartRef.value?.chart?.dispatchAction({ type: 'updateAxisPointer', currTrigger: 'leave' })
}

function onHighlight(event: HighlightEvent): void {
  const index: number = event.batch[0]?.dataIndex ?? -1
  highlightedLocation.value = elevationData.value[index]?.location ?? null
}

function onDownplay(): void {
  highlightedLocation.value = null
}

function onMouseEnter(): void {
  mouseOnChart.value = true
}

function onMouseLeave(): void {
  mouseOnChart.value = false
}
</script>

<template>
  <v-card
    class="pa-3 d-flex flex-column ga-3"
    @mouseenter="onMouseEnter()"
    @mouseleave="onMouseLeave()"
  >
    <div class="d-flex align-center ga-2">
      <v-icon :icon="mdiImageFilterHdr" color="primary" />
      <H4Title>{{ $t('routeOverview.routeProfile') }}</H4Title>
    </div>
    <v-skeleton-loader class="flex-grow-1" :loading="!route">
      <v-chart
        ref="chartRef"
        :option
        autoresize
        @highlight="(event) => onHighlight(event as HighlightEvent)"
        @downplay="onDownplay()"
      >
        <template #tooltip="tooltipData">
          <span>{{ (tooltipData as unknown as TooltipData[])[0]!.value[1] }} m</span>
        </template>
      </v-chart>
    </v-skeleton-loader>
  </v-card>
</template>

<style scoped></style>
