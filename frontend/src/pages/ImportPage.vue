<script setup>
import GpxDropZone from '@/components/import/GpxDropZone.vue'
import LMap from '@/components/map/LMap.vue'
import MapLayers from '@/lib/map/map-layers.js'
import { ref } from 'vue'
import L from 'leaflet'
import RouteForm from '@/components/import/RouteForm.vue'
import HikeSafeService from '@/service/HikeSafeService.js'
import useSnackbar from '@/composables/useSnackbar.js'
import PodDialog from '@/components/pod/PodDialog.vue'
import applyPodFeatures from '@/lib/import/pod-feature-extractor.js'
import { drawLine, drawPods } from '@/lib/map/map-utils.js'

const mapRef = ref()
const formRef = ref()
const sectionRef = ref()
const openDialog = ref(false)

let uploadResult = []
let pods = []
let currentPod = null

const { sendMessage, sendErrorMessage } = useSnackbar()

function onUpload(result, file) {
  if (result.length) {
    // When the user uploads a route, the available data gets extracted and loaded into the form.
    // The POD data is also loaded into the form, once the PODs have been loaded.
    formRef.value.setField('name', file.name.split('.')[0])
    updateMap(result)
    initializeForm(result)
    loadPods(result)
  }

  uploadResult = result
}

async function handleImport() {
  try {
    // Validate if all required fields were filled out.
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

// Gets pods from the database and loads all pod data into the form
async function loadPods(result) {
  const group = mapRef.value.getGroup('pods')
  group.clearLayers()

  pods = await HikeSafeService.findPods(result)
  applyPodFeatures(pods, formRef.value.setField)
  drawPods(pods, group, (pod) => {
    currentPod = pod
    openDialog.value = true
  })
}

function updateMap(result) {
  const group = mapRef.value.getGroup('route')
  const map = mapRef.value.getMap()
  group.clearLayers()

  drawLine(result, map, group, true)
}

// Load route data into the form, if available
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
  <div class="d-flex flex-grow-1 ma-3">
    <div class="form-section" ref="sectionRef">
      <GpxDropZone @upload="onUpload" />
      <RouteForm ref="formRef" />
      <v-btn color="success" style="margin-top: auto" @click="handleImport">Import</v-btn>
    </div>
    <LMap
      v-if="sectionRef"
      ref="mapRef"
      :layers="[MapLayers.swissTopo]"
      :groups="['route', 'pods']"
      :zoom="14"
      class="map"
      @ready="ready"
      :style="{ height: `${sectionRef.offsetHeight}px`, borderRadius: '5px' }"
    />
  </div>
  <PodDialog v-model="openDialog" :pod="currentPod" />
</template>

<style scoped>
.form-section {
  width: 50%;
  margin-right: 1rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.map {
  width: 50%;
}
</style>
