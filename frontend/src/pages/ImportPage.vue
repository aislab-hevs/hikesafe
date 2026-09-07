<script setup lang="ts">
import { computed, type Ref, useTemplateRef } from 'vue'
import { storeToRefs } from 'pinia'
import { useLayout } from 'vuetify/framework'
import { useImportStore } from '@/stores/useImportStore.ts'
import GpxDropZone from '@/components/import/GpxDropZone.vue'
import LMap from '@/components/map/LMap.vue'
import PodDialog from '@/components/pod/dialog/PodDialog.vue'
import RouteForm from '@/components/import/RouteForm.vue'

const mapRef = useTemplateRef<InstanceType<typeof LMap>>('mapRef')

const importStore = useImportStore()
const layout = useLayout()

importStore.setMapRef(mapRef as Ref<InstanceType<typeof LMap>>)

const { currentPod, dialogOpen } = storeToRefs(importStore)
const height = computed<string>(() => `calc(100vh - ${layout.mainRect.value.top}px - 24px)`)
</script>

<template>
  <div class="d-flex ma-3 h-100 ga-3">
    <v-card class="d-flex flex-column ga-3 pa-3 w-50 overflow-y-auto" :style="{ height }">
      <GpxDropZone @upload="importStore.onUpload" />
      <v-divider />
      <RouteForm />
      <v-divider class="mt-auto" />
      <v-btn color="success" @click="importStore.handleImport()">
        {{ $t('routeImport.importButton') }}
      </v-btn>
    </v-card>
    <v-card class="w-50 h-100 pa-3">
      <LMap ref="mapRef" class="map w-100 h-100" :groups="['route', 'pods']" :zoom="14" />
    </v-card>
  </div>
  <PodDialog v-model="dialogOpen" :pod="currentPod" />
</template>

<style scoped>
.map {
  border-radius: 5px;
}
</style>
