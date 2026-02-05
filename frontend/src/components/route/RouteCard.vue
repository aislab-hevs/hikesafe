<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import type { Route } from '@/types/api-types'
import RouteChoices from '@/lib/route-choices.ts'
import useThemeName from '@/composables/useThemeName.ts'
import H4Title from '@/components/general/titles/H4Title.vue'
import LevelIcon from '@/components/general/LevelIcon.vue'
import RouteIndicators from '@/components/route/RouteIndicators.vue'

interface RouteCardProps {
  route: Route
}

interface Icon {
  folder: 'physical' | 'technical' | 'risk'
  level: number
  tooltip: string
}

const props = defineProps<RouteCardProps>()

const { name } = useThemeName()
const router = useRouter()
const { t } = useI18n()

const { physicalLevel, technicalLevel, riskLevel } = props.route
const icons = computed<Icon[]>(() => [
  {
    folder: 'physical',
    level: physicalLevel,
    tooltip: t('home.physicalLevelTooltip', {
      level: physicalLevel,
      key: t(RouteChoices.PhysicalLevels[physicalLevel]!.key),
    }),
  },
  {
    folder: 'technical',
    level: technicalLevel,
    tooltip: t('home.technicalLevelTooltip', {
      level: technicalLevel,
      key: t(RouteChoices.TechnicalLevels[technicalLevel]!.key),
    }),
  },
  {
    folder: 'risk',
    level: riskLevel,
    tooltip: t('home.riskLevelTooltip', {
      level: riskLevel,
      key: t(RouteChoices.RiskLevels[riskLevel]!.key),
    }),
  },
])
</script>

<template>
  <v-card :class="`card-${name}`" class="card pa-3" @click="router.push(`/route/${route.id}`)">
    <H4Title>{{ route.name }}</H4Title>
    <div class="d-flex ga-2 my-1">
      <LevelIcon v-for="icon in icons" :key="icon.folder" v-bind="icon" class="level-icon" />
    </div>
    <div class="d-flex ga-3">
      <RouteIndicators :route />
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
.level-icon {
  height: 24px;
}
</style>
