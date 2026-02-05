<script setup lang="ts">
import { useImportStore } from '@/stores/useImportStore.ts'
import RouteField from '@/components/import/RouteField.vue'

const importStore = useImportStore()
</script>

<template>
  <div>
    <div class="field-container">
      <RouteField
        v-for="field in importStore.fieldData"
        :key="field.props.label"
        v-model="field.ref.value as string"
        v-bind="field.props"
      />
    </div>
    <v-divider class="my-3" />
    <div class="field-container">
      <v-checkbox
        v-for="feature in importStore.featureData"
        :key="feature.props.label"
        v-model="feature.ref.value"
        :label="$t(`fieldNames.${feature.props.label}`)"
      />
    </div>
  </div>
</template>

<style scoped>
.field-container {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
</style>
