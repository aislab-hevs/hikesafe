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
const heightLoss = ref(0)
const heightGain = ref(0)
const duration = ref(0)
const distance = ref(0)

const hasLadders = ref(false)
const hasBridges = ref(false)
const hasStairs = ref(false)
const isVertigo = ref(false)

const errors = ref([])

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
  heightLoss,
  heightGain,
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
  heightLoss: heightLoss.value,
  heightGain: heightGain.value,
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
const validate = () => {
  const currentErrors = []
  const keys = Object.keys(fields)

  if (name.value === '') currentErrors.push('name')

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    const field = fields[key]

    if (typeof field.value === 'number' && key !== 'type') {
      if (!field.value) currentErrors.push(key)
    }
  }

  errors.value = currentErrors
  return !currentErrors.length
}

defineExpose({
  getData,
  setField,
  validate,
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
        :error="errors.includes('name') && name === ''"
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
        :error="errors.includes('technicalLevel') && !technicalLevel"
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
        :error="errors.includes('riskLevel') && !riskLevel"
      />
      <v-select
        class="input"
        v-model="physicalLevel"
        :variant="variant"
        :density="density"
        label="Physical level"
        :items="RouteChoices.PhysicalLevels"
        :error="errors.includes('physicalLevel') && !physicalLevel"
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
        :error="errors.includes('irregularLevel') && !irregularLevel"
      />
      <v-select
        class="input"
        v-model="instabilityLevel"
        :variant="variant"
        :density="density"
        label="Maximum instability"
        :items="RouteChoices.InstabilityLevels"
        :error="errors.includes('instabilityLevel') && !instabilityLevel"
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
        :error="errors.includes('slipperinessLevel') && !slipperinessLevel"
      />
      <v-select
        class="input"
        v-model="obstacleHeightLevel"
        :variant="variant"
        :density="density"
        label="Maximum obstacle height"
        :items="RouteChoices.ObstacleHeights"
        :error="errors.includes('obstacleHeightLevel') && !obstacleHeightLevel"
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
        :error="errors.includes('longitudinalGradientLevel') && !longitudinalGradientLevel"
      />
      <v-select
        class="input"
        v-model="widthLevel"
        :variant="variant"
        :density="density"
        label="Maximum width"
        :items="RouteChoices.WidthSizes"
        :error="errors.includes('widthLevel') && !widthLevel"
      />
    </div>

    <div class="form-section">
      <v-number-input
        class="input"
        v-model="heightGain"
        :variant="variant"
        :density="density"
        :min="0"
        suffix="m"
        control-variant="hidden"
        label="Height gain"
        :error="errors.includes('heightGain') && !heightGain"
      />
      <v-number-input
        class="input"
        v-model="heightLoss"
        :variant="variant"
        :density="density"
        :min="0"
        suffix="m"
        control-variant="hidden"
        label="Height loss"
        :error="errors.includes('heightLoss') && !heightLoss"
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
        :error="errors.includes('duration') && !duration"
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
        :error="errors.includes('distance') && !distance"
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
