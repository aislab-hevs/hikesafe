<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { mdiCog } from '@mdi/js'
import { useRouteEvaluationStore } from '@/stores/useRouteEvaluationStore.ts'

const open = ref<boolean>(false)
const store = useRouteEvaluationStore()
const { t } = useI18n()

const items = computed<{ label: string; value: string }[]>(() => [
  { label: t('home.iconColoringByPhysical'), value: 'physicalLevel' },
  { label: t('home.iconColoringByTechnical'), value: 'technicalLevel' },
  { label: t('home.iconColoringByRisk'), value: 'riskLevel' },
])
</script>

<template>
  <v-sheet id="settings-sheet" theme="light" style="padding: 4px" @mouseleave="open = false">
    <v-icon v-if="!open" :icon="mdiCog" size="30" @click="open = true" />
    <v-radio-group v-else v-model="store.evaluation" hide-details density="compact" color="primary">
      <template #label>
        <strong class="radio-header">{{ $t('home.iconColoring') }}</strong>
      </template>
      <v-radio
        v-for="item in items"
        :key="item.value"
        :value="item.value"
        readonly
        @click="store.setEvaluation(item.value)"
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
