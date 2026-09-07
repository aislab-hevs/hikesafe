<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import type { Pod } from '@/types/api-types'
import DangerColors from '@/lib/danger-colors.ts'
import RouteChoices from '@/lib/route-choices.ts'
import H3Title from '@/components/general/titles/H3Title.vue'

interface PodBaseLevelSelectorProps {
  levelName: 'technicalLevel' | 'riskLevel'
}

const model = defineModel<Pod>()
const props = defineProps<PodBaseLevelSelectorProps>()

const level = ref<number>(model.value?.[props.levelName] ?? 1)

const description = computed<string>(() => {
  if (props.levelName == 'technicalLevel') {
    return RouteChoices.TechnicalLevels[level.value]?.key ?? RouteChoices.TechnicalLevels[1]!.key
  } else {
    return RouteChoices.RiskLevels[level.value]?.key ?? RouteChoices.RiskLevels[1]!.key
  }
})

watch(
  () => model.value?.[props.levelName],
  () => (level.value = model.value?.[props.levelName] ?? 1),
)

watch(level, () => {
  if (!model.value) return
  model.value[props.levelName] = level.value
})
</script>

<template>
  <v-card border class="pa-3" elevation="0">
    <div class="d-flex justify-space-between align-center">
      <H3Title>{{ $t(`fieldNames.${levelName}`) }}</H3Title>
      <span>{{ $t(description) }}</span>
    </div>
    <v-radio-group v-model="level" class="mt-3" hide-details inline>
      <div class="d-flex ga-3 justify-space-between flex-grow-1">
        <v-card
          v-for="value in 5"
          :key="value"
          class="pa-1 flex-1-1-0"
          :style="{
            borderColor: DangerColors.getLevelColor(value),
            backgroundColor: `${DangerColors.getLevelColor(value)}10`,
          }"
          border
          elevation="0"
          @click="level = value"
        >
          <v-radio
            class="d-flex flex-column"
            :base-color="DangerColors.getLevelColor(value)"
            :color="DangerColors.getLevelColor(value)"
            :label="value.toString()"
            :value
          />
        </v-card>
      </div>
    </v-radio-group>
  </v-card>
</template>

<style scoped></style>
