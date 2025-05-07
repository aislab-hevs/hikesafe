<script setup>
import { useRoute } from 'vue-router'
import { onBeforeMount, onBeforeUnmount, ref, watchEffect } from 'vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import useSnackbar from '@/composables/useSnackbar.js'
import { useImageStore } from '@/stores/useImageStore.js'
import { mdiAlert, mdiArrowDownBold, mdiArrowLeftRight, mdiArrowUpBold, mdiClock } from '@mdi/js'
import LevelGauge from '@/components/general/LevelGauge.vue'
import ValueRow from '@/components/general/ValueRow.vue'
import RouteChoices from '../components/import/route-choices.js'
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map/map-layers.js'
import L from 'leaflet'
import { drawLine, drawPods } from '@/lib/map/map-utils.js'
import addMarkerPopup from '@/lib/map/marker-vue-popup.js'
import PodPopup from '@/components/pod/PodPopup.vue'
import PodDialog from '@/components/import/PodDialog.vue'

const vueRoute = useRoute()
const snackbar = useSnackbar()
const imageStore = useImageStore()

const invalidId = ref(false)
const loading = ref(true)
const route = ref()
const mapReady = ref(false)
const mapRef = ref()
const images = ref([])

const open = ref()
const currentPod = ref()

let { id } = vueRoute.params
let types = []

onBeforeMount(async () => {
  try {
    id = Number.parseInt(id, 10)
    if (!id || typeof id !== 'number') {
      invalidId.value = true
      return
    }

    try {
      route.value = await HikeSafeService.getRoute(id, true)
      types = await HikeSafeService.getPodTypes()
      findMostDangerousPods(route.value.pods)
    } catch {
      snackbar.sendErrorMessage('Something went wrong.')
    } finally {
      loading.value = false
    }
  } catch {
    invalidId.value = false
  }
})

watchEffect(() => {
  if (!(mapReady.value && !loading.value)) return
  const map = mapRef.value.getMap()
  const group = mapRef.value.getGroup('pods')
  const openDialog = (pod) => {
    currentPod.value = pod
    open.value = true
  }

  group.clearLayers()

  drawLine(route.value.points, map, group, false)
  const podMarkers = drawPods(route.value.pods, group)
  podMarkers.forEach((item) => {
    addMarkerPopup(
      item.marker,
      PodPopup,
      { pod: item.pod, types, openDialog: () => openDialog(item.pod), map, marker: item.marker },
      { maxWidth: 400, minWidth: 220 },
    )
  })
})

onBeforeUnmount(() => {
  const map = mapRef.value.getMap()
  if (map) {
    const group = mapRef.value.getGroup('pods')
    group.clearLayers()
  }
})

function findMostDangerousPods(pods) {
  const ids = {}
  let count = 1

  pods.forEach((pod) => {
    if (!pod.images.length) return

    const { technicalLevel, riskLevel } = pod
    let dangerScore

    if (technicalLevel > riskLevel) dangerScore = `${technicalLevel}${riskLevel}`
    else dangerScore = `${riskLevel}${technicalLevel}`

    if (count < 10) dangerScore += `0${count}`
    else dangerScore += String(count)

    ids[dangerScore] = pod.images[0]
    count++
  })

  // Get the five most dangerous pods
  const mostDangerous = Object.keys(ids).sort().reverse().slice(0, 5)
  const selectedIds = mostDangerous.map((score) => ids[score])

  const promises = selectedIds.map((id) => imageStore.getImage(id))
  Promise.all(promises).then((data) => images.value.push(...data))
}

function levels(data) {
  return [
    { name: 'Physical Level', level: data.physicalLevel },
    { name: 'Technical Level', level: data.technicalLevel },
    { name: 'Risk Level', level: data.riskLevel },
  ]
}

function features(data) {
  const distance = (data.distance / 1000).toFixed(2)
  const duration = (data.duration / 60).toFixed(1)

  return [
    { name: 'Distance', value: distance, icon: mdiArrowLeftRight, suffix: 'km' },
    { name: 'Duration', value: duration, icon: mdiClock, suffix: 'h' },
    { name: 'Height Gain', value: data.heightGain, icon: mdiArrowUpBold, suffix: 'm' },
    { name: 'Height Loss', value: data.heightLoss, icon: mdiArrowDownBold, suffix: 'm' },
  ]
}

function onReady(map) {
  const baseMaps = {
    OpenStreetMap: MapLayers.openStreetMap,
    OpenTopoMap: MapLayers.openTopoMap,
    SwissTopo: MapLayers.swissTopo,
  }

  L.control.layers(baseMaps).addTo(map)
  mapReady.value = true
}
</script>

<template>
  <div v-if="invalidId" class="invalid">
    <v-icon :icon="mdiAlert" size="40" />
    <div>
      <strong>The requested route does not exist</strong>
    </div>
  </div>
  <template v-if="route">
    <div id="root">
      <h4 style="font-size: 1.5rem">{{ route.name }}</h4>
      <div class="d-flex ga-3 mt-2">
        <div style="width: 65%">
          <ValueRow style="height: 2.125rem" top-border>
            <span>Type</span>
            <span>{{ RouteChoices.Types[route.type].title }}</span>
          </ValueRow>
          <LevelGauge
            v-for="level in levels(route)"
            :key="level.label"
            :name="level.name"
            :level="level.level"
          />
        </div>
        <div class="flex-grow-1">
          <ValueRow
            v-for="(feature, index) in features(route)"
            :key="feature.name"
            :top-border="!index"
            style="height: 2.125rem"
          >
            <span>{{ feature.name }}</span>
            <span>
              <span>{{ feature.value }}</span>
              <span class="ml-1">{{ feature.suffix }}</span>
              <v-icon :icon="feature.icon" size="20" class="ml-2" />
            </span>
          </ValueRow>
        </div>
      </div>
      <div class="d-flex ga-3 mt-2">
        <LMap
          :layers="[MapLayers.swissTopo]"
          :groups="['pods']"
          class="map"
          ref="mapRef"
          @ready="onReady"
        />
        <v-carousel
          v-if="images.length"
          hide-delimiter-background
          style="max-width: calc(35% - 12px); height: 600px"
        >
          <v-carousel-item v-for="image in images" :key="image" :src="image" />
        </v-carousel>
        <v-skeleton-loader v-else class="flex-grow-1" />
      </div>
    </div>
  </template>
  <PodDialog v-model="open" :pod="currentPod" />
</template>

<style scoped>
#root {
  margin: 1rem;
  flex-grow: 1;
}

.invalid {
  align-self: center;
  text-align: center;
}

:deep(.map) {
  height: 600px;
  width: 65%;
}

:deep(.leaflet-popup:hover) {
  cursor: pointer;
}

:deep(.leaflet-popup:hover .leaflet-popup-content-wrapper) {
  background-color: #f4f4f4;
}

:deep(.leaflet-popup:hover .leaflet-popup-tip) {
  background-color: #f4f4f4;
}
</style>

<style>
main:has(> .invalid) {
  justify-content: center;
}

.invalid strong {
  font-size: 20px;
}
</style>
