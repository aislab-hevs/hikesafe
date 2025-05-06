<script setup>
import { ref } from 'vue'
import { useRouteEvaluationStore } from '@/stores/useRouteEvaluationStore.js'
import { mdiCog } from '@mdi/js'

const open = ref(false)
const store = useRouteEvaluationStore()

const items = [
  { label: 'By the physical level', value: 'physicalLevel' },
  { label: 'By the technical level', value: 'technicalLevel' },
  { label: 'By the risk', value: 'riskLevel' },
]
</script>

<template>
  <v-sheet id="settings-sheet" theme="light" style="padding: 4px" @mouseleave="open = false">
    <v-icon v-if="!open" :icon="mdiCog" size="30" @click="open = true" />
    <v-radio-group v-else hide-details v-model="store.evaluation" density="compact" color="primary">
      <template #label>
        <strong class="radio-header">Icon coloring</strong>
      </template>
      <v-radio
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        readonly
        @click="() => store.setEvaluation(item.value)"
      >
        <template #label>
          <span class="radio-label">{{ item.label }}</span>
        </template>
      </v-radio>
    </v-radio-group>
  </v-sheet>
</template>

<style scoped>
#settings-sheet {
  background-color: rgba(255, 255, 255, 0.9);
}

#settings-sheet > i {
  transition: transform 500ms ease;
}

#settings-sheet:hover > i {
  transform: rotate(90deg);
}

.radio-label {
  margin-left: 4px;
}

:deep(label:has(> .radio-header)) {
  opacity: 1;
  margin-inline-start: 4px !important;
}

:deep(.v-selection-control-group) {
  margin-top: 0 !important;
}
</style>
