<script setup>
import RouteIndicators from '@/components/route/RouteIndicators.vue'
import useThemeName from '@/composables/useThemeName.js'
import { useRouter } from 'vue-router'
import LevelIcon from '@/components/general/LevelIcon.vue'
import RouteChoices from '@/components/import/route-choices.js'

const props = defineProps({ route: { type: Object, required: true } })

const { name } = useThemeName()
const router = useRouter()
const { physicalLevel, technicalLevel, riskLevel } = props.route
const icons = [
  {
    folder: 'physical',
    level: physicalLevel,
    tooltip: `Physical Level: ${physicalLevel} - ${RouteChoices.PhysicalLevels[physicalLevel].title}`,
  },
  {
    folder: 'technical',
    level: technicalLevel,
    tooltip: `Technical Level: ${technicalLevel} - ${RouteChoices.TechnicalLevels[technicalLevel].title}`,
  },
  {
    folder: 'risk',
    level: riskLevel,
    tooltip: `Risk Level: ${riskLevel} - ${RouteChoices.RiskLevels[riskLevel].title}`,
  },
]
</script>

<template>
  <v-card :class="`card-${name}`" class="card pa-3" @click="router.push(`/route/${route.id}`)">
    <h4>{{ route.name }}</h4>
    <div class="d-flex ga-2 my-1">
      <LevelIcon
        v-for="icon in icons"
        :key="icon.folder"
        :level="icon.level"
        :folder="icon.folder"
        style="height: 24px"
        :tooltip="icon.tooltip"
      />
    </div>
    <div class="d-flex ga-3">
      <RouteIndicators :route="route" />
    </div>
  </v-card>
</template>

<style scoped>
.card-light:hover {
  background-color: rgba(0, 0, 0, 0.05);
}
.card-dark {
  background-color: rgba(255, 255, 255, 0.1);
}
.card-dark:hover {
  background-color: rgba(255, 255, 255, 0.15);
}
.card:hover {
  cursor: pointer;
}
</style>
