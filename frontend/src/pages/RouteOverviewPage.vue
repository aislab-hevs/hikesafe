<script setup>
import { useRoute, useRouter } from 'vue-router'
import { onBeforeMount, onBeforeUnmount, ref, watch, watchEffect } from 'vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import useSnackbar from '@/composables/useSnackbar.js'
import { useImageStore } from '@/stores/useImageStore.js'
import {
  mdiAlert,
  mdiArrowDownBold,
  mdiArrowLeftRight,
  mdiArrowUpBold,
  mdiChevronLeft,
  mdiChevronRight,
  mdiChevronUp,
  mdiClock,
} from '@mdi/js'
import LevelGauge from '@/components/general/LevelGauge.vue'
import ValueRow from '@/components/general/ValueRow.vue'
import RouteChoices from '../components/import/route-choices.js'
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map/map-layers.js'
import L from 'leaflet'
import { drawLine, drawPods } from '@/lib/map/map-utils.js'
import addMarkerPopup from '@/lib/map/marker-vue-popup.js'
import PodPopup from '@/components/pod/PodPopup.vue'
import PodDialog from '@/components/pod/PodDialog.vue'
import RouteParser from '@/lib/export/route-parser.js'

const vueRoute = useRoute()
const snackbar = useSnackbar()
const imageStore = useImageStore()
const router = useRouter()
const { sendErrorMessage } = useSnackbar()

const invalidId = ref(false)
const loading = ref(true)
const route = ref()
const mapReady = ref(false)
const mapRef = ref()

const currentImage = ref(0)
const images = ref([])

const open = ref()
const currentPod = ref()
let popups = {}

let { id } = vueRoute.params
let types = []

// Load the detailed route data and the pods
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

const unwatch = watchEffect(() => {
  if (!(mapReady.value && !loading.value)) return
  const map = mapRef.value.getMap()
  const group = mapRef.value.getGroup('pods')
  const openDialog = () => (open.value = true)

  group.clearLayers()
  popups = {}

  drawLine(route.value.points, map, group, false)
  const podMarkers = drawPods(route.value.pods, group, (pod) => (currentPod.value = pod))
  podMarkers.forEach((item) => {
    popups[item.pod.id] = addMarkerPopup(
      item.marker,
      PodPopup,
      { pod: item.pod, types, openDialog, map, marker: item.marker },
      { maxWidth: 220, minWidth: 220 },
    )
  })

  // Stop the watcher, once the data has been loaded
  unwatch()
})

onBeforeUnmount(() => {
  const map = mapRef.value.getMap()
  if (map) {
    const group = mapRef.value.getGroup('pods')
    // Clear the layers on unmount, so that the marker Vue instance get unmounted.
    group.clearLayers()
  }
})

watch(currentImage, openImagePod)

function findPodIndex(id) {
  return route.value.pods.findIndex((pod) => pod.id === id)
}

function next() {
  let newIndex = 0
  if (currentPod.value) {
    const index = findPodIndex(currentPod.value.id)
    newIndex = index === route.value.pods.length - 1 ? 0 : index + 1
  }
  currentPod.value = route.value.pods[newIndex]
  openPopup()
}

function previous() {
  let newIndex = route.value.pods.length - 1
  if (currentPod.value) {
    const index = findPodIndex(currentPod.value.id)
    newIndex = index === 0 ? route.value.pods.length - 1 : index - 1
  }
  currentPod.value = route.value.pods[newIndex]
  openPopup()
}

function openImagePod() {
  const podId = images.value[currentImage.value].podId
  const index = findPodIndex(podId)
  currentPod.value = route.value.pods[index]
  openPopup()

  // The popup centers itself when opened, but if it is already open
  // it needs to be centered manually.
  popups[currentPod.value.id].ref.value.center()
}

function openPopup() {
  popups[currentPod.value.id].popup.openPopup()
}

async function saveRoute() {
  try {
    await HikeSafeService.saveRoute(route.value.id)
    await router.push('/saved-routes')
  } catch {
    sendErrorMessage('There was an error while saving the route.')
  }
}

function findMostDangerousPods(pods) {
  const ratedPods = {}
  let count = 1

  // Calculate a danger score for each pod
  // The score is a composition of the technical and risk level
  pods.forEach((pod) => {
    if (!pod.images.length) return

    const { technicalLevel, riskLevel } = pod
    let dangerScore

    if (technicalLevel > riskLevel) dangerScore = `${technicalLevel}${riskLevel}`
    else dangerScore = `${riskLevel}${technicalLevel}`

    if (count < 10) dangerScore += `0${count}`
    else dangerScore += String(count)

    ratedPods[dangerScore] = pod
    count++
  })

  // Get the five most dangerous pods
  const mostDangerous = Object.keys(ratedPods).sort().reverse().slice(0, 5)
  const selectedPods = mostDangerous.map((score) => ratedPods[score])

  // Get the first image of each of the most dangerous pods
  const promises = selectedPods.map(async (pod) => ({
    src: await imageStore.getImage(pod.images[0]),
    podId: pod.id,
  }))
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
      <!-- POD data -->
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
      <!-- POD selector -->
      <div style="width: 65%" class="d-flex ga-3 justify-center align-center mt-2">
        <v-icon-btn :icon="mdiChevronLeft" variant="text" color="primary" @click="previous" />
        <span style="width: 8ch; text-align: center">
          <span class="mx-2">no.</span>
          <span v-if="currentPod">{{ currentPod.id }}</span>
          <span v-else>-</span>
        </span>
        <v-icon-btn :icon="mdiChevronRight" variant="text" color="primary" @click="next" />
      </div>
      <!-- POD visualization -->
      <div class="d-flex ga-3 mt-1">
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
          v-model="currentImage"
        >
          <v-carousel-item
            v-for="image in images"
            :key="image.podId"
            :src="image.src"
            @click="openImagePod"
            class="carousel-item"
          />
        </v-carousel>
        <v-skeleton-loader v-else class="flex-grow-1" />
      </div>
      <!-- Buttons -->
      <div class="d-flex justify-end ga-3 mt-3">
        <v-menu>
          <template #activator="{ props }">
            <v-btn color="secondary" :append-icon="mdiChevronUp" v-bind="props">Download</v-btn>
          </template>
          <v-list>
            <v-list-item title="Download KML" @click="RouteParser.toKml(route)" />
            <v-list-item title="Download GPX" @click="RouteParser.toGpx(route)" />
          </v-list>
        </v-menu>
        <v-btn color="primary" @click="saveRoute">Save</v-btn>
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

.map {
  border-radius: 5px;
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

:deep(.leaflet-popup-content) {
  margin-left: 20px;
  margin-right: 20px;
}

.carousel-item:hover {
  cursor: pointer;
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
