<script setup>
import GpxDropZone from '@/components/import/GpxDropZone.vue'
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map/map-layers.js'
import { ref } from 'vue'
import L from 'leaflet'
import MapMarkers from '@/lib/map/map-markers.js'
import RouteForm from '@/components/import/RouteForm.vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import useSnackbar from '@/composables/useSnackbar.js'
import PodDialog from '@/components/import/PodDialog.vue'
import applyPodFeatures from '@/lib/import/pod-feature-extractor.js'

const mapRef = ref()
const formRef = ref()
const openDialog = ref(false)

let uploadResult = []
let pods = []
let currentPod = null

const { sendMessage, sendErrorMessage } = useSnackbar()

function onUpload(result, file) {
  if (result.length) {
    formRef.value.setField('name', file.name.split('.')[0])
    updateMap(result)
    initializeForm(result)
    loadPods(result)
  }

  uploadResult = result
}

async function handleImport() {
  try {
    if (!formRef.value.validate()) {
      sendErrorMessage('All fields need to be filled out.')
      return
    }

    const data = formRef.value.getData()
    data.data = uploadResult
    await HikeSafeService.importGpxData(data)
    sendMessage('Route has been imported successfully.')
  } catch (event) {
    if (event.status === 400) {
      sendErrorMessage('Route with this name already exists.')
    } else {
      sendErrorMessage('Something went wrong.')
    }
  }
}

async function loadPods(result) {
  const group = mapRef.value.getGroup('pods')
  group.clearLayers()

  pods = await HikeSafeService.findPods(result)
  applyPodFeatures(pods, formRef.value.setField)

  pods.forEach((pod) => {
    const point = L.latLng(pod.location.lat, pod.location.lng)
    const level = pod?.technicalLevel
    const marker = L.marker(point, { icon: MapMarkers.pod(level - 1) }).addTo(group)
    marker.on('click', () => {
      currentPod = pod
      openDialog.value = true
    })
  })
}

function updateMap(result) {
  const group = mapRef.value.getGroup('route')
  const map = mapRef.value.getMap()
  group.clearLayers()

  const points = result.map(({ lat, lng }) => L.latLng(lat, lng))
  const line = L.polyline(points, { color: 'red', weight: 8 }).addTo(group)

  L.marker(points[0], { icon: MapMarkers.start }).addTo(group)
  L.marker(points[points.length - 1], { icon: MapMarkers.end }).addTo(group)

  const center = line.getBounds().getCenter()
  map.flyTo(center, 14)
}

function initializeForm(result) {
  if (!result[0].ele) return

  let heightGain = 0
  let heightLoss = 0
  let distance = 0

  const calculateDistance = (point1, point2) => {
    const firstPoint = L.latLng(point1.lat, point1.lng)
    const secondPoint = L.latLng(point2.lat, point2.lng)

    return firstPoint.distanceTo(secondPoint)
  }

  for (let i = 1; i < result.length; i++) {
    const elevationDifference = result[i].ele - result[i - 1].ele

    if (elevationDifference > 0) heightGain += elevationDifference
    else heightLoss -= elevationDifference

    distance += calculateDistance(result[i - 1], result[i])
  }

  formRef.value.setField('heightGain', Math.round(heightGain))
  formRef.value.setField('heightLoss', Math.round(heightLoss))
  formRef.value.setField('distance', Math.round(distance))
}

const ready = (map) => {
  const baseMaps = {
    OpenStreetMap: MapLayers.openStreetMap,
    OpenTopoMap: MapLayers.openTopoMap,
    SwissTopo: MapLayers.swissTopo,
  }

  L.control.layers(baseMaps).addTo(map)
}
</script>

<template>
  <div class="import-page">
    <div class="form-section">
      <GpxDropZone @upload="onUpload" />
      <RouteForm ref="formRef" />
      <v-btn color="success" style="margin-top: auto" @click="handleImport">Import</v-btn>
    </div>
    <LMap
      ref="mapRef"
      :center="[46.283013, 7.538609]"
      :layers="[MapLayers.swissTopo]"
      :groups="['route', 'pods']"
      :zoom="14"
      class="map"
      @ready="ready"
    />
  </div>
  <PodDialog v-model="openDialog" :pod="currentPod" />
</template>

<style scoped>
.import-page {
  display: flex;
  flex-direction: row;
  flex-grow: 1;
  margin: 1rem;
}

.form-section {
  width: 50%;
  margin-right: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

:deep(.map) {
  width: 50%;
  height: 100%;
}
</style>
