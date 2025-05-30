<script setup>
import { ref } from 'vue'
import { useDropZone, useFileDialog } from '@vueuse/core'
import parseGpx from '@/lib/import/gpx-parser.js'
import { mdiUpload } from '@mdi/js'

const emit = defineEmits(['upload'])

const dropZoneRef = ref()

function onDrop(files) {
  if (!files || files.length === 0) return

  const [file] = files
  // Only allow GPX files
  if (!file.name.toLowerCase().endsWith('.gpx')) return

  const reader = new FileReader()
  reader.readAsText(file)

  reader.onloadend = (event) => {
    const route = parseGpx(event.target.result)
    emit('upload', route, file)
  }
}

const { isOverDropZone } = useDropZone(dropZoneRef, {
  onDrop,
  multiple: false,
})

const { open, onChange } = useFileDialog({ multiple: false })

// Use the onDrop method for the drop and dialog upload options
onChange(onDrop)
</script>

<template>
  <div ref="dropZoneRef" :class="{ dropZone: true, dropZoneHover: isOverDropZone }" @click="open">
    <template v-if="!isOverDropZone">
      <v-icon :icon="mdiUpload" size="40" color="primary" />
      <span>Drag and drop, or click to select a file</span>
    </template>
    <template v-else>
      <v-icon :icon="mdiUpload" size="40" />
      <span>Drop the file to process it...</span>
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
