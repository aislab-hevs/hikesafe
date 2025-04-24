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
const irregularLevel = ref(0)
const instabilityLevel = ref(0)
const slipperinessLevel = ref(0)
const obstacleHeightLevel = ref(0)
const longitudinalGradientLevel = ref(0)
const widthLevel = ref(0)
const lowestElevation = ref(0)
const highestElevation = ref(0)
const duration = ref(0)
const distance = ref(0)

const hasLadders = ref(false)
const hasBridges = ref(false)
const hasStairs = ref(false)
const isVertigo = ref(false)

const fields = {
  name,
  description,
  type,
  technicalLevel,
  riskLevel,
  physicalLevel,
  irregularLevel,
  instabilityLevel,
  slipperinessLevel,
  obstacleHeightLevel,
  longitudinalGradientLevel,
  widthLevel,
  lowestElevation,
  highestElevation,
  duration,
  distance,
  hasLadders,
  hasBridges,
  hasStairs,
  isVertigo,
}

const getData = () => ({
  name: name.value,
  description: description.value,
  type: type.value,
  technicalLevel: technicalLevel.value,
  riskLevel: riskLevel.value,
  physicalLevel: physicalLevel.value,
  irregularLevel: irregularLevel.value,
  instabilityLevel: instabilityLevel.value,
  slipperinessLevel: slipperinessLevel.value,
  obstacleHeightLevel: obstacleHeightLevel.value,
  longitudinalGradientLevel: longitudinalGradientLevel.value,
  widthLevel: widthLevel.value,
  lowestElevation: lowestElevation.value,
  highestElevation: highestElevation.value,
  duration: duration.value,
  distance: distance.value,
  features: {
    hasLadders: hasLadders.value,
    hasBridges: hasBridges.value,
    hasStairs: hasStairs.value,
    isVertigo: isVertigo.value,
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
        v-model="irregularLevel"
        :variant="variant"
        :density="density"
        label="Maximum irregularity"
        :items="RouteChoices.IrregularityLevels"
      />
      <v-select
        class="input"
        v-model="instabilityLevel"
        :variant="variant"
        :density="density"
        label="Maximum instability"
        :items="RouteChoices.InstabilityLevels"
      />
    </div>

    <div class="form-section">
      <v-select
        class="input"
        v-model="slipperinessLevel"
        :variant="variant"
        :density="density"
        label="Maximum slipperiness"
        :items="RouteChoices.SlipperinessLevels"
      />
      <v-select
        class="input"
        v-model="obstacleHeightLevel"
        :variant="variant"
        :density="density"
        label="Maximum obstacle height"
        :items="RouteChoices.ObstacleHeights"
      />
    </div>

    <div class="form-section">
      <v-select
        class="input"
        v-model="longitudinalGradientLevel"
        :variant="variant"
        :density="density"
        label="Maximum longitudinal gradient"
        :items="RouteChoices.LongitudinalGradientLevels"
      />
      <v-select
        class="input"
        v-model="widthLevel"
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
            v-model="hasLadders"
            color="primary"
            :density="density"
            hide-details
            label="Ladders"
          />
        </v-col>
        <v-col cols="12" md="6" sm="6" class="column">
          <v-checkbox
            v-model="hasBridges"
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
            v-model="hasStairs"
            color="primary"
            :density="density"
            hide-details
            label="Stairs or bridges with view across"
          />
        </v-col>
        <v-col cols="12" md="6" sm="6">
          <v-checkbox
            v-model="isVertigo"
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
