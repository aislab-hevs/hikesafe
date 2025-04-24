<script setup>
import RouteChoices from '@/components/import/route-choices.js'
import { ref } from 'vue'

const density = 'compact'
const variant = 'outlined'

const name = ref('')
const description = ref('')
const type = ref(0)
const technicalLevel = ref(0)
const riskLevel = ref(0)
const physicalLevel = ref(0)
const maxIrregularity = ref(0)
const maxInstability = ref(0)
const maxSlipperiness = ref(0)
const maxObstacleSize = ref(0)
const maxSteepness = ref(0)
const maxWidth = ref(0)
const lowestElevation = ref(0)
const highestElevation = ref(0)
const duration = ref(0)
const distance = ref(0)

const ladders = ref(false)
const bridges = ref(false)
const stairs = ref(false)
const vertigo = ref(false)

const fields = {
  name,
  description,
  type,
  technicalLevel,
  riskLevel,
  physicalLevel,
  maxIrregularity,
  maxInstability,
  maxSlipperiness,
  maxObstacleSize,
  maxSteepness,
  maxWidth,
  lowestElevation,
  highestElevation,
  duration,
  distance,
  ladders,
  bridges,
  stairs,
  vertigo,
}

const getData = () => ({
  name: name.value,
  description: description.value,
  type: type.value,
  technicalLevel: technicalLevel.value,
  riskLevel: riskLevel.value,
  physicalLevel: physicalLevel.value,
  maxIrregularity: maxIrregularity.value,
  maxInstability: maxInstability.value,
  maxSlipperiness: maxSlipperiness.value,
  maxObstacleSize: maxObstacleSize.value,
  maxSteepness: maxSteepness.value,
  maxWidth: maxWidth.value,
  lowestElevation: lowestElevation.value,
  highestElevation: highestElevation.value,
  duration: duration.value,
  distance: distance.value,
  features: {
    ladders: ladders.value,
    bridges: bridges.value,
    stairs: stairs.value,
    vertigo: vertigo.value,
  },
})

const setField = (key, value) => (fields[key].value = value)

defineExpose({
  getData,
  setField,
})
</script>

<template>
  <div>
    <div class="form-section">
      <v-text-field
        class="input"
        v-model="name"
        :variant="variant"
        :density="density"
        label="Name"
      />
      <v-text-field
        class="input"
        v-model="description"
        :variant="variant"
        :density="density"
        label="Description"
      />
    </div>

    <div class="form-section">
      <v-select
        class="input"
        v-model="type"
        :variant="variant"
        :density="density"
        label="Type"
        :items="RouteChoices.Types"
      />
      <v-select
        class="input"
        v-model="technicalLevel"
        :variant="variant"
        :density="density"
        label="Technical level"
        :items="RouteChoices.TechnicalLevels"
      />
    </div>

    <div class="form-section">
      <v-select
        class="input"
        v-model="riskLevel"
        :variant="variant"
        :density="density"
        label="Risk level"
        :items="RouteChoices.RiskLevels"
      />
      <v-select
        class="input"
        v-model="physicalLevel"
        :variant="variant"
        :density="density"
        label="Physical level"
        :items="RouteChoices.PhysicalLevels"
      />
    </div>

    <div class="form-section">
      <v-select
        class="input"
        v-model="maxIrregularity"
        :variant="variant"
        :density="density"
        label="Maximum irregularity"
        :items="RouteChoices.IrregularityLevels"
      />
      <v-select
        class="input"
        v-model="maxInstability"
        :variant="variant"
        :density="density"
        label="Maximum instability"
        :items="RouteChoices.InstabilityLevels"
      />
    </div>

    <div class="form-section">
      <v-select
        class="input"
        v-model="maxObstacleSize"
        :variant="variant"
        :density="density"
        label="Maximum slipperiness"
        :items="RouteChoices.SlipperinessLevels"
      />
      <v-select
        class="input"
        v-model="maxSlipperiness"
        :variant="variant"
        :density="density"
        label="Maximum obstacle size"
        :items="RouteChoices.ObstacleSizes"
      />
    </div>

    <div class="form-section">
      <v-select
        class="input"
        v-model="maxSteepness"
        :variant="variant"
        :density="density"
        label="Maximum steepness"
        :items="RouteChoices.SteepnessSizes"
      />
      <v-select
        class="input"
        v-model="maxWidth"
        :variant="variant"
        :density="density"
        label="Maximum width"
        :items="RouteChoices.WidthSizes"
      />
    </div>

    <div class="form-section">
      <v-number-input
        class="input"
        v-model="lowestElevation"
        :variant="variant"
        :density="density"
        :min="0"
        suffix="m"
        control-variant="hidden"
        label="Lowest elevation"
      />
      <v-number-input
        class="input"
        v-model="highestElevation"
        :variant="variant"
        :density="density"
        :min="0"
        suffix="m"
        control-variant="hidden"
        label="Highest elevation"
      />
    </div>

    <div class="form-section">
      <v-number-input
        class="input"
        v-model="duration"
        :variant="variant"
        :density="density"
        :min="0"
        suffix="min"
        control-variant="hidden"
        label="Duration"
      />
      <v-number-input
        class="input"
        v-model="distance"
        :variant="variant"
        :density="density"
        :min="0"
        suffix="m"
        control-variant="hidden"
        label="Total distance"
      />
    </div>

    <v-container fluid class="checkbox-container">
      <v-row>
        <v-col cols="12" md="6" sm="6" class="column">
          <v-checkbox
            v-model="ladders"
            color="primary"
            :density="density"
            hide-details
            label="Ladders"
          />
        </v-col>
        <v-col cols="12" md="6" sm="6" class="column">
          <v-checkbox
            v-model="bridges"
            color="primary"
            :density="density"
            hide-details
            label="Suspension bridges"
          />
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" md="6" sm="6">
          <v-checkbox
            v-model="stairs"
            color="primary"
            :density="density"
            hide-details
            label="Stairs or bridges with view across"
          />
        </v-col>
        <v-col cols="12" md="6" sm="6">
          <v-checkbox
            v-model="vertigo"
            color="primary"
            :density="density"
            hide-details
            label="Exposed passages that cause vertigo"
          />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style scoped>
.form-section {
  display: flex;
  gap: 1rem;
}

.checkbox-container {
  padding: 0;
}

.column {
  padding-bottom: 0;
}

.input {
  width: 50%;
}
</style>
