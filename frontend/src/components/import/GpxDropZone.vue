<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { useDropZone, useFileDialog } from '@vueuse/core'
import { mdiUpload } from '@mdi/js'
import parseGpx, { type GpxOutput } from '@/lib/import/gpx-parser.ts'

interface GpxDropZoneEmits {
  upload: [route: GpxOutput[], file: File]
}

const emit = defineEmits<GpxDropZoneEmits>()

const dropZoneRef = useTemplateRef<HTMLDivElement>('dropZoneRef')

function onDrop(files: FileList | null): void {
  if (!files || files.length === 0) return

  const [file] = files
  // Only allow GPX files
  if (!file?.name.toLowerCase().endsWith('.gpx')) return

  const reader = new FileReader()
  reader.readAsText(file)

  reader.onloadend = (event) => {
    const route = parseGpx(event.target!.result as string)
    emit('upload', route, file)
  }
}

const { isOverDropZone } = useDropZone(dropZoneRef, {
  onDrop: (files: File[] | null) => onDrop(files as FileList | null),
  multiple: false,
})

const { open, onChange } = useFileDialog({ multiple: false })

// Use the onDrop method for the drop and dialog upload options
onChange(onDrop)
</script>

<template>
  <div ref="dropZoneRef" :class="{ dropZone: true, dropZoneHover: isOverDropZone }" @click="open()">
    <template v-if="!isOverDropZone">
      <v-icon :icon="mdiUpload" size="40" color="primary" />
      <span>{{ $t('routeImport.dropZoneTitle') }}</span>
    </template>
    <template v-else>
      <v-icon :icon="mdiUpload" size="40" />
      <span>{{ $t('routeImport.dropZoneHover') }}</span>
    </template>
  </div>
</template>

<style scoped>
.dropZone {
  border: 2px dashed #ccc;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  height: 100px;
}

.dropZone:hover:not(button) {
  background-color: rgba(var(--v-theme-surface-variant), 0.1);
  cursor: pointer;
}

.dropZoneHover {
  background-color: rgba(var(--v-theme-primary-lighten-2), 0.25);
  border-color: rgb(var(--v-theme-primary-darken-1));
}
</style>
